import { Router } from 'express';
import { CodigoDiagnosticoD170 } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, normalizeRut, requireAuth, requireRoles } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { DIAGNOSTICOS_D170 } from '../data/catalogosPie';

const router = Router();
router.use(requireAuth);

// === ESTABLECIMIENTOS ===
router.get('/establecimientos', async (req: AuthRequest, res) => {
  try {
    const where = req.user!.accesoTodosEstablecimientos
      ? {}
      : { id: { in: req.user!.establecimientoIds } };

    const items = await prisma.establecimiento.findMany({
      where,
      orderBy: { codigo: 'asc' },
      include: {
        _count: {
          select: {
            estudiantes: { where: { activo: true } },
            usuarios: true,
            expedientes: true,
          },
        },
      },
    });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar establecimientos.' });
  }
});

router.post('/establecimientos', requireRoles('ADMIN_CMDS'), async (req: AuthRequest, res) => {
  try {
    const { codigo, rbd, nombre, tipo, direccion, telefono, email, director, esJec } = req.body;
    if (!codigo || !nombre) {
      res.status(400).json({ error: 'Código y nombre son obligatorios.' });
      return;
    }
    const created = await prisma.establecimiento.create({
      data: {
        codigo: String(codigo).trim().toUpperCase(),
        rbd: rbd ? String(rbd).trim() : null,
        nombre: String(nombre).trim(),
        tipo: tipo || 'ESCUELA',
        direccion: direccion || null,
        telefono: telefono || null,
        email: email || null,
        director: director || null,
        esJec: esJec !== false,
      },
    });
    res.status(201).json(created);
  } catch (err: unknown) {
    if ((err as { code?: string })?.code === 'P2002') {
      res.status(409).json({ error: 'Ya existe un establecimiento con ese código.' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear establecimiento.' });
  }
});

router.put('/establecimientos/:id', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    if (!canAccessEstablecimiento(req.user!, id)) {
      res.status(403).json({ error: 'Sin acceso a este establecimiento.' });
      return;
    }
    const { rbd, nombre, tipo, direccion, telefono, email, director, esJec, activo } = req.body;
    const updated = await prisma.establecimiento.update({
      where: { id },
      data: {
        rbd: rbd !== undefined ? rbd || null : undefined,
        nombre: nombre !== undefined ? String(nombre).trim() : undefined,
        tipo: tipo ?? undefined,
        direccion: direccion !== undefined ? direccion || null : undefined,
        telefono: telefono !== undefined ? telefono || null : undefined,
        email: email !== undefined ? email || null : undefined,
        director: director !== undefined ? director || null : undefined,
        esJec: typeof esJec === 'boolean' ? esJec : undefined,
        activo: typeof activo === 'boolean' ? activo : undefined,
      },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar establecimiento.' });
  }
});

// === ESTUDIANTES (Matrícula General + Activación PIE 2026) ===
router.get('/estudiantes', async (req: AuthRequest, res) => {
  try {
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const curso = typeof req.query.curso === 'string' ? req.query.curso.trim() : '';
    const estadoPie = typeof req.query.estadoPie === 'string' ? req.query.estadoPie : 'all'; // all | pie | no_pie
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(10, Number(req.query.pageSize) || 50));

    const baseWhere: Record<string, unknown> = { activo: true };
    if (establecimientoId) {
      if (!canAccessEstablecimiento(req.user!, establecimientoId)) {
        res.status(403).json({ error: 'No tienes permiso para ver estudiantes de este establecimiento.' });
        return;
      }
      baseWhere.establecimientoId = establecimientoId;
    } else if (!req.user!.accesoTodosEstablecimientos) {
      baseWhere.establecimientoId = { in: req.user!.establecimientoIds };
    }

    const where: Record<string, unknown> = { ...baseWhere };
    if (curso) {
      where.cursoActual = curso;
    }
    if (estadoPie === 'pie') {
      where.expedientes = { some: { anioEscolar: 2026 } };
    } else if (estadoPie === 'no_pie') {
      where.expedientes = { none: { anioEscolar: 2026 } };
    }
    if (search) {
      where.OR = [
        { nombreIdentidad: { contains: search, mode: 'insensitive' } },
        { nombreSocial: { contains: search, mode: 'insensitive' } },
        { rutOipe: { contains: normalizeRut(search), mode: 'insensitive' } },
        { cursoActual: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [items, total, totalMatricula, totalPie, cursosRaw] = await Promise.all([
      prisma.estudiante.findMany({
        where,
        include: {
          establecimiento: { select: { id: true, codigo: true, rbd: true, nombre: true } },
          expedientes: {
            where: { anioEscolar: 2026 },
            select: { id: true, tipoNee: true, codigoDiagnostico: true, diagnosticoSinSiglas: true, estadoProceso: true },
          },
        },
        orderBy: [{ establecimiento: { codigo: 'asc' } }, { cursoActual: 'asc' }, { nombreIdentidad: 'asc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.estudiante.count({ where }),
      prisma.estudiante.count({ where: baseWhere }),
      prisma.estudiante.count({ where: { ...baseWhere, expedientes: { some: { anioEscolar: 2026 } } } }),
      prisma.estudiante.findMany({
        where: baseWhere,
        select: { cursoActual: true },
        distinct: ['cursoActual'],
        orderBy: { cursoActual: 'asc' },
      }),
    ]);

    res.json({
      items,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      },
      resumen: {
        totalMatricula,
        totalPie,
        totalNoPie: Math.max(0, totalMatricula - totalPie),
      },
      cursos: cursosRaw.map((c) => c.cursoActual).filter(Boolean),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar estudiantes.' });
  }
});

// Activar un estudiante matriculado como estudiante PIE 2026 (crea su Carpeta Digital + informes)
router.post('/estudiantes/:id/activar-pie', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE', 'ESPECIALISTA'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { codigoDiagnostico, diagnosticoSinSiglas, fechaEmisionDiagnostico, cursoNivel, anioEscolar = 2026 } = req.body as {
      codigoDiagnostico: CodigoDiagnosticoD170;
      diagnosticoSinSiglas?: string;
      fechaEmisionDiagnostico?: string;
      cursoNivel?: string;
      anioEscolar?: number;
    };

    const estudiante = await prisma.estudiante.findUnique({ where: { id } });
    if (!estudiante) {
      res.status(404).json({ error: 'Estudiante no encontrado.' });
      return;
    }
    if (!canAccessEstablecimiento(req.user!, estudiante.establecimientoId)) {
      res.status(403).json({ error: 'No tienes permiso sobre este establecimiento.' });
      return;
    }

    const diagDef = DIAGNOSTICOS_D170[codigoDiagnostico];
    if (!diagDef) {
      res.status(400).json({ error: 'Diagnóstico Decreto 170 inválido.' });
      return;
    }

    const existingExp = await prisma.expedienteAnual.findUnique({
      where: { estudianteId_anioEscolar: { estudianteId: id, anioEscolar: Number(anioEscolar) } },
    });
    if (existingExp) {
      res.status(409).json({ error: 'Este estudiante ya está activado en PIE para el año seleccionado.', expedienteId: existingExp.id });
      return;
    }

    const diagTexto = diagnosticoSinSiglas?.trim() || diagDef.nombreOficialSinSiglas;
    const cursoFinal = cursoNivel?.trim() || estudiante.cursoActual;
    const apoderado = (estudiante.apoderadoJson as Record<string, unknown>) || {};

    if (cursoNivel && cursoNivel.trim() !== estudiante.cursoActual) {
      await prisma.estudiante.update({ where: { id }, data: { cursoActual: cursoFinal } });
    }

    const expediente = await prisma.expedienteAnual.create({
      data: {
        estudianteId: id,
        establecimientoId: estudiante.establecimientoId,
        anioEscolar: Number(anioEscolar),
        cursoNivel: cursoFinal,
        tipoNee: diagDef.tipoNee,
        codigoDiagnostico,
        diagnosticoSinSiglas: diagTexto,
        fechaEmisionDiagnostico: fechaEmisionDiagnostico ? new Date(fechaEmisionDiagnostico) : null,
        estadoProceso: 'INGRESO',
        checklistJson: {
          autorizacionFamilia: false,
          poderSimple: false,
          anamnesis: false,
          evaluacionSalud: false,
          informePsicopedagogico: false,
          informesEspecialistas: false,
          informeFamilia: false,
          fuReevaluacion: false,
        },
        equipoAsignado: {
          create: [{ usuarioId: req.user!.id, rolEnCaso: req.user!.especialidad }],
        },
        informePsicopedagogico: {
          create: { codigoVerificacion: generarCodigoVerificacion('PSI'), motivo: 'INGRESO' },
        },
        informeFamilia: {
          create: {
            codigoVerificacion: generarCodigoVerificacion('FAM'),
            motivo: 'INGRESO',
            diagnosticoSinSiglas: diagTexto,
            receptorJson: { ...apoderado, esApoderadoTitular: true, esSuplentePoderSimple: false, enPresenciaDe: '' },
          },
        },
        formularioReevaluacion: {
          create: {
            codigoVerificacion: generarCodigoVerificacion('FUR'),
            tipoFormulario: codigoDiagnostico,
          },
        },
      },
    });

    await registrarAuditoria({
      expedienteId: expediente.id,
      entidad: 'ExpedienteAnual',
      entidadId: expediente.id,
      usuarioId: req.user!.id,
      accion: 'ACTIVAR_PIE',
      resumenCambio: `Activó en PIE ${anioEscolar} desde Matrícula General (${diagDef.nombreCorto}) a ${estudiante.nombreIdentidad}`,
    });

    res.status(201).json(expediente);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al activar estudiante en PIE.' });
  }
});

router.put('/estudiantes/:id', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE', 'ESPECIALISTA'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.estudiante.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Estudiante no encontrado.' });
      return;
    }
    if (!canAccessEstablecimiento(req.user!, existing.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso a este estudiante.' });
      return;
    }
    const { nombreIdentidad, nombreSocial, fechaNacimiento, establecimientoId, cursoActual, apoderadoJson, activo } = req.body;
    const nextEstId = establecimientoId ? Number(establecimientoId) : existing.establecimientoId;
    if (!canAccessEstablecimiento(req.user!, nextEstId)) {
      res.status(403).json({ error: 'Sin acceso al establecimiento destino.' });
      return;
    }

    const updated = await prisma.estudiante.update({
      where: { id },
      data: {
        nombreIdentidad: nombreIdentidad ? String(nombreIdentidad).trim() : existing.nombreIdentidad,
        nombreSocial: nombreSocial !== undefined ? nombreSocial || null : existing.nombreSocial,
        fechaNacimiento: fechaNacimiento ? new Date(fechaNacimiento) : existing.fechaNacimiento,
        establecimientoId: nextEstId,
        cursoActual: cursoActual ? String(cursoActual).trim() : existing.cursoActual,
        apoderadoJson: apoderadoJson !== undefined ? apoderadoJson : (existing.apoderadoJson as object),
        activo: typeof activo === 'boolean' ? activo : existing.activo,
      },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar estudiante.' });
  }
});

export default router;
