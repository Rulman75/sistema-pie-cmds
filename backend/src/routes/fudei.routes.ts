import { Router } from 'express';
import { EstadoBloque } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, requireAuth } from '../lib/auth';
import { generarCodigoVerificacion, registrarAuditoria } from '../lib/audit';
import { generarPdfFudei } from '../services/exportFase4.service';

const router = Router();
router.use(requireAuth);

export const AMBITOS_FUDEI_MINEDUC: Record<string, string[]> = {
  Cognitivo: ['Atención sostenida / selectiva', 'Memoria corto y largo plazo', 'Funciones ejecutivas y planificación', 'Razonamiento lógico-abstracto'],
  Lenguaje: ['Nivel fonológico', 'Nivel morfosintáctico', 'Nivel léxico-semántico', 'Nivel pragmático'],
  Comunicación: ['Comprensión de instrucciones', 'Expresión oral espontánea', 'Uso de sistemas aumentativos/alternativos (SAAC)', 'Lengua de Señas Chilena (LSCh)'],
  Sensoperceptivo: ['Procesamiento auditivo', 'Procesamiento visual', 'Integración sensorial / táctil', 'Uso de ayudas técnicas ópticas/auditivas'],
  Psicomotor: ['Motricidad gruesa y equilibrio', 'Motricidad fina y grafomotricidad', 'Autonomía funcional y desplazamientos'],
  'Afectivo y Social': ['Interacción y juego con pares', 'Comprensión de normas sociales', 'Vínculos y pertenencia al curso'],
  Emocional: ['Autorregulación emocional', 'Tolerancia a la frustración', 'Autoestima y seguridad personal'],
  'Curricular (Obligatorio)': ['Lectura (decodificación y comprensión)', 'Escritura y producción de textos', 'Matemática y resolución de problemas', 'Acceso a otras asignaturas del plan'],
  Familiar: ['Rutinas de apoyo escolar en hogar', 'Asistencia regular y controles de salud', 'Articulación escuela-familia'],
  Otro: ['Requiere Plan PAEC (Ley 21.545)', 'Apoyos en recreos / espacios comunes'],
};

function calcularCompletitudFudei(data: {
  antecedentesIndicesJson?: Record<string, string>;
  ambitosNeeJson?: Record<string, string[]>;
  fortalezasIndice81?: string;
  profesionalesRequeridosJson?: string[];
}): number {
  let pts = 0;
  const total = 10;
  const idx = data.antecedentesIndicesJson || {};
  if (idx.idx13_anamnesis?.trim()) pts++;
  if (idx.idx15_salud?.trim()) pts++;
  if (idx.idx16_psicoeducativa?.trim()) pts++;
  if (idx.idx17_famFav?.trim()) pts++;
  if (idx.idx18_famDif?.trim()) pts++;
  if (idx.idx19_escFav?.trim()) pts++;
  if (idx.idx20_escDif?.trim()) pts++;
  if (data.fortalezasIndice81?.trim()) pts++;
  const ambitosMarcados = Object.values(data.ambitosNeeJson || {}).some((arr) => Array.isArray(arr) && arr.length > 0);
  if (ambitosMarcados) pts++;
  if ((data.profesionalesRequeridosJson || []).length >= 2) pts++;
  return Math.round((pts / total) * 100);
}

router.get('/:expedienteId', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const exp = await prisma.expedienteAnual.findUnique({
      where: { id: expedienteId },
      include: { borradorFudei: true },
    });
    if (!exp) {
      res.status(404).json({ error: 'Expediente no encontrado.' });
      return;
    }
    if (!canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso.' });
      return;
    }
    res.json({ fudei: exp.borradorFudei, ambitosCatalogo: AMBITOS_FUDEI_MINEDUC });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cargar Borrador FUDEI.' });
  }
});

router.put('/:expedienteId', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const exp = await prisma.expedienteAnual.findUnique({ where: { id: expedienteId } });
    if (!exp || !canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso al expediente.' });
      return;
    }

    const { estado, datosSigeJson, antecedentesIndicesJson, ambitosNeeJson, fortalezasIndice81, profesionalesRequeridosJson, requierePaci } = req.body;
    const porcentajeCompletitud = calcularCompletitudFudei({
      antecedentesIndicesJson,
      ambitosNeeJson,
      fortalezasIndice81,
      profesionalesRequeridosJson,
    });

    const updated = await prisma.borradorFudei.upsert({
      where: { expedienteId },
      update: {
        estado: (estado as EstadoBloque) || 'BORRADOR',
        porcentajeCompletitud,
        datosSigeJson: datosSigeJson || {},
        antecedentesIndicesJson: antecedentesIndicesJson || {},
        ambitosNeeJson: ambitosNeeJson || {},
        fortalezasIndice81: fortalezasIndice81 ?? '',
        profesionalesRequeridosJson: profesionalesRequeridosJson || [],
        requierePaci: Boolean(requierePaci),
        version: { increment: 1 },
      },
      create: {
        expedienteId,
        codigoVerificacion: generarCodigoVerificacion('FUD'),
        estado: (estado as EstadoBloque) || 'BORRADOR',
        porcentajeCompletitud,
        datosSigeJson: datosSigeJson || {},
        antecedentesIndicesJson: antecedentesIndicesJson || {},
        ambitosNeeJson: ambitosNeeJson || {},
        fortalezasIndice81: fortalezasIndice81 || '',
        profesionalesRequeridosJson: profesionalesRequeridosJson || [],
        requierePaci: Boolean(requierePaci),
      },
    });

    await registrarAuditoria({
      expedienteId,
      entidad: 'BorradorFudei',
      entidadId: updated.id,
      usuarioId: req.user!.id,
      accion: 'GUARDAR_FUDEI',
      resumenCambio: `Guardó Borrador FUDEI (${porcentajeCompletitud}% completado, estado: ${updated.estado})`,
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar Borrador FUDEI.' });
  }
});

router.get('/:expedienteId/pdf', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const exp = await prisma.expedienteAnual.findUnique({
      where: { id: expedienteId },
      include: { estudiante: true, establecimiento: true, borradorFudei: true },
    });
    if (!exp || !canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
      res.status(404).json({ error: 'Expediente no encontrado.' });
      return;
    }
    const pdf = await generarPdfFudei(exp);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="Borrador_FUDEI_2026_${exp.id}.pdf"`);
    res.send(pdf);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al exportar Borrador FUDEI.' });
  }
});

export default router;
