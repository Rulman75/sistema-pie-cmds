import 'dotenv/config';
import path from 'path';
import fs from 'fs';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { prisma } from './lib/prisma';
import { generateQrPng } from './lib/qrFooter';
import authRoutes from './routes/auth.routes';
import usuariosRoutes from './routes/usuarios.routes';
import expedientesRoutes from './routes/expedientes.routes';
import documentosRoutes from './routes/documentos.routes';
import fase3Routes from './routes/fase3.routes';
import leyTeaRoutes from './routes/leyTea.routes';
import fudeiRoutes from './routes/fudei.routes';
import redaccionesRoutes from './routes/redacciones.routes';
import matriculaRoutes from './routes/matricula.routes';

const app = express();
const PORT = Number(process.env.PORT) || 4100;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '';
const APP_VERSION: string = (() => {
  try {
    const pkgPath = path.join(__dirname, '..', 'package.json');
    return JSON.parse(fs.readFileSync(pkgPath, 'utf8')).version || '1.5.0';
  } catch {
    return '1.5.0';
  }
})();

app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(
  cors(
    CORS_ORIGIN
      ? { origin: CORS_ORIGIN.split(',').map((s) => s.trim()), credentials: true }
      : {}
  )
);
app.use(express.json({ limit: '10mb' }));

// Rate limit estricto para protección contra fuerza bruta en login y recuperación
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Demasiados intentos desde esta IP. Intenta nuevamente en 15 minutos.' },
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/recuperar-solicitar', authLimiter);
app.use('/api/auth/recuperar-confirmar', authLimiter);

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', service: 'sistema-pie-cmds', version: APP_VERSION, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error', message: 'Database unreachable' });
  }
});

// Imagen PNG QR para vista oficial e impresión en navegador
app.get('/api/verificar/:codigo/qr', async (req, res) => {
  try {
    const codigo = String(req.params.codigo || '').trim().toUpperCase();
    if (!codigo || codigo.length > 64) {
      res.status(400).end();
      return;
    }
    const png = await generateQrPng(codigo, 140);
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(png);
  } catch (err) {
    console.error(err);
    res.status(500).end();
  }
});

// Verificación pública de QR de trazabilidad documental interna CMDS
app.get('/api/verificar/:codigo', async (req, res) => {
  try {
    const codigo = String(req.params.codigo).trim().toUpperCase();

    const psico = await prisma.informePsicopedagogico.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true, estudiante: true } } },
    });
    if (psico) {
      res.json({
        valido: true,
        tipoDocumento: 'Informe de Evaluación Psicopedagógica 2026',
        codigo,
        establecimiento: `${psico.expediente.establecimiento.codigo} — ${psico.expediente.establecimiento.nombre}`,
        anioEscolar: psico.expediente.anioEscolar,
        estado: `Especialista: ${psico.estadoBloqueEspecialista} | Docente Aula: ${psico.estadoBloqueDocente}`,
        actualizadoEn: psico.updatedAt,
      });
      return;
    }

    const fam = await prisma.informeFamilia.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (fam) {
      res.json({
        valido: true,
        tipoDocumento: 'Informe para la Familia 2026',
        codigo,
        establecimiento: `${fam.expediente.establecimiento.codigo} — ${fam.expediente.establecimiento.nombre}`,
        anioEscolar: fam.expediente.anioEscolar,
        estado: fam.estado,
        actualizadoEn: fam.updatedAt,
      });
      return;
    }

    const fu = await prisma.formularioUnicoReevaluacion.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (fu) {
      res.json({
        valido: true,
        tipoDocumento: `Formulario Único de Reevaluación (${fu.tipoFormulario})`,
        codigo,
        establecimiento: `${fu.expediente.establecimiento.codigo} — ${fu.expediente.establecimiento.nombre}`,
        anioEscolar: fu.expediente.anioEscolar,
        estado: `${fu.estado} — Decisión: ${fu.decisionFinal}`,
        actualizadoEn: fu.updatedAt,
      });
      return;
    }

    const pai = await prisma.planApoyoIndividual.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (pai) {
      res.json({
        valido: true,
        tipoDocumento: 'Plan de Apoyo Individual (PAI) 2026',
        codigo,
        establecimiento: `${pai.expediente.establecimiento.codigo} — ${pai.expediente.establecimiento.nombre}`,
        anioEscolar: pai.expediente.anioEscolar,
        estado: pai.estado,
        actualizadoEn: pai.updatedAt,
      });
      return;
    }

    const paci = await prisma.planAdecuacionCurricular.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (paci) {
      res.json({
        valido: true,
        tipoDocumento: `Plan de Adecuación Curricular Individual (PACI — ${paci.tipoAdecuacion})`,
        codigo,
        establecimiento: `${paci.expediente.establecimiento.codigo} — ${paci.expediente.establecimiento.nombre}`,
        anioEscolar: paci.expediente.anioEscolar,
        estado: paci.estado,
        actualizadoEn: paci.updatedAt,
      });
      return;
    }

    const paec = await prisma.planPaec.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (paec) {
      res.json({
        valido: true,
        tipoDocumento: 'Plan de Acompañamiento Emocional y Conductual (PAEC — Ley 21.545)',
        codigo,
        establecimiento: `${paec.expediente.establecimiento.codigo} — ${paec.expediente.establecimiento.nombre}`,
        anioEscolar: paec.expediente.anioEscolar,
        estado: paec.estado,
        actualizadoEn: paec.updatedAt,
      });
      return;
    }

    const dec = await prisma.bitacoraDec.findUnique({
      where: { codigoCertificado: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (dec) {
      res.json({
        valido: true,
        tipoDocumento: 'Certificado de Asistencia de Apoderado — Episodio DEC (Ley 21.545)',
        codigo,
        establecimiento: `${dec.expediente.establecimiento.codigo} — ${dec.expediente.establecimiento.nombre}`,
        anioEscolar: dec.expediente.anioEscolar,
        estado: `Concurrencia registrada (${dec.horaLlegadaApoderado || '—'} a ${dec.horaRetiroApoderado || '—'})`,
        actualizadoEn: dec.fechaHora,
      });
      return;
    }

    const fudei = await prisma.borradorFudei.findUnique({
      where: { codigoVerificacion: codigo },
      include: { expediente: { include: { establecimiento: true } } },
    });
    if (fudei) {
      res.json({
        valido: true,
        tipoDocumento: 'Borrador Formulario Único de Evaluación Integral (FUDEI)',
        codigo,
        establecimiento: `${fudei.expediente.establecimiento.codigo} — ${fudei.expediente.establecimiento.nombre}`,
        anioEscolar: fudei.expediente.anioEscolar,
        estado: `${fudei.estado} (${fudei.porcentajeCompletitud}% completado)`,
        actualizadoEn: fudei.updatedAt,
      });
      return;
    }

    res.status(404).json({ valido: false, error: 'Código de documento PIE no encontrado.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al verificar documento.' });
  }
});

// Rutas API principales
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/expedientes', expedientesRoutes);
app.use('/api/documentos', documentosRoutes);
app.use('/api/fase3', fase3Routes);
app.use('/api/ley-tea', leyTeaRoutes);
app.use('/api/fudei', fudeiRoutes);
app.use('/api/redacciones', redaccionesRoutes);
app.use('/api/matricula', matriculaRoutes);

// Servir frontend compilado en producción (DMZ 200.29.191.72 / PM2)
const frontendDist = path.join(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('/{*path}', (_req, res) => {
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Plataforma Colaborativa PIE CMDS escuchando en http://localhost:${PORT}`);
});
