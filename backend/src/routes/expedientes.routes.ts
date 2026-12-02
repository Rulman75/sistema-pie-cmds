import path from 'path';
import fs from 'fs';
import { Router } from 'express';
import multer from 'multer';
import XLSX from 'xlsx';
import { CategoriaAdjunto, CodigoDiagnosticoD170, EspecialidadPIE, EstadoExpediente } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { loadFirmaDataUrl } from '../lib/assets';
import { AuthRequest, canAccessEstablecimiento, normalizeRut, requireAuth, requireRoles } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { DIAGNOSTICOS_D170 } from '../data/catalogosPie';

const router = Router();
router.use(requireAuth);

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  },
});

const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// Dashboard consolidado CMDS o por establecimiento
router.get('/dashboard/resumen', async (req: AuthRequest, res) => {
  try {
    const anioEscolar = Number(req.query.anioEscolar) || 2026;
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;

    const where: Record<string, unknown> = { anioEscolar };
    if (establecimientoId) {
      if (!canAccessEstablecimiento(req.user!, establecimientoId)) {
        res.status(403).json({ error: 'Sin acceso a este establecimiento.' });
        return;
      }
      where.establecimientoId = establecimientoId;
    } else if (!req.user!.accesoTodosEstablecimientos) {
      where.establecimientoId = { in: req.user!.establecimientoIds };
    }

    const expedientes = await prisma.expedienteAnual.findMany({
      where,
      select: {
        tipoNee: true,
        codigoDiagnostico: true,
        establecimiento: { select: { codigo: true, nombre: true } },
        informePsicopedagogico: { select: { estadoBloqueEspecialista: true, estadoBloqueDocente: true } },
        informeFamilia: { select: { estado: true } },
        formularioReevaluacion: { select: { estado: true } },
      },
    });

    const total = expedientes.length;
    const totalNeet = expedientes.filter((e) => e.tipoNee === 'NEET').length;
    const totalNeep = expedientes.filter((e) => e.tipoNee === 'NEEP').length;

    const psicoCompletos = expedientes.filter(
      (e) =>
        e.informePsicopedagogico?.estadoBloqueEspecialista === 'COMPLETADO' &&
        e.informePsicopedagogico?.estadoBloqueDocente === 'COMPLETADO'
    ).length;

    const pautaDocentePendiente = expedientes.filter(
      (e) => e.informePsicopedagogico?.estadoBloqueDocente !== 'COMPLETADO'
    ).length;

    const familiaCompletos = expedientes.filter((e) => e.informeFamilia?.estado === 'COMPLETADO').length;
    const fuCompletos = expedientes.filter((e) => e.formularioReevaluacion?.estado === 'COMPLETADO').length;

    const porDiagnosticoMap: Record<string, number> = {};
    const porEstablecimientoMap: Record<
      string,
      { codigo: string; nombre: string; total: number; cierreCompleto: number; psicoListos: number; familiaListos: number }
    > = {};

    for (const e of expedientes) {
      porDiagnosticoMap[e.codigoDiagnostico] = (porDiagnosticoMap[e.codigoDiagnostico] || 0) + 1;
      const key = e.establecimiento.codigo;
      if (!porEstablecimientoMap[key]) {
        porEstablecimientoMap[key] = {
          codigo: e.establecimiento.codigo,
          nombre: e.establecimiento.nombre,
          total: 0,
          cierreCompleto: 0,
          psicoListos: 0,
          familiaListos: 0,
        };
      }
      porEstablecimientoMap[key].total += 1;
      const psicoOk =
        e.informePsicopedagogico?.estadoBloqueEspecialista === 'COMPLETADO' &&
        e.informePsicopedagogico?.estadoBloqueDocente === 'COMPLETADO';
      const famOk = e.informeFamilia?.estado === 'COMPLETADO';
      const fuOk = e.formularioReevaluacion?.estado === 'COMPLETADO';
      if (psicoOk) porEstablecimientoMap[key].psicoListos += 1;
      if (famOk) porEstablecimientoMap[key].familiaListos += 1;
      if (psicoOk && famOk && fuOk) porEstablecimientoMap[key].cierreCompleto += 1;
    }

    const porDiagnostico = Object.entries(porDiagnosticoMap).map(([codigo, cantidad]) => ({
      codigo,
      nombre: DIAGNOSTICOS_D170[codigo as CodigoDiagnosticoD170]?.nombreCorto || codigo,
      cantidad,
    }));

    res.json({
      anioEscolar,
      kpis: {
        total,
        totalNeet,
        totalNeep,
        psicoCompletos,
        pautaDocentePendiente,
        familiaCompletos,
        fuCompletos,
        porcentajeCierre: total > 0 ? Math.round((fuCompletos / total) * 100) : 0,
      },
      porDiagnostico,
      porEstablecimiento: Object.values(porEstablecimientoMap).sort((a, b) => b.total - a.total),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al generar resumen dashboard.' });
  }
});

// Calculadora de Horas PIE Decreto 170 (por curso y establecimiento)
router.get('/calculadora-horas/resumen', async (req: AuthRequest, res) => {
  try {
    const anioEscolar = Number(req.query.anioEscolar) || 2026;
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;
    const conJec = req.query.jec !== 'false'; // JEC = 10 hrs pedagógicas/curso, sin JEC = 7 hrs

    const where: Record<string, unknown> = { anioEscolar, estadoProceso: { not: 'EGRESADO' } };
    if (establecimientoId) {
      if (!canAccessEstablecimiento(req.user!, establecimientoId)) {
        res.status(403).json({ error: 'Sin acceso.' });
        return;
      }
      where.establecimientoId = establecimientoId;
    } else if (!req.user!.accesoTodosEstablecimientos) {
      where.establecimientoId = { in: req.user!.establecimientoIds };
    }

    const expedientes = await prisma.expedienteAnual.findMany({
      where,
      include: { establecimiento: { select: { id: true, codigo: true, nombre: true } } },
    });

    const cursosMap = new Map<
      string,
      {
        establecimientoCodigo: string;
        establecimientoNombre: string;
        curso: string;
        neet: number;
        neep: number;
        horasPedagogicas: number;
        horasEspecialistasEstimadas: number;
        alertaCupo: string | null;
      }
    >();

    for (const e of expedientes) {
      const key = `${e.establecimientoId}::${e.cursoNivel}`;
      if (!cursosMap.has(key)) {
        cursosMap.set(key, {
          establecimientoCodigo: e.establecimiento.codigo,
          establecimientoNombre: e.establecimiento.nombre,
          curso: e.cursoNivel,
          neet: 0,
          neep: 0,
          horasPedagogicas: conJec ? 10 : 7,
          horasEspecialistasEstimadas: 0,
          alertaCupo: null,
        });
      }
      const row = cursosMap.get(key)!;
      if (e.tipoNee === 'NEET') row.neet += 1;
      else row.neep += 1;
      row.horasEspecialistasEstimadas = Math.round((row.neet * 1 + row.neep * 2.5) * 10) / 10;
      const alertas: string[] = [];
      if (row.neet > 5) alertas.push(`Excede tope normativo NEET (${row.neet}/5)`);
      if (row.neep > 2) alertas.push(`Excede tope normativo NEEP (${row.neep}/2)`);
      row.alertaCupo = alertas.length > 0 ? alertas.join(' • ') : null;
    }

    const cursos = Array.from(cursosMap.values()).sort((a, b) =>
      `${a.establecimientoCodigo}-${a.curso}`.localeCompare(`${b.establecimientoCodigo}-${b.curso}`)
    );

    const totales = cursos.reduce(
      (acc, c) => ({
        cursosConPie: acc.cursosConPie + 1,
        neet: acc.neet + c.neet,
        neep: acc.neep + c.neep,
        horasPedagogicas: acc.horasPedagogicas + c.horasPedagogicas,
        horasEspecialistas: Math.round((acc.horasEspecialistas + c.horasEspecialistasEstimadas) * 10) / 10,
      }),
      { cursosConPie: 0, neet: 0, neep: 0, horasPedagogicas: 0, horasEspecialistas: 0 }
    );

    res.json({ anioEscolar, conJec, totales, cursos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error en calculadora de horas PIE.' });
  }
});

// Exportar nómina y avance de cierre PIE a Excel
router.get('/export/excel', async (req: AuthRequest, res) => {
  try {
    const anioEscolar = Number(req.query.anioEscolar) || 2026;
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;
    const where: Record<string, unknown> = { anioEscolar };

    if (establecimientoId) {
      if (!canAccessEstablecimiento(req.user!, establecimientoId)) {
        res.status(403).json({ error: 'Sin acceso.' });
        return;
      }
      where.establecimientoId = establecimientoId;
    } else if (!req.user!.accesoTodosEstablecimientos) {
      where.establecimientoId = { in: req.user!.establecimientoIds };
    }

    const expedientes = await prisma.expedienteAnual.findMany({
      where,
      include: {
        estudiante: true,
        establecimiento: true,
        informePsicopedagogico: true,
        informeFamilia: true,
        formularioReevaluacion: true,
      },
      orderBy: [{ establecimiento: { codigo: 'asc' } }, { cursoNivel: 'asc' }],
    });

    const rows = expedientes.map((e) => ({
      'Código Sede': e.establecimiento.codigo,
      Establecimiento: e.establecimiento.nombre,
      'RUT / IPE': e.estudiante.rutOipe,
      'Nombre Identidad': e.estudiante.nombreIdentidad,
      'Nombre Social': e.estudiante.nombreSocial || '',
      Curso: e.cursoNivel,
      'Tipo NEE': e.tipoNee,
      'Código D°170': e.codigoDiagnostico,
      'Diagnóstico (Sin Siglas)': e.diagnosticoSinSiglas,
      'Estado Expediente': e.estadoProceso,
      'Inf. Psicopedagógico (Especialista)': e.informePsicopedagogico?.estadoBloqueEspecialista || 'PENDIENTE',
      'Pauta Docente Aula': e.informePsicopedagogico?.estadoBloqueDocente || 'PENDIENTE',
      'Informe Familia 2026': e.informeFamilia?.estado || 'PENDIENTE',
      'FU Reevaluación (Cierre)': e.formularioReevaluacion?.estado || 'PENDIENTE',
      'Decisión Cierre PIE': e.formularioReevaluacion?.decisionFinal || 'PENDIENTE',
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, `Cierre PIE ${anioEscolar}`);
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename="Avance_Cierre_PIE_CMDS_${anioEscolar}.xlsx"`);
    res.send(buffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al exportar Excel.' });
  }
});

// Listar expedientes PIE (paginado y con selección mínima de campos)
router.get('/', async (req: AuthRequest, res) => {
  try {
    const anioEscolar = Number(req.query.anioEscolar) || 2026;
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const tipoNee = typeof req.query.tipoNee === 'string' && req.query.tipoNee ? req.query.tipoNee : undefined;
    const soloMisCasos = req.query.soloMisCasos === 'true';
    const hasPage = req.query.page !== undefined;
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(10, Number(req.query.pageSize) || 40));

    const where: Record<string, unknown> = { anioEscolar };

    if (establecimientoId) {
      if (!canAccessEstablecimiento(req.user!, establecimientoId)) {
        res.status(403).json({ error: 'Sin acceso a este establecimiento.' });
        return;
      }
      where.establecimientoId = establecimientoId;
    } else if (!req.user!.accesoTodosEstablecimientos) {
      where.establecimientoId = { in: req.user!.establecimientoIds };
    }

    if (tipoNee) where.tipoNee = tipoNee;
    if (soloMisCasos) {
      where.equipoAsignado = { some: { usuarioId: req.user!.id } };
    }
    if (search) {
      const rutSearch = normalizeRut(search);
      where.OR = [
        { estudiante: { nombreIdentidad: { contains: search, mode: 'insensitive' } } },
        { estudiante: { nombreSocial: { contains: search, mode: 'insensitive' } } },
        ...(rutSearch ? [{ estudiante: { rutOipe: { contains: rutSearch, mode: 'insensitive' } } }] : []),
        { cursoNivel: { contains: search, mode: 'insensitive' } },
        { diagnosticoSinSiglas: { contains: search, mode: 'insensitive' } },
      ];
    }

    const selectFields = {
      id: true,
      cursoNivel: true,
      tipoNee: true,
      codigoDiagnostico: true,
      diagnosticoSinSiglas: true,
      estadoProceso: true,
      estudiante: {
        select: { id: true, rutOipe: true, nombreIdentidad: true, nombreSocial: true },
      },
      establecimiento: { select: { id: true, codigo: true, nombre: true } },
      informePsicopedagogico: {
        select: { estadoBloqueEspecialista: true, estadoBloqueDocente: true },
      },
      informeFamilia: { select: { estado: true } },
      formularioReevaluacion: { select: { estado: true, decisionFinal: true } },
    } as const;

    if (!hasPage) {
      const expedientes = await prisma.expedienteAnual.findMany({
        where,
        select: selectFields,
        orderBy: [{ updatedAt: 'desc' }],
        take: 200,
      });
      res.json(expedientes);
      return;
    }

    const [items, total] = await Promise.all([
      prisma.expedienteAnual.findMany({
        where,
        select: selectFields,
        orderBy: [{ updatedAt: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.expedienteAnual.count({ where }),
    ]);

    res.json({
      items,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar expedientes.' });
  }
});

// Crear estudiante + expediente anual 2026
router.post('/', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE', 'ESPECIALISTA'), async (req: AuthRequest, res) => {
  try {
    const {
      rutOipe,
      nombreIdentidad,
      nombreSocial,
      fechaNacimiento,
      establecimientoId,
      cursoNivel,
      anioEscolar = 2026,
      codigoDiagnostico,
      diagnosticoSinSiglas,
      fechaEmisionDiagnostico,
      apoderadoJson,
      equipoUsuarioIds,
    } = req.body as {
      rutOipe: string;
      nombreIdentidad: string;
      nombreSocial?: string;
      fechaNacimiento: string;
      establecimientoId: number;
      cursoNivel: string;
      anioEscolar?: number;
      codigoDiagnostico: CodigoDiagnosticoD170;
      diagnosticoSinSiglas?: string;
      fechaEmisionDiagnostico?: string;
      apoderadoJson?: Record<string, unknown>;
      equipoUsuarioIds?: { usuarioId: number; rolEnCaso: EspecialidadPIE }[];
    };

    const estId = Number(establecimientoId);
    if (!canAccessEstablecimiento(req.user!, estId)) {
      res.status(403).json({ error: 'No tienes acceso a este establecimiento.' });
      return;
    }

    const diagDef = DIAGNOSTICOS_D170[codigoDiagnostico];
    if (!diagDef) {
      res.status(400).json({ error: 'Código de diagnóstico Decreto 170 inválido.' });
      return;
    }

    const cleanRut = normalizeRut(rutOipe);
    const diagTexto = diagnosticoSinSiglas?.trim() || diagDef.nombreOficialSinSiglas;

    const estudiante = await prisma.estudiante.upsert({
      where: { rutOipe: cleanRut },
      update: {
        nombreIdentidad: nombreIdentidad.trim(),
        nombreSocial: nombreSocial?.trim() || null,
        fechaNacimiento: new Date(fechaNacimiento),
        establecimientoId: estId,
        cursoActual: cursoNivel.trim(),
        apoderadoJson: (apoderadoJson as object) || undefined,
      },
      create: {
        rutOipe: cleanRut,
        nombreIdentidad: nombreIdentidad.trim(),
        nombreSocial: nombreSocial?.trim() || null,
        fechaNacimiento: new Date(fechaNacimiento),
        establecimientoId: estId,
        cursoActual: cursoNivel.trim(),
        apoderadoJson: (apoderadoJson as object) || {},
      },
    });

    const expediente = await prisma.expedienteAnual.create({
      data: {
        estudianteId: estudiante.id,
        establecimientoId: estId,
        anioEscolar: Number(anioEscolar),
        cursoNivel: cursoNivel.trim(),
        tipoNee: diagDef.tipoNee,
        codigoDiagnostico,
        diagnosticoSinSiglas: diagTexto,
        fechaEmisionDiagnostico: fechaEmisionDiagnostico ? new Date(fechaEmisionDiagnostico) : null,
        estadoProceso: 'ACTIVO',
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
          create:
            equipoUsuarioIds && equipoUsuarioIds.length > 0
              ? equipoUsuarioIds.map((e) => ({ usuarioId: Number(e.usuarioId), rolEnCaso: e.rolEnCaso }))
              : [{ usuarioId: req.user!.id, rolEnCaso: req.user!.especialidad }],
        },
        informePsicopedagogico: {
          create: { codigoVerificacion: generarCodigoVerificacion('PSI') },
        },
        informeFamilia: {
          create: {
            codigoVerificacion: generarCodigoVerificacion('FAM'),
            diagnosticoSinSiglas: diagTexto,
            receptorJson: {
              ...(apoderadoJson || {}),
              esApoderadoTitular: true,
              esSuplentePoderSimple: false,
              enPresenciaDe: '',
            },
          },
        },
        formularioReevaluacion: {
          create: {
            codigoVerificacion: generarCodigoVerificacion('FUR'),
            tipoFormulario: codigoDiagnostico,
          },
        },
      },
      include: {
        estudiante: true,
        establecimiento: true,
      },
    });

    await registrarAuditoria({
      expedienteId: expediente.id,
      entidad: 'ExpedienteAnual',
      entidadId: expediente.id,
      usuarioId: req.user!.id,
      accion: 'CREAR',
      resumenCambio: `Creación de expediente PIE ${anioEscolar} (${diagDef.nombreCorto}) para ${estudiante.nombreIdentidad}`,
    });

    res.status(201).json(expediente);
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === 'P2002') {
      res.status(409).json({ error: 'El estudiante ya posee un expediente registrado para este año escolar.' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear expediente PIE.' });
  }
});

// Detalle completo de un expediente PIE
router.get('/:id', async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const expediente = await prisma.expedienteAnual.findUnique({
      where: { id },
      include: {
        estudiante: true,
        establecimiento: true,
        equipoAsignado: {
          include: {
            usuario: {
              select: {
                id: true,
                rut: true,
                nombreIdentidad: true,
                nombreSocial: true,
                rol: true,
                especialidad: true,
                profesionTitulo: true,
                numeroRegistroMineduc: true,
                email: true,
                telefono: true,
                firmaImagenArchivo: true,
              },
            },
          },
        },
        informePsicopedagogico: {
          include: {
            especialista: {
              select: {
                id: true,
                rut: true,
                nombreIdentidad: true,
                nombreSocial: true,
                profesionTitulo: true,
                numeroRegistroMineduc: true,
                email: true,
                telefono: true,
                firmaImagenArchivo: true,
              },
            },
            docenteAula: {
              select: {
                id: true,
                rut: true,
                nombreIdentidad: true,
                nombreSocial: true,
                profesionTitulo: true,
                numeroRegistroMineduc: true,
                email: true,
                telefono: true,
                firmaImagenArchivo: true,
              },
            },
          },
        },
        informeFamilia: {
          include: {
            profesionalEntrega: {
              select: {
                id: true,
                rut: true,
                nombreIdentidad: true,
                nombreSocial: true,
                profesionTitulo: true,
                numeroRegistroMineduc: true,
                telefono: true,
                email: true,
                firmaImagenArchivo: true,
              },
            },
          },
        },
        formularioReevaluacion: true,
        adjuntos: {
          include: { subidoPor: { select: { id: true, nombreIdentidad: true } } },
          orderBy: { createdAt: 'desc' },
        },
        bitacoras: {
          include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
          orderBy: { fecha: 'desc' },
        },
      },
    });

    if (!expediente) {
      res.status(404).json({ error: 'Expediente no encontrado.' });
      return;
    }

    if (!canAccessEstablecimiento(req.user!, expediente.establecimientoId)) {
      res.status(403).json({ error: 'No tienes acceso a este expediente.' });
      return;
    }

    const auditoria = await prisma.auditoriaCambio.findMany({
      where: { expedienteId: id },
      include: { usuario: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
      orderBy: { createdAt: 'desc' },
      take: 40,
    });

    const attachFirma = <T extends { firmaImagenArchivo?: string | null } | null>(u: T) =>
      u ? { ...u, firmaDataUrl: loadFirmaDataUrl(u.firmaImagenArchivo) } : null;

    const enrichedExpediente = {
      ...expediente,
      equipoAsignado: expediente.equipoAsignado.map((eq) => ({
        ...eq,
        usuario: attachFirma(eq.usuario),
      })),
      informePsicopedagogico: expediente.informePsicopedagogico
        ? {
            ...expediente.informePsicopedagogico,
            especialista: attachFirma(expediente.informePsicopedagogico.especialista),
            docenteAula: attachFirma(expediente.informePsicopedagogico.docenteAula),
          }
        : null,
      informeFamilia: expediente.informeFamilia
        ? {
            ...expediente.informeFamilia,
            profesionalEntrega: attachFirma(expediente.informeFamilia.profesionalEntrega),
          }
        : null,
      auditoria,
    };

    res.json(enrichedExpediente);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener expediente.' });
  }
});

// Actualizar ficha/estado/checklist del expediente
router.put('/:id', async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.expedienteAnual.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Expediente no encontrado.' });
      return;
    }
    if (!canAccessEstablecimiento(req.user!, existing.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso.' });
      return;
    }

    const {
      cursoNivel,
      codigoDiagnostico,
      diagnosticoSinSiglas,
      fechaEmisionDiagnostico,
      estadoProceso,
      checklistJson,
      observacionesGenerales,
      nombreSocial,
      apoderadoJson,
    } = req.body as {
      cursoNivel?: string;
      codigoDiagnostico?: CodigoDiagnosticoD170;
      diagnosticoSinSiglas?: string;
      fechaEmisionDiagnostico?: string | null;
      estadoProceso?: EstadoExpediente;
      checklistJson?: Record<string, boolean>;
      observacionesGenerales?: string;
      nombreSocial?: string;
      apoderadoJson?: Record<string, unknown>;
    };

    const diagDef = codigoDiagnostico ? DIAGNOSTICOS_D170[codigoDiagnostico] : undefined;

    const updated = await prisma.expedienteAnual.update({
      where: { id },
      data: {
        cursoNivel: cursoNivel ?? existing.cursoNivel,
        codigoDiagnostico: codigoDiagnostico ?? existing.codigoDiagnostico,
        tipoNee: diagDef ? diagDef.tipoNee : existing.tipoNee,
        diagnosticoSinSiglas: diagnosticoSinSiglas ?? existing.diagnosticoSinSiglas,
        fechaEmisionDiagnostico:
          fechaEmisionDiagnostico !== undefined
            ? fechaEmisionDiagnostico
              ? new Date(fechaEmisionDiagnostico)
              : null
            : existing.fechaEmisionDiagnostico,
        estadoProceso: estadoProceso ?? existing.estadoProceso,
        checklistJson: checklistJson ?? (existing.checklistJson as object),
        observacionesGenerales:
          observacionesGenerales !== undefined ? observacionesGenerales : existing.observacionesGenerales,
      },
    });

    if (codigoDiagnostico && codigoDiagnostico !== existing.codigoDiagnostico) {
      await prisma.formularioUnicoReevaluacion.updateMany({
        where: { expedienteId: id },
        data: { tipoFormulario: codigoDiagnostico },
      });
    }

    if (nombreSocial !== undefined || apoderadoJson !== undefined) {
      await prisma.estudiante.update({
        where: { id: existing.estudianteId },
        data: {
          nombreSocial: nombreSocial !== undefined ? nombreSocial || null : undefined,
          apoderadoJson: (apoderadoJson as object) || undefined,
        },
      });
    }

    await registrarAuditoria({
      expedienteId: id,
      entidad: 'ExpedienteAnual',
      entidadId: id,
      seccion: 'FICHA_CHECKLIST',
      usuarioId: req.user!.id,
      accion: 'ACTUALIZAR',
      resumenCambio: 'Actualización de ficha general / checklist del expediente PIE',
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar expediente.' });
  }
});

// Asignar o quitar miembros del equipo multidisciplinario
router.put('/:id/equipo', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE', 'ESPECIALISTA'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { miembros } = req.body as { miembros: { usuarioId: number; rolEnCaso: EspecialidadPIE }[] };
    const existing = await prisma.expedienteAnual.findUnique({ where: { id } });
    if (!existing) {
      res.status(404).json({ error: 'Expediente no encontrado.' });
      return;
    }
    if (!canAccessEstablecimiento(req.user!, existing.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso.' });
      return;
    }

    await prisma.$transaction(async (tx) => {
      await tx.asignacionEquipo.deleteMany({ where: { expedienteId: id } });
      if (Array.isArray(miembros) && miembros.length > 0) {
        await tx.asignacionEquipo.createMany({
          data: miembros.map((m) => ({
            expedienteId: id,
            usuarioId: Number(m.usuarioId),
            rolEnCaso: m.rolEnCaso,
          })),
        });
      }
    });

    await registrarAuditoria({
      expedienteId: id,
      entidad: 'AsignacionEquipo',
      entidadId: id,
      usuarioId: req.user!.id,
      accion: 'ACTUALIZAR_EQUIPO',
      resumenCambio: `Equipo multidisciplinario actualizado (${miembros?.length || 0} profesionales asignados)`,
    });

    const equipo = await prisma.asignacionEquipo.findMany({
      where: { expedienteId: id },
      include: { usuario: { select: { id: true, nombreIdentidad: true, especialidad: true, rol: true } } },
    });
    res.json(equipo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar equipo asignado.' });
  }
});

// Subir documento adjunto al expediente
router.post('/:id/adjuntos', upload.single('archivo'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'Debe adjuntar un archivo.' });
      return;
    }

    const existing = await prisma.expedienteAnual.findUnique({ where: { id } });
    if (!existing || !canAccessEstablecimiento(req.user!, existing.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso al expediente.' });
      return;
    }

    const categoria = (req.body.categoria as CategoriaAdjunto) || 'OTRO';
    const descripcion = typeof req.body.descripcion === 'string' ? req.body.descripcion : null;

    const adjunto = await prisma.documentoAdjunto.create({
      data: {
        expedienteId: id,
        categoria,
        nombreOriginal: file.originalname,
        nombreArchivo: file.filename,
        mimeType: file.mimetype,
        tamanoBytes: file.size,
        descripcion,
        subidoPorId: req.user!.id,
      },
      include: { subidoPor: { select: { id: true, nombreIdentidad: true } } },
    });

    await registrarAuditoria({
      expedienteId: id,
      entidad: 'DocumentoAdjunto',
      entidadId: adjunto.id,
      usuarioId: req.user!.id,
      accion: 'SUBIR_ADJUNTO',
      resumenCambio: `Subió adjunto (${categoria}): ${file.originalname}`,
    });

    res.status(201).json(adjunto);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al subir adjunto.' });
  }
});

router.get('/:id/adjuntos/:adjuntoId/download', async (req: AuthRequest, res) => {
  try {
    const adjuntoId = Number(req.params.adjuntoId);
    const adjunto = await prisma.documentoAdjunto.findUnique({
      where: { id: adjuntoId },
      include: { expediente: true },
    });
    if (!adjunto || !canAccessEstablecimiento(req.user!, adjunto.expediente.establecimientoId)) {
      res.status(404).json({ error: 'Archivo no encontrado.' });
      return;
    }
    const filePath = path.join(uploadsDir, adjunto.nombreArchivo);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'El archivo físico no existe en el servidor.' });
      return;
    }
    res.download(filePath, adjunto.nombreOriginal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al descargar adjunto.' });
  }
});

// Registrar intervención en Bitácora Multidisciplinaria
router.post('/:id/bitacora', async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { fecha, modalidad, objetivo, observaciones } = req.body as {
      fecha?: string;
      modalidad: string;
      objetivo: string;
      observaciones: string;
    };

    const existing = await prisma.expedienteAnual.findUnique({ where: { id } });
    if (!existing || !canAccessEstablecimiento(req.user!, existing.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso al expediente.' });
      return;
    }

    const item = await prisma.bitacoraIntervencion.create({
      data: {
        expedienteId: id,
        profesionalId: req.user!.id,
        fecha: fecha ? new Date(fecha) : new Date(),
        modalidad: modalidad || 'AULA_COMUN',
        objetivo: objetivo.trim(),
        observaciones: observaciones.trim(),
      },
      include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
    });

    await registrarAuditoria({
      expedienteId: id,
      entidad: 'BitacoraIntervencion',
      entidadId: item.id,
      usuarioId: req.user!.id,
      accion: 'REGISTRAR_BITACORA',
      resumenCambio: `Registró intervención (${item.modalidad}): ${item.objetivo.slice(0, 80)}`,
    });

    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar bitácora.' });
  }
});

export default router;
