import { Router } from 'express';
import { EstadoBloque } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, requireAuth } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { PLANTILLAS_BATERIAS, SubpruebaInput, tabularSubpruebas } from '../data/tabuladoresPie';
import { generarDocxPaci, generarDocxPai, generarPdfPaci, generarPdfPai } from '../services/exportFase3.service';

const router = Router();
router.use(requireAuth);

async function getExpedienteFase3(expedienteId: number, req: AuthRequest) {
  const exp = await prisma.expedienteAnual.findUnique({
    where: { id: expedienteId },
    include: {
      estudiante: true,
      establecimiento: true,
      planApoyoIndividual: true,
      planAdecuacionCurricular: true,
      evaluacionesPruebas: {
        include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
        orderBy: { fechaAplicacion: 'desc' },
      },
    },
  });
  if (!exp) return { ok: false as const, error: 404 as const, message: 'Expediente no encontrado.' };
  if (!canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
    return { ok: false as const, error: 403 as const, message: 'No tienes acceso a este expediente.' };
  }
  return { ok: true as const, expediente: exp };
}

// Obtener PAI, PACI, historial de pruebas tabuladas y catálogo de plantillas de baterías
router.get('/:expedienteId/resumen', async (req: AuthRequest, res) => {
  try {
    const check = await getExpedienteFase3(Number(req.params.expedienteId), req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }
    res.json({
      pai: check.expediente.planApoyoIndividual,
      paci: check.expediente.planAdecuacionCurricular,
      pruebas: check.expediente.evaluacionesPruebas,
      plantillasBaterias: PLANTILLAS_BATERIAS,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cargar datos de PAI, PACI y Tabuladores.' });
  }
});

// Guardar PAI (Plan de Apoyo Individual)
router.put('/:expedienteId/pai', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteFase3(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const {
      estado,
      fechaElaboracion,
      fechaRevision,
      fortalezasEstudiante,
      barrerasAprendizaje,
      apoyosAulaComun,
      apoyosAulaRecursos,
      estrategiasDuaJson,
      apoyosEspecialistasJson,
      seguimientoTrimestralJson,
    } = req.body;

    const updated = await prisma.planApoyoIndividual.upsert({
      where: { expedienteId },
      update: {
        estado: (estado as EstadoBloque) || 'BORRADOR',
        fechaElaboracion: fechaElaboracion ? new Date(fechaElaboracion) : null,
        fechaRevision: fechaRevision ? new Date(fechaRevision) : null,
        fortalezasEstudiante: fortalezasEstudiante ?? '',
        barrerasAprendizaje: barrerasAprendizaje ?? '',
        apoyosAulaComun: apoyosAulaComun ?? '',
        apoyosAulaRecursos: apoyosAulaRecursos ?? '',
        estrategiasDuaJson: estrategiasDuaJson || {},
        apoyosEspecialistasJson: apoyosEspecialistasJson || [],
        seguimientoTrimestralJson: seguimientoTrimestralJson || [],
        version: { increment: 1 },
      },
      create: {
        expedienteId,
        codigoVerificacion: generarCodigoVerificacion('PAI'),
        estado: (estado as EstadoBloque) || 'BORRADOR',
        fechaElaboracion: fechaElaboracion ? new Date(fechaElaboracion) : new Date(),
        fechaRevision: fechaRevision ? new Date(fechaRevision) : null,
        fortalezasEstudiante: fortalezasEstudiante || '',
        barrerasAprendizaje: barrerasAprendizaje || '',
        apoyosAulaComun: apoyosAulaComun || '',
        apoyosAulaRecursos: apoyosAulaRecursos || '',
        estrategiasDuaJson: estrategiasDuaJson || {},
        apoyosEspecialistasJson: apoyosEspecialistasJson || [],
        seguimientoTrimestralJson: seguimientoTrimestralJson || [],
      },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'PlanApoyoIndividual',
      entidadId: updated.id,
      usuarioId: req.user!.id,
      accion: 'GUARDAR_PAI',
      resumenCambio: `Guardó Plan de Apoyo Individual (PAI) — Estado: ${updated.estado}`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar PAI.' });
  }
});

// Guardar PACI (Plan de Adecuación Curricular Individual — Decreto 83)
router.put('/:expedienteId/paci', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteFase3(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const {
      estado,
      tipoAdecuacion,
      fechaElaboracion,
      criteriosAccesoJson,
      asignaturasOaJson,
      criteriosPromocion,
      participacionFamilia,
    } = req.body;

    const updated = await prisma.planAdecuacionCurricular.upsert({
      where: { expedienteId },
      update: {
        estado: (estado as EstadoBloque) || 'BORRADOR',
        tipoAdecuacion: tipoAdecuacion || 'ACCESO',
        fechaElaboracion: fechaElaboracion ? new Date(fechaElaboracion) : null,
        criteriosAccesoJson: criteriosAccesoJson || {},
        asignaturasOaJson: asignaturasOaJson || [],
        criteriosPromocion: criteriosPromocion ?? '',
        participacionFamilia: participacionFamilia ?? '',
        version: { increment: 1 },
      },
      create: {
        expedienteId,
        codigoVerificacion: generarCodigoVerificacion('PACI'),
        estado: (estado as EstadoBloque) || 'BORRADOR',
        tipoAdecuacion: tipoAdecuacion || 'ACCESO',
        fechaElaboracion: fechaElaboracion ? new Date(fechaElaboracion) : new Date(),
        criteriosAccesoJson: criteriosAccesoJson || {},
        asignaturasOaJson: asignaturasOaJson || [],
        criteriosPromocion: criteriosPromocion || '',
        participacionFamilia: participacionFamilia || '',
      },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'PlanAdecuacionCurricular',
      entidadId: updated.id,
      usuarioId: req.user!.id,
      accion: 'GUARDAR_PACI',
      resumenCambio: `Guardó PACI Decreto 83 (${updated.tipoAdecuacion}) — Estado: ${updated.estado}`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar PACI.' });
  }
});

// Registrar una evaluación tabulada (con cálculo automático de % de logro y categoría)
router.post('/:expedienteId/pruebas', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteFase3(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const { fechaAplicacion, codigoBateria, nombreBateria, areaEvaluada, tipoEscala, subpruebas, observacionesClinicas } =
      req.body as {
        fechaAplicacion?: string;
        codigoBateria: string;
        nombreBateria: string;
        areaEvaluada: string;
        tipoEscala?: 'PORCENTAJE' | 'ESTANDAR_100';
        subpruebas: SubpruebaInput[];
        observacionesClinicas?: string;
      };

    if (!nombreBateria || !Array.isArray(subpruebas) || subpruebas.length === 0) {
      res.status(400).json({ error: 'Debe indicar el nombre de la batería y al menos una subprueba.' });
      return;
    }

    const escala = tipoEscala === 'ESTANDAR_100' ? 'ESTANDAR_100' : 'PORCENTAJE';
    const resultado = tabularSubpruebas(subpruebas, escala);

    const created = await prisma.evaluacionPrueba.create({
      data: {
        expedienteId,
        profesionalId: req.user!.id,
        fechaAplicacion: fechaAplicacion ? new Date(fechaAplicacion) : new Date(),
        codigoBateria: codigoBateria || 'OTRA',
        nombreBateria: nombreBateria.trim(),
        areaEvaluada: areaEvaluada || 'PSICOPEDAGOGICA',
        tipoEscala: escala,
        subpruebasJson: resultado.subpruebas as object,
        puntajeGlobal: resultado.puntajeGlobal,
        categoriaGlobal: resultado.categoriaGlobal,
        observacionesClinicas: observacionesClinicas || '',
      },
      include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'EvaluacionPrueba',
      entidadId: created.id,
      usuarioId: req.user!.id,
      accion: 'TABULAR_PRUEBA',
      resumenCambio: `Tabuló ${created.nombreBateria} — Resultado global: ${created.puntajeGlobal}${escala === 'PORCENTAJE' ? '%' : ' pts'} (${created.categoriaGlobal})`,
    });

    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar evaluación tabulada.' });
  }
});

// Eliminar una evaluación tabulada
router.delete('/:expedienteId/pruebas/:pruebaId', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const pruebaId = Number(req.params.pruebaId);
    const check = await getExpedienteFase3(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    await prisma.evaluacionPrueba.deleteMany({ where: { id: pruebaId, expedienteId } });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar evaluación.' });
  }
});

// Exportar PAI o PACI a DOCX o PDF con QR
router.get('/:expedienteId/export/:tipo/:formato', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const tipo = String(req.params.tipo).toLowerCase();
    const formato = String(req.params.formato).toLowerCase();
    const check = await getExpedienteFase3(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const exp = check.expediente;
    const safeName = exp.estudiante.nombreIdentidad.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);

    if (formato === 'docx') {
      const buffer = tipo === 'pai' ? await generarDocxPai(exp) : await generarDocxPaci(exp);
      const filename = `${tipo.toUpperCase()}_2026_${safeName}.docx`;
      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(buffer);
      return;
    }

    if (formato === 'pdf') {
      const buffer = tipo === 'pai' ? await generarPdfPai(exp) : await generarPdfPaci(exp);
      const filename = `${tipo.toUpperCase()}_2026_${safeName}.pdf`;
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(buffer);
      return;
    }

    res.status(400).json({ error: 'Formato inválido (use docx o pdf).' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al exportar documento PAI/PACI.' });
  }
});

export default router;
