import { Router } from 'express';
import { EstadoBloque } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, requireAuth } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { generarPdfCertificadoDec, generarPdfPaec } from '../services/exportFase4.service';

const router = Router();
router.use(requireAuth);

async function getExpAutorizado(expedienteId: number, req: AuthRequest) {
  const exp = await prisma.expedienteAnual.findUnique({
    where: { id: expedienteId },
    include: {
      estudiante: true,
      establecimiento: true,
      planPaec: true,
      bitacorasDec: {
        include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
        orderBy: { fechaHora: 'desc' },
      },
      actasEntrevista: {
        include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
        orderBy: { fecha: 'desc' },
      },
    },
  });
  if (!exp) return { ok: false as const, error: 404 as const, message: 'Expediente no encontrado.' };
  if (!canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
    return { ok: false as const, error: 403 as const, message: 'Sin acceso al expediente.' };
  }
  return { ok: true as const, expediente: exp };
}

// Obtener PAEC + Bitácora DEC + Actas de Entrevista del expediente
router.get('/:expedienteId', async (req: AuthRequest, res) => {
  try {
    const check = await getExpAutorizado(Number(req.params.expedienteId), req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }
    res.json({
      paec: check.expediente.planPaec,
      bitacorasDec: check.expediente.bitacorasDec,
      actasEntrevista: check.expediente.actasEntrevista,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cargar módulo Ley TEA.' });
  }
});

// Guardar PAEC (Plan de Acompañamiento Emocional y Conductual)
router.put('/:expedienteId/paec', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }
    const { estado, detonantes, senalesAlerta, estrategiasPrevencion, protocoloContencion, adultosReferentesJson, acuerdosFamilia } = req.body;

    const updated = await prisma.planPaec.upsert({
      where: { expedienteId },
      update: {
        estado: (estado as EstadoBloque) || 'BORRADOR',
        detonantes: detonantes ?? '',
        senalesAlerta: senalesAlerta ?? '',
        estrategiasPrevencion: estrategiasPrevencion ?? '',
        protocoloContencion: protocoloContencion ?? '',
        adultosReferentesJson: adultosReferentesJson || [],
        acuerdosFamilia: acuerdosFamilia ?? '',
        version: { increment: 1 },
      },
      create: {
        expedienteId,
        codigoVerificacion: generarCodigoVerificacion('PAEC'),
        estado: (estado as EstadoBloque) || 'BORRADOR',
        detonantes: detonantes || '',
        senalesAlerta: senalesAlerta || '',
        estrategiasPrevencion: estrategiasPrevencion || '',
        protocoloContencion: protocoloContencion || '',
        adultosReferentesJson: adultosReferentesJson || [],
        acuerdosFamilia: acuerdosFamilia || '',
      },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'PlanPaec',
      entidadId: updated.id,
      usuarioId: req.user!.id,
      accion: 'GUARDAR_PAEC',
      resumenCambio: `Guardó Plan PAEC Ley 21.545 (${updated.estado})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar PAEC.' });
  }
});

// Exportar PAEC PDF con QR
router.get('/:expedienteId/paec/pdf', async (req: AuthRequest, res) => {
  try {
    const check = await getExpAutorizado(Number(req.params.expedienteId), req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }
    const pdf = await generarPdfPaec(check.expediente);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="PAEC_2026_${check.expediente.id}.pdf"`);
    res.send(pdf);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al exportar PAEC.' });
  }
});

// Registrar episodio en Bitácora DEC
router.post('/:expedienteId/dec', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }

    const {
      fechaHora,
      duracionMinutos,
      contextoDetonante,
      descripcionEpisodio,
      estrategiasAplicadas,
      requirioApoderado,
      nombreApoderadoAsistente,
      rutApoderadoAsistente,
      horaLlegadaApoderado,
      horaRetiroApoderado,
      acuerdosPosteriores,
    } = req.body;

    const created = await prisma.bitacoraDec.create({
      data: {
        expedienteId,
        profesionalId: req.user!.id,
        codigoCertificado: generarCodigoVerificacion('DEC'),
        fechaHora: fechaHora ? new Date(fechaHora) : new Date(),
        duracionMinutos: Number(duracionMinutos) || 15,
        contextoDetonante: contextoDetonante || '',
        descripcionEpisodio: descripcionEpisodio || '',
        estrategiasAplicadas: estrategiasAplicadas || '',
        requirioApoderado: Boolean(requirioApoderado),
        nombreApoderadoAsistente: nombreApoderadoAsistente || null,
        rutApoderadoAsistente: rutApoderadoAsistente || null,
        horaLlegadaApoderado: horaLlegadaApoderado || null,
        horaRetiroApoderado: horaRetiroApoderado || null,
        acuerdosPosteriores: acuerdosPosteriores || '',
      },
      include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'BitacoraDec',
      entidadId: created.id,
      usuarioId: req.user!.id,
      accion: 'REGISTRAR_DEC',
      resumenCambio: `Registró episodio DEC (${created.duracionMinutos} min${created.requirioApoderado ? ', con asistencia de apoderado' : ''})`,
    });

    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar episodio DEC.' });
  }
});

// Descargar Certificado de Asistencia de Apoderado DEC (PDF con QR)
router.get('/:expedienteId/dec/:decId/certificado-pdf', async (req: AuthRequest, res) => {
  try {
    const decId = Number(req.params.decId);
    const dec = await prisma.bitacoraDec.findUnique({
      where: { id: decId },
      include: {
        expediente: { include: { estudiante: true, establecimiento: true } },
        profesional: true,
      },
    });
    if (!dec || !canAccessEstablecimiento(req.user!, dec.expediente.establecimientoId)) {
      res.status(404).json({ error: 'Registro DEC no encontrado.' });
      return;
    }
    const pdf = await generarPdfCertificadoDec(dec);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Certificado_Asistencia_Apoderado_DEC_${dec.codigoCertificado}.pdf"`);
    res.send(pdf);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al generar certificado DEC.' });
  }
});

// Registrar Acta de Entrevista con Apoderado
router.post('/:expedienteId/actas-entrevista', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const check = await getExpAutorizado(expedienteId, req);
    if (!check.ok) {
      res.status(check.error).json({ error: check.message });
      return;
    }
    const { fecha, nombreApoderado, rutApoderado, motivo, temasTratados, acuerdos } = req.body;
    const acta = await prisma.actaEntrevistaApoderado.create({
      data: {
        expedienteId,
        profesionalId: req.user!.id,
        fecha: fecha ? new Date(fecha) : new Date(),
        nombreApoderado: String(nombreApoderado || '').trim(),
        rutApoderado: rutApoderado || null,
        motivo: String(motivo || '').trim(),
        temasTratados: String(temasTratados || '').trim(),
        acuerdos: String(acuerdos || '').trim(),
      },
      include: { profesional: { select: { id: true, nombreIdentidad: true, especialidad: true } } },
    });
    res.status(201).json(acta);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar acta de entrevista.' });
  }
});

export default router;
