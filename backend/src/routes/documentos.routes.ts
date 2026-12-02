import { Router } from 'express';
import { CodigoDiagnosticoD170, DecisionCierrePIE, EstadoBloque, MotivoEvaluacion } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, requireAuth } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { getEsquemaFormularioUnico } from '../data/catalogosPie';
import { FU_OFICIALES_DATA } from '../data/fuOficialesData';
import { generarDocxFamilia, generarDocxFuReevaluacion, generarDocxPsicopedagogico } from '../services/exportDocx.service';
import { generarPdfFamilia, generarPdfFuReevaluacion, generarPdfPsicopedagogico } from '../services/exportPdf.service';

const router = Router();
router.use(requireAuth);

type CheckResult =
  | { ok: false; error: 403 | 404; message: string }
  | { ok: true; expediente: NonNullable<Awaited<ReturnType<typeof fetchExpedienteCompleto>>> };

async function fetchExpedienteCompleto(expedienteId: number) {
  return prisma.expedienteAnual.findUnique({
    where: { id: expedienteId },
    include: {
      estudiante: true,
      establecimiento: true,
      equipoAsignado: {
        include: { usuario: true },
      },
      informePsicopedagogico: {
        include: {
          especialista: true,
          docenteAula: true,
        },
      },
      informeFamilia: {
        include: { profesionalEntrega: true },
      },
      formularioReevaluacion: true,
    },
  });
}

async function getExpedienteAutorizado(expedienteId: number, req: AuthRequest): Promise<CheckResult> {
  const exp = await fetchExpedienteCompleto(expedienteId);
  if (!exp) return { ok: false, error: 404, message: 'Expediente no encontrado.' };
  if (!canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
    return { ok: false, error: 403, message: 'No tienes acceso a este expediente.' };
  }
  return { ok: true, expediente: exp };
}

// 1A. Guardar Bloque A del Informe Psicopedagógico (Especialista PIE) sin sobrescribir Bloque B del Docente
router.put('/:expedienteId/psicopedagogico/especialista', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    if (req.user!.rol === 'DOCENTE_AULA') {
      res.status(403).json({ error: 'El docente de aula regular solo puede editar la Pauta de Observación Pedagógica.' });
      return;
    }

    const {
      motivo,
      motivoOtroDetalle,
      fechaInforme,
      estadoBloqueEspecialista,
      instrumentosAplicados,
      historiaEscolar,
      analisisJson,
      sintesisJson,
      conclusion,
      sugerenciasJson,
    } = req.body as {
      motivo?: MotivoEvaluacion;
      motivoOtroDetalle?: string;
      fechaInforme?: string | null;
      estadoBloqueEspecialista?: EstadoBloque;
      instrumentosAplicados?: unknown[];
      historiaEscolar?: string;
      analisisJson?: Record<string, string>;
      sintesisJson?: Record<string, string>;
      conclusion?: string;
      sugerenciasJson?: Record<string, string>;
    };

    const existing = check.expediente.informePsicopedagogico;
    const updated = existing
      ? await prisma.informePsicopedagogico.update({
          where: { expedienteId },
          data: {
            motivo: motivo ?? existing.motivo,
            motivoOtroDetalle: motivoOtroDetalle !== undefined ? motivoOtroDetalle : existing.motivoOtroDetalle,
            fechaInforme: fechaInforme !== undefined ? (fechaInforme ? new Date(fechaInforme) : null) : existing.fechaInforme,
            estadoBloqueEspecialista: estadoBloqueEspecialista ?? 'BORRADOR',
            especialistaId: req.user!.id,
            instrumentosAplicados: (instrumentosAplicados as object) ?? (existing.instrumentosAplicados as object),
            historiaEscolar: historiaEscolar ?? existing.historiaEscolar,
            analisisJson: (analisisJson as object) ?? (existing.analisisJson as object),
            sintesisJson: (sintesisJson as object) ?? (existing.sintesisJson as object),
            conclusion: conclusion ?? existing.conclusion,
            sugerenciasJson: (sugerenciasJson as object) ?? (existing.sugerenciasJson as object),
            version: { increment: 1 },
          },
          include: { especialista: true, docenteAula: true },
        })
      : await prisma.informePsicopedagogico.create({
          data: {
            expedienteId,
            codigoVerificacion: generarCodigoVerificacion('PSI'),
            motivo: motivo ?? 'REEVALUACION',
            motivoOtroDetalle: motivoOtroDetalle || null,
            fechaInforme: fechaInforme ? new Date(fechaInforme) : new Date(),
            estadoBloqueEspecialista: estadoBloqueEspecialista ?? 'BORRADOR',
            especialistaId: req.user!.id,
            instrumentosAplicados: (instrumentosAplicados as object) || [],
            historiaEscolar: historiaEscolar || '',
            analisisJson: (analisisJson as object) || {},
            sintesisJson: (sintesisJson as object) || {},
            conclusion: conclusion || '',
            sugerenciasJson: (sugerenciasJson as object) || {},
          },
          include: { especialista: true, docenteAula: true },
        });

    // Sincronizar checklist automáticamente si ambos bloques están completos
    if (updated.estadoBloqueEspecialista === 'COMPLETADO' && updated.estadoBloqueDocente === 'COMPLETADO') {
      const checklist = (check.expediente.checklistJson as Record<string, boolean>) || {};
      await prisma.expedienteAnual.update({
        where: { id: expedienteId },
        data: { checklistJson: { ...checklist, informePsicopedagogico: true } },
      });
    }

    await registrarAuditoria({
      expedienteId,
      entidad: 'InformePsicopedagogico',
      entidadId: updated.id,
      seccion: 'BLOQUE_ESPECIALISTA',
      usuarioId: req.user!.id,
      accion: 'GUARDAR',
      resumenCambio: `Actualizó Bloque Especialista del Informe Psicopedagógico 2026 (Estado: ${updated.estadoBloqueEspecialista})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar Informe Psicopedagógico.' });
  }
});

// 1B. Guardar Bloque B (Pauta de Evaluación y Observación Pedagógica — Docente de Aula Regular)
router.put('/:expedienteId/psicopedagogico/docente', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const { fechaPautaDocente, estadoBloqueDocente, pautaPedagogicaJson, pautaSocialJson, observacionesDocente } =
      req.body as {
        fechaPautaDocente?: string | null;
        estadoBloqueDocente?: EstadoBloque;
        pautaPedagogicaJson?: Record<string, string>;
        pautaSocialJson?: Record<string, string>;
        observacionesDocente?: string;
      };

    const existing = check.expediente.informePsicopedagogico;
    const updated = existing
      ? await prisma.informePsicopedagogico.update({
          where: { expedienteId },
          data: {
            fechaPautaDocente:
              fechaPautaDocente !== undefined
                ? fechaPautaDocente
                  ? new Date(fechaPautaDocente)
                  : null
                : existing.fechaPautaDocente || new Date(),
            estadoBloqueDocente: estadoBloqueDocente ?? 'BORRADOR',
            docenteAulaId: req.user!.id,
            pautaPedagogicaJson: (pautaPedagogicaJson as object) ?? (existing.pautaPedagogicaJson as object),
            pautaSocialJson: (pautaSocialJson as object) ?? (existing.pautaSocialJson as object),
            observacionesDocente: observacionesDocente ?? existing.observacionesDocente,
            version: { increment: 1 },
          },
          include: { especialista: true, docenteAula: true },
        })
      : await prisma.informePsicopedagogico.create({
          data: {
            expedienteId,
            codigoVerificacion: generarCodigoVerificacion('PSI'),
            fechaPautaDocente: fechaPautaDocente ? new Date(fechaPautaDocente) : new Date(),
            estadoBloqueDocente: estadoBloqueDocente ?? 'BORRADOR',
            docenteAulaId: req.user!.id,
            pautaPedagogicaJson: (pautaPedagogicaJson as object) || {},
            pautaSocialJson: (pautaSocialJson as object) || {},
            observacionesDocente: observacionesDocente || '',
          },
          include: { especialista: true, docenteAula: true },
        });

    if (updated.estadoBloqueEspecialista === 'COMPLETADO' && updated.estadoBloqueDocente === 'COMPLETADO') {
      const checklist = (check.expediente.checklistJson as Record<string, boolean>) || {};
      await prisma.expedienteAnual.update({
        where: { id: expedienteId },
        data: { checklistJson: { ...checklist, informePsicopedagogico: true } },
      });
    }

    await registrarAuditoria({
      expedienteId,
      entidad: 'InformePsicopedagogico',
      entidadId: updated.id,
      seccion: 'PAUTA_DOCENTE_AULA',
      usuarioId: req.user!.id,
      accion: 'GUARDAR',
      resumenCambio: `Actualizó Pauta de Observación Pedagógica del Docente de Aula (Estado: ${updated.estadoBloqueDocente})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar Pauta Docente.' });
  }
});

// 2A. Pre-llenar Informe para la Familia 2026 automáticamente desde el Informe Psicopedagógico
router.post('/:expedienteId/familia/prellenar', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const exp = check.expediente;
    const psico = exp.informePsicopedagogico;
    const instrumentosArr = (psico?.instrumentosAplicados as { nombre?: string }[]) || [];
    const instrumentosTexto = instrumentosArr.map((i) => i.nombre).filter(Boolean).join(', ');
    const sintesis = (psico?.sintesisJson as Record<string, string>) || {};
    const sugerencias = (psico?.sugerenciasJson as Record<string, string>) || {};
    const apoderado = (exp.estudiante.apoderadoJson as Record<string, unknown>) || {};

    const updated = await prisma.informeFamilia.upsert({
      where: { expedienteId },
      update: {
        motivo: psico?.motivo === 'INGRESO' ? 'INGRESO' : 'REEVALUACION',
        fechaInformePsico: psico?.fechaInforme || null,
        instrumentosAplicados: instrumentosTexto || undefined,
        diagnosticoSinSiglas: exp.diagnosticoSinSiglas,
        profesionalEntregaId: req.user!.id,
        receptorJson: {
          ...apoderado,
          esApoderadoTitular: true,
          esSuplentePoderSimple: false,
          enPresenciaDe: '',
        },
        ambitoPedagogicoJson: {
          fortalezas: sintesis.cognitivasComunicativas || '',
          necesidadesApoyo: psico?.conclusion || '',
        },
        ambitoSocialJson: {
          fortalezas: sintesis.socioemocionales || '',
          necesidadesApoyo: sintesis.motorasAutonomia || '',
        },
        trabajoColaborativo: [sugerencias.establecimiento, sugerencias.equipoAula].filter(Boolean).join('\n'),
        apoyosHogar: sugerencias.familia || '',
        estado: 'BORRADOR',
        version: { increment: 1 },
      },
      create: {
        expedienteId,
        codigoVerificacion: generarCodigoVerificacion('FAM'),
        estado: 'BORRADOR',
        motivo: psico?.motivo === 'INGRESO' ? 'INGRESO' : 'REEVALUACION',
        fechaInformePsico: psico?.fechaInforme || null,
        instrumentosAplicados: instrumentosTexto,
        diagnosticoSinSiglas: exp.diagnosticoSinSiglas,
        profesionalEntregaId: req.user!.id,
        receptorJson: {
          ...apoderado,
          esApoderadoTitular: true,
          esSuplentePoderSimple: false,
          enPresenciaDe: '',
        },
        ambitoPedagogicoJson: {
          fortalezas: sintesis.cognitivasComunicativas || '',
          necesidadesApoyo: psico?.conclusion || '',
        },
        ambitoSocialJson: {
          fortalezas: sintesis.socioemocionales || '',
          necesidadesApoyo: sintesis.motorasAutonomia || '',
        },
        trabajoColaborativo: [sugerencias.establecimiento, sugerencias.equipoAula].filter(Boolean).join('\n'),
        apoyosHogar: sugerencias.familia || '',
      },
      include: { profesionalEntrega: true },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'InformeFamilia',
      entidadId: updated.id,
      seccion: 'PRELLENADO_AUTOMATICO',
      usuarioId: req.user!.id,
      accion: 'PRELLENAR',
      resumenCambio: 'Pre-llenado inteligente del Informe para la Familia 2026 desde Informe Psicopedagógico',
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al pre-llenar Informe para la Familia.' });
  }
});

// 2B. Guardar Informe para la Familia 2026
router.put('/:expedienteId/familia', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const {
      estado,
      motivo,
      fechaEntrega,
      receptorJson,
      instrumentosAplicados,
      fechaInformePsico,
      diagnosticoSinSiglas,
      ambitoPedagogicoJson,
      ambitoSocialJson,
      trabajoColaborativo,
      apoyosHogar,
      acuerdosCompromisos,
      fechasEvaluacionJson,
    } = req.body;

    const existing = check.expediente.informeFamilia;
    const updated = existing
      ? await prisma.informeFamilia.update({
          where: { expedienteId },
          data: {
            estado: estado ?? 'BORRADOR',
            motivo: motivo ?? existing.motivo,
            fechaEntrega: fechaEntrega !== undefined ? (fechaEntrega ? new Date(fechaEntrega) : null) : existing.fechaEntrega,
            profesionalEntregaId: req.user!.id,
            receptorJson: receptorJson ?? (existing.receptorJson as object),
            instrumentosAplicados: instrumentosAplicados ?? existing.instrumentosAplicados,
            fechaInformePsico:
              fechaInformePsico !== undefined
                ? fechaInformePsico
                  ? new Date(fechaInformePsico)
                  : null
                : existing.fechaInformePsico,
            diagnosticoSinSiglas: diagnosticoSinSiglas ?? existing.diagnosticoSinSiglas,
            ambitoPedagogicoJson: ambitoPedagogicoJson ?? (existing.ambitoPedagogicoJson as object),
            ambitoSocialJson: ambitoSocialJson ?? (existing.ambitoSocialJson as object),
            trabajoColaborativo: trabajoColaborativo ?? existing.trabajoColaborativo,
            apoyosHogar: apoyosHogar ?? existing.apoyosHogar,
            acuerdosCompromisos: acuerdosCompromisos ?? existing.acuerdosCompromisos,
            fechasEvaluacionJson: fechasEvaluacionJson ?? (existing.fechasEvaluacionJson as object),
            version: { increment: 1 },
          },
          include: { profesionalEntrega: true },
        })
      : await prisma.informeFamilia.create({
          data: {
            expedienteId,
            codigoVerificacion: generarCodigoVerificacion('FAM'),
            estado: estado ?? 'BORRADOR',
            motivo: motivo ?? 'REEVALUACION',
            fechaEntrega: fechaEntrega ? new Date(fechaEntrega) : null,
            profesionalEntregaId: req.user!.id,
            receptorJson: receptorJson || {},
            instrumentosAplicados: instrumentosAplicados || '',
            fechaInformePsico: fechaInformePsico ? new Date(fechaInformePsico) : null,
            diagnosticoSinSiglas: diagnosticoSinSiglas || check.expediente.diagnosticoSinSiglas,
            ambitoPedagogicoJson: ambitoPedagogicoJson || {},
            ambitoSocialJson: ambitoSocialJson || {},
            trabajoColaborativo: trabajoColaborativo || '',
            apoyosHogar: apoyosHogar || '',
            acuerdosCompromisos: acuerdosCompromisos || '',
            fechasEvaluacionJson: fechasEvaluacionJson || [],
          },
          include: { profesionalEntrega: true },
        });

    if (updated.estado === 'COMPLETADO') {
      const checklist = (check.expediente.checklistJson as Record<string, boolean>) || {};
      await prisma.expedienteAnual.update({
        where: { id: expedienteId },
        data: { checklistJson: { ...checklist, informeFamilia: true } },
      });
    }

    await registrarAuditoria({
      expedienteId,
      entidad: 'InformeFamilia',
      entidadId: updated.id,
      usuarioId: req.user!.id,
      accion: 'GUARDAR',
      resumenCambio: `Guardó Informe para la Familia 2026 (Estado: ${updated.estado})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar Informe para la Familia.' });
  }
});

// 3A. Obtener esquema oficial y dinámico de los 11 FU de Reevaluación + datos actuales
router.get('/:expedienteId/fu-reevaluacion/esquema', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const exp = check.expediente;
    let fu = exp.formularioReevaluacion;
    if (!fu) {
      fu = await prisma.formularioUnicoReevaluacion.create({
        data: {
          expedienteId,
          codigoVerificacion: generarCodigoVerificacion('FUR'),
          tipoFormulario: exp.codigoDiagnostico,
        },
      });
    }

    const reqTipo = req.query.tipo ? String(req.query.tipo) : '';
    const tipoActivo: CodigoDiagnosticoD170 =
      reqTipo && reqTipo in FU_OFICIALES_DATA
        ? (reqTipo as CodigoDiagnosticoD170)
        : fu.tipoFormulario;

    const seccionesJson = (fu.seccionesJson as Record<string, unknown>) || {};
    const formulariosOficiales =
      (seccionesJson.formulariosOficiales as Record<
        string,
        {
          values?: Record<string, string>;
          checkboxes?: Record<string, boolean>;
          estado?: EstadoBloque;
          decisionFinal?: DecisionCierrePIE;
          updatedAt?: string;
          updatedByName?: string;
        }
      >) || {};

    const catalogoFus = (Object.keys(FU_OFICIALES_DATA) as CodigoDiagnosticoD170[]).map((codigo) => {
      const s = FU_OFICIALES_DATA[codigo];
      const saved = formulariosOficiales[codigo];
      const tieneDatos = Boolean(
        saved &&
          ((saved.values && Object.values(saved.values).some((v) => String(v || '').trim() !== '')) ||
            (saved.checkboxes && Object.values(saved.checkboxes).some(Boolean)))
      );
      return {
        codigo,
        tipoNee: s.tipoNee,
        nombreCorto: s.nombreCorto,
        tituloOficial: s.tituloOficial,
        palette: s.palette,
        esDiagnosticoExpediente: codigo === exp.codigoDiagnostico,
        esPrincipalGuardado: codigo === fu!.tipoFormulario,
        tieneDatos,
        estado: saved?.estado || (codigo === fu!.tipoFormulario ? fu!.estado : 'PENDIENTE'),
        updatedAt: saved?.updatedAt || null,
      };
    });

    const esquema = getEsquemaFormularioUnico(tipoActivo);
    const esquemaOficial = FU_OFICIALES_DATA[tipoActivo];
    const savedActivo = formulariosOficiales[tipoActivo] || {};

    res.json({
      formulario: fu,
      tipoActivo,
      esquema,
      esquemaOficial,
      catalogoFus,
      datosActivo: {
        values: savedActivo.values || {},
        checkboxes: savedActivo.checkboxes || {},
        estado: savedActivo.estado || 'BORRADOR',
        decisionFinal: savedActivo.decisionFinal || fu.decisionFinal,
        updatedAt: savedActivo.updatedAt || null,
        updatedByName: savedActivo.updatedByName || null,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener esquema de Formulario Único.' });
  }
});

// 3A-bis. Guardar Formulario Único Oficial completo (flexible por tipoFormulario sin sobrescribir otros FU)
router.put('/:expedienteId/fu-reevaluacion/oficial', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const {
      tipoFormulario,
      values,
      checkboxes,
      estado,
      decisionFinal,
      establecerComoPrincipal,
    } = req.body as {
      tipoFormulario: CodigoDiagnosticoD170;
      values?: Record<string, string>;
      checkboxes?: Record<string, boolean>;
      estado?: EstadoBloque;
      decisionFinal?: DecisionCierrePIE;
      establecerComoPrincipal?: boolean;
    };

    if (!tipoFormulario || !(tipoFormulario in FU_OFICIALES_DATA)) {
      res.status(400).json({ error: 'Código de Formulario Único inválido.' });
      return;
    }

    let fu = check.expediente.formularioReevaluacion;
    if (!fu) {
      fu = await prisma.formularioUnicoReevaluacion.create({
        data: {
          expedienteId,
          codigoVerificacion: generarCodigoVerificacion('FUR'),
          tipoFormulario,
        },
      });
    }

    const seccionesActuales = { ...((fu.seccionesJson as Record<string, unknown>) || {}) };
    const formulariosOficiales = {
      ...((seccionesActuales.formulariosOficiales as Record<string, unknown>) || {}),
    };

    const nextEstado = estado || 'BORRADOR';
    formulariosOficiales[tipoFormulario] = {
      values: values || {},
      checkboxes: checkboxes || {},
      estado: nextEstado,
      decisionFinal: decisionFinal || fu.decisionFinal,
      updatedAt: new Date().toISOString(),
      updatedBy: req.user!.id,
      updatedByName: req.user!.nombreIdentidad,
    };
    seccionesActuales.formulariosOficiales = formulariosOficiales;

    const profsActuales = [
      ...((fu.profesionalesJson as { usuarioId: number; nombre: string; especialidad: string; rut: string }[]) || []),
    ];
    if (!profsActuales.some((p) => p.usuarioId === req.user!.id)) {
      profsActuales.push({
        usuarioId: req.user!.id,
        nombre: req.user!.nombreIdentidad,
        especialidad: req.user!.especialidad,
        rut: req.user!.rut,
      });
    }

    const updated = await prisma.formularioUnicoReevaluacion.update({
      where: { id: fu.id },
      data: {
        tipoFormulario: establecerComoPrincipal ? tipoFormulario : fu.tipoFormulario,
        seccionesJson: seccionesActuales as object,
        profesionalesJson: profsActuales as object,
        estado: nextEstado === 'COMPLETADO' ? 'COMPLETADO' : fu.estado === 'PENDIENTE' ? 'BORRADOR' : fu.estado,
        decisionFinal: decisionFinal || fu.decisionFinal,
        fechaCierre: nextEstado === 'COMPLETADO' ? new Date() : fu.fechaCierre,
        version: { increment: 1 },
      },
    });

    if (nextEstado === 'COMPLETADO') {
      const checklist = (check.expediente.checklistJson as Record<string, boolean>) || {};
      await prisma.expedienteAnual.update({
        where: { id: expedienteId },
        data: {
          checklistJson: { ...checklist, fuReevaluacion: true },
          estadoProceso: decisionFinal === 'EGRESA_PIE' ? 'EGRESADO' : check.expediente.estadoProceso,
        },
      });
    }

    await registrarAuditoria({
      expedienteId,
      entidad: 'FormularioUnicoReevaluacion',
      entidadId: updated.id,
      seccion: `FU_OFICIAL_${tipoFormulario}`,
      usuarioId: req.user!.id,
      accion: 'GUARDAR',
      resumenCambio: `Guardó Formulario Único Oficial ${tipoFormulario} (Estado: ${nextEstado})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar Formulario Único Oficial.' });
  }
});

// 3B. Guardar una sección específica del Formulario Único de Reevaluación (colaborativo sin colisiones)
router.put('/:expedienteId/fu-reevaluacion/seccion/:sectionId', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const sectionId = String(req.params.sectionId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const { estadoSeccion, fields } = req.body as {
      estadoSeccion?: EstadoBloque;
      fields: Record<string, unknown>;
    };

    let fu = check.expediente.formularioReevaluacion;
    if (!fu) {
      fu = await prisma.formularioUnicoReevaluacion.create({
        data: {
          expedienteId,
          codigoVerificacion: generarCodigoVerificacion('FUR'),
          tipoFormulario: check.expediente.codigoDiagnostico,
        },
      });
    }

    const seccionesActuales = (fu.seccionesJson as Record<string, unknown>) || {};
    seccionesActuales[sectionId] = {
      estado: estadoSeccion || 'BORRADOR',
      updatedBy: req.user!.id,
      updatedByName: req.user!.nombreIdentidad,
      updatedByEspecialidad: req.user!.especialidad,
      updatedAt: new Date().toISOString(),
      fields: fields || {},
    };

    // Registrar al profesional en la nómina de participantes del FU
    const profsActuales = (fu.profesionalesJson as { usuarioId: number; nombre: string; especialidad: string; rut: string }[]) || [];
    if (!profsActuales.some((p) => p.usuarioId === req.user!.id)) {
      profsActuales.push({
        usuarioId: req.user!.id,
        nombre: req.user!.nombreIdentidad,
        especialidad: req.user!.especialidad,
        rut: req.user!.rut,
      });
    }

    const updated = await prisma.formularioUnicoReevaluacion.update({
      where: { id: fu.id },
      data: {
        seccionesJson: seccionesActuales as object,
        profesionalesJson: profsActuales as object,
        estado: fu.estado === 'PENDIENTE' ? 'BORRADOR' : fu.estado,
        version: { increment: 1 },
      },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'FormularioUnicoReevaluacion',
      entidadId: updated.id,
      seccion: sectionId,
      usuarioId: req.user!.id,
      accion: 'GUARDAR_SECCION',
      resumenCambio: `Completó/actualizó sección "${sectionId}" del FU Reevaluación (${updated.tipoFormulario})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar sección del Formulario Único.' });
  }
});

// 3C. Cerrar / finalizar Formulario Único de Reevaluación y decisión de continuidad PIE
router.put('/:expedienteId/fu-reevaluacion/cierre', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const { estado, decisionFinal, fechaCierre } = req.body as {
      estado: EstadoBloque;
      decisionFinal: DecisionCierrePIE;
      fechaCierre?: string | null;
    };

    const fu = check.expediente.formularioReevaluacion;
    if (!fu) {
      res.status(404).json({ error: 'Formulario Único no inicializado.' });
      return;
    }

    const updated = await prisma.formularioUnicoReevaluacion.update({
      where: { id: fu.id },
      data: {
        estado: estado || fu.estado,
        decisionFinal: decisionFinal || fu.decisionFinal,
        fechaCierre: fechaCierre ? new Date(fechaCierre) : estado === 'COMPLETADO' ? new Date() : fu.fechaCierre,
        version: { increment: 1 },
      },
    });

    if (updated.estado === 'COMPLETADO') {
      const checklist = (check.expediente.checklistJson as Record<string, boolean>) || {};
      await prisma.expedienteAnual.update({
        where: { id: expedienteId },
        data: {
          checklistJson: { ...checklist, fuReevaluacion: true },
          estadoProceso: decisionFinal === 'EGRESA_PIE' ? 'EGRESADO' : 'EN_CIERRE',
        },
      });
    }

    await registrarAuditoria({
      expedienteId,
      entidad: 'FormularioUnicoReevaluacion',
      entidadId: updated.id,
      seccion: 'CIERRE',
      usuarioId: req.user!.id,
      accion: 'CIERRE_FU',
      resumenCambio: `Actualizó cierre FU Reevaluación (${updated.tipoFormulario}): Estado ${updated.estado}, Decisión ${updated.decisionFinal}`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar cierre del Formulario Único.' });
  }
});

// 4. Exportación oficial DOCX y PDF con código QR
router.get('/:expedienteId/export/:tipo/:formato', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const tipo = String(req.params.tipo);
    const formato = String(req.params.formato).toLowerCase();

    const check = await getExpedienteAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const exp = check.expediente;
    const safeStudent = exp.estudiante.nombreIdentidad.replace(/[^a-zA-Z0-9]+/g, '_').slice(0, 40);
    const reqCodigoFu = String(req.query.tipoFu || req.query.codigo || '');
    const codigoFu =
      reqCodigoFu && reqCodigoFu in FU_OFICIALES_DATA
        ? (reqCodigoFu as CodigoDiagnosticoD170)
        : exp.formularioReevaluacion?.tipoFormulario || exp.codigoDiagnostico;

    if (formato === 'docx') {
      let buffer: Buffer;
      let filename: string;

      if (tipo === 'psicopedagogico') {
        buffer = await generarDocxPsicopedagogico(exp);
        filename = `Informe_Evaluacion_Psicopedagogica_2026_${safeStudent}.docx`;
      } else if (tipo === 'familia') {
        buffer = await generarDocxFamilia(exp);
        filename = `Informe_Para_La_Familia_2026_${safeStudent}.docx`;
      } else if (tipo === 'fu-reevaluacion') {
        buffer = await generarDocxFuReevaluacion(exp, codigoFu);
        filename = `FU_Reevaluacion_${codigoFu}_2026_${safeStudent}.docx`;
      } else {
        res.status(400).json({ error: 'Tipo de documento inválido.' });
        return;
      }

      res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(buffer);
      return;
    }

    if (formato === 'pdf') {
      let buffer: Buffer;
      let filename: string;

      if (tipo === 'psicopedagogico') {
        buffer = await generarPdfPsicopedagogico(exp);
        filename = `Informe_Evaluacion_Psicopedagogica_2026_${safeStudent}.pdf`;
      } else if (tipo === 'familia') {
        buffer = await generarPdfFamilia(exp);
        filename = `Informe_Para_La_Familia_2026_${safeStudent}.pdf`;
      } else if (tipo === 'fu-reevaluacion') {
        buffer = await generarPdfFuReevaluacion(exp, codigoFu);
        filename = `FU_Reevaluacion_${codigoFu}_2026_${safeStudent}.pdf`;
      } else {
        res.status(400).json({ error: 'Tipo de documento inválido.' });
        return;
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.send(buffer);
      return;
    }

    res.status(400).json({ error: 'Formato debe ser docx o pdf.' });
  } catch (err) {
    console.error('Export error:', err);
    res.status(500).json({ error: 'Error al generar el documento oficial.' });
  }
});

export default router;
