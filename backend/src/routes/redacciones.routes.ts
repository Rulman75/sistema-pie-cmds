import { Router } from 'express';
import { prisma } from '../lib/prisma';
import { AuthRequest, canAccessEstablecimiento, requireAuth } from '../lib/auth';

const router = Router();
router.use(requireAuth);

// Listar mis redacciones personalizadas (y las compartidas en el establecimiento)
router.get('/', async (req: AuthRequest, res) => {
  try {
    const categoria = typeof req.query.categoria === 'string' ? req.query.categoria : undefined;
    const where: Record<string, unknown> = {
      OR: [{ usuarioId: req.user!.id }, { compartidaEstablecimiento: true }],
    };
    if (categoria) where.categoria = categoria;

    const items = await prisma.redaccionPersonalizada.findMany({
      where,
      include: { usuario: { select: { id: true, nombreIdentidad: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener redacciones personalizadas.' });
  }
});

// Crear redacción propia reutilizable
router.post('/', async (req: AuthRequest, res) => {
  try {
    const { categoria, titulo, codigoDiagnostico, texto, compartidaEstablecimiento } = req.body as {
      categoria: string;
      titulo: string;
      codigoDiagnostico?: string;
      texto: string;
      compartidaEstablecimiento?: boolean;
    };
    if (!categoria || !titulo || !texto) {
      res.status(400).json({ error: 'Categoría, título y texto son obligatorios.' });
      return;
    }

    const created = await prisma.redaccionPersonalizada.create({
      data: {
        usuarioId: req.user!.id,
        categoria,
        titulo: titulo.trim(),
        codigoDiagnostico: codigoDiagnostico || null,
        texto: texto.trim(),
        compartidaEstablecimiento: Boolean(compartidaEstablecimiento),
      },
      include: { usuario: { select: { id: true, nombreIdentidad: true } } },
    });
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar redacción personalizada.' });
  }
});

// Eliminar redacción propia
router.delete('/:id', async (req: AuthRequest, res) => {
  try {
    await prisma.redaccionPersonalizada.deleteMany({
      where: { id: Number(req.params.id), usuarioId: req.user!.id },
    });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar redacción.' });
  }
});

// Obtener fragmentos ya escritos en otros documentos del mismo estudiante (para reutilizar sin reescribir)
router.get('/expediente/:expedienteId/reutilizables', async (req: AuthRequest, res) => {
  try {
    const expedienteId = Number(req.params.expedienteId);
    const exp = await prisma.expedienteAnual.findUnique({
      where: { id: expedienteId },
      include: {
        informePsicopedagogico: true,
        informeFamilia: true,
        planApoyoIndividual: true,
        planPaec: true,
      },
    });
    if (!exp || !canAccessEstablecimiento(req.user!, exp.establecimientoId)) {
      res.status(403).json({ error: 'Sin acceso.' });
      return;
    }

    const fragmentos: { origen: string; titulo: string; texto: string }[] = [];
    const psico = exp.informePsicopedagogico;
    if (psico) {
      const a = (psico.analisisJson as Record<string, string>) || {};
      const s = (psico.sintesisJson as Record<string, string>) || {};
      if (psico.historiaEscolar?.trim()) fragmentos.push({ origen: 'Inf. Psicopedagógico', titulo: 'Historia Escolar', texto: psico.historiaEscolar });
      if (a.cognitivasComunicativas?.trim()) fragmentos.push({ origen: 'Inf. Psicopedagógico', titulo: 'Análisis Cognitivo y Comunicativo', texto: a.cognitivasComunicativas });
      if (a.socioemocionales?.trim()) fragmentos.push({ origen: 'Inf. Psicopedagógico', titulo: 'Análisis Socioemocional', texto: a.socioemocionales });
      if (s.cognitivasComunicativas?.trim()) fragmentos.push({ origen: 'Inf. Psicopedagógico', titulo: 'Síntesis Cognitiva', texto: s.cognitivasComunicativas });
      if (psico.conclusion?.trim()) fragmentos.push({ origen: 'Inf. Psicopedagógico', titulo: 'Conclusión', texto: psico.conclusion });
    }
    if (exp.informeFamilia?.trabajoColaborativo?.trim()) {
      fragmentos.push({ origen: 'Inf. Familia', titulo: 'Trabajo Colaborativo', texto: exp.informeFamilia.trabajoColaborativo });
    }
    if (exp.planApoyoIndividual?.fortalezasEstudiante?.trim()) {
      fragmentos.push({ origen: 'PAI', titulo: 'Fortalezas del Estudiante', texto: exp.planApoyoIndividual.fortalezasEstudiante });
    }
    if (exp.planPaec?.estrategiasPrevencion?.trim()) {
      fragmentos.push({ origen: 'PAEC', titulo: 'Estrategias Preventivas TEA', texto: exp.planPaec.estrategiasPrevencion });
    }

    res.json(fragmentos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al consultar textos del estudiante.' });
  }
});

export default router;
