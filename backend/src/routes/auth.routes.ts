import crypto from 'crypto';
import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import {
  AuthRequest,
  normalizeRut,
  registrarAuditoriaAcceso,
  requireAuth,
  requireRoles,
  signToken,
  validarPoliticaContrasena,
} from '../lib/auth';
import { enviarCorreoSeguridad, isSmtpConfigured } from '../lib/mailer';
import {
  CHECKLIST_EXPEDIENTE_ITEMS,
  ESCALA_PAUTA_DOCENTE,
  INSTRUMENTOS_SUGERIDOS,
  LISTADO_DIAGNOSTICOS_D170,
  PAUTA_PEDAGOGICA_INDICADORES,
  PAUTA_SOCIAL_INDICADORES,
} from '../data/catalogosPie';
import { TEXTOS_PREDEFINIDOS_PIE } from '../data/textosPredefinidosPie';

const router = Router();
const MAX_INTENTOS_FALLIDOS = 5;
const MINUTOS_BLOQUEO = 15;

router.post('/login', async (req, res) => {
  try {
    const { rut, password } = req.body as { rut?: string; password?: string };
    if (!rut || !password) {
      res.status(400).json({ error: 'Debe ingresar RUT y contraseña.' });
      return;
    }

    const cleanRut = normalizeRut(rut);
    const usuario = await prisma.usuario.findUnique({
      where: { rut: cleanRut },
      include: {
        establecimientos: {
          include: { establecimiento: true },
        },
      },
    });

    if (!usuario) {
      await registrarAuditoriaAcceso({ rutIntentado: cleanRut, evento: 'LOGIN_FALLIDO', detalle: 'RUT no registrado', req });
      res.status(401).json({ error: 'Credenciales inválidas.' });
      return;
    }

    if (!usuario.activo) {
      await registrarAuditoriaAcceso({ usuarioId: usuario.id, rutIntentado: cleanRut, evento: 'LOGIN_FALLIDO', detalle: 'Cuenta desactivada', req });
      res.status(403).json({ error: 'Tu cuenta se encuentra desactivada. Contacta al Coordinador PIE o Administrador CMDS.' });
      return;
    }

    if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
      const minsRestantes = Math.ceil((usuario.bloqueadoHasta.getTime() - Date.now()) / 60000);
      await registrarAuditoriaAcceso({ usuarioId: usuario.id, rutIntentado: cleanRut, evento: 'BLOQUEO_TEMPORAL', detalle: `Cuenta bloqueada (${minsRestantes} min restantes)`, req });
      res.status(423).json({
        error: `Cuenta bloqueada temporalmente por seguridad tras múltiples intentos fallidos. Intenta nuevamente en ${minsRestantes} minuto(s) o solicita reseteo a tu Coordinador PIE.`,
      });
      return;
    }

    const ok = await bcrypt.compare(password, usuario.passwordHash);
    if (!ok) {
      const nuevosIntentos = usuario.intentosFallidos + 1;
      const bloquear = nuevosIntentos >= MAX_INTENTOS_FALLIDOS;
      await prisma.usuario.update({
        where: { id: usuario.id },
        data: {
          intentosFallidos: nuevosIntentos,
          bloqueadoHasta: bloquear ? new Date(Date.now() + MINUTOS_BLOQUEO * 60 * 1000) : null,
        },
      });
      await registrarAuditoriaAcceso({
        usuarioId: usuario.id,
        rutIntentado: cleanRut,
        evento: bloquear ? 'BLOQUEO_TEMPORAL' : 'LOGIN_FALLIDO',
        detalle: bloquear ? `Bloqueada ${MINUTOS_BLOQUEO} min tras ${nuevosIntentos} intentos` : `Intento fallido ${nuevosIntentos}/${MAX_INTENTOS_FALLIDOS}`,
        req,
      });
      res.status(bloquear ? 423 : 401).json({
        error: bloquear
          ? `Cuenta bloqueada por ${MINUTOS_BLOQUEO} minutos tras ${MAX_INTENTOS_FALLIDOS} intentos fallidos.`
          : `Credenciales inválidas. Intentos restantes antes de bloqueo: ${MAX_INTENTOS_FALLIDOS - nuevosIntentos}.`,
      });
      return;
    }

    // Login exitoso: resetear contador de intentos y registrar último acceso
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: { intentosFallidos: 0, bloqueadoHasta: null, ultimoAcceso: new Date() },
    });
    await registrarAuditoriaAcceso({ usuarioId: usuario.id, rutIntentado: cleanRut, evento: 'LOGIN_OK', detalle: `Rol: ${usuario.rol}`, req });

    const establecimientoIds = usuario.establecimientos.map((e) => e.establecimientoId);
    const esTransversal = usuario.rol === 'ADMIN_CMDS' || usuario.accesoTodosEstablecimientos;
    const token = signToken({
      id: usuario.id,
      rut: usuario.rut,
      nombreIdentidad: usuario.nombreIdentidad,
      nombreSocial: usuario.nombreSocial,
      rol: usuario.rol,
      especialidad: usuario.especialidad,
      accesoTodosEstablecimientos: esTransversal,
      establecimientoIds,
    });

    res.json({
      token,
      user: {
        id: usuario.id,
        rut: usuario.rut,
        nombreIdentidad: usuario.nombreIdentidad,
        nombreSocial: usuario.nombreSocial,
        email: usuario.email,
        telefono: usuario.telefono,
        rol: usuario.rol,
        especialidad: usuario.especialidad,
        profesionTitulo: usuario.profesionTitulo,
        numeroRegistroMineduc: usuario.numeroRegistroMineduc,
        accesoTodosEstablecimientos: esTransversal,
        mustChangePassword: usuario.mustChangePassword,
        establecimientos: usuario.establecimientos.map((ue) => ({
          id: ue.establecimiento.id,
          codigo: ue.establecimiento.codigo,
          nombre: ue.establecimiento.nombre,
          esCoordinador: ue.esCoordinador,
        })),
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Error interno al autenticar.' });
  }
});

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.user!.id },
      include: {
        establecimientos: {
          include: { establecimiento: true },
        },
      },
    });
    if (!usuario) {
      res.status(404).json({ error: 'Usuario no encontrado.' });
      return;
    }
    res.json({
      id: usuario.id,
      rut: usuario.rut,
      nombreIdentidad: usuario.nombreIdentidad,
      nombreSocial: usuario.nombreSocial,
      email: usuario.email,
      telefono: usuario.telefono,
      rol: usuario.rol,
      especialidad: usuario.especialidad,
      profesionTitulo: usuario.profesionTitulo,
      numeroRegistroMineduc: usuario.numeroRegistroMineduc,
      accesoTodosEstablecimientos: usuario.rol === 'ADMIN_CMDS' || usuario.accesoTodosEstablecimientos,
      mustChangePassword: usuario.mustChangePassword,
      firmaImagenArchivo: usuario.firmaImagenArchivo,
      establecimientos: usuario.establecimientos.map((ue) => ({
        id: ue.establecimiento.id,
        codigo: ue.establecimiento.codigo,
        nombre: ue.establecimiento.nombre,
        esCoordinador: ue.esCoordinador,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener perfil.' });
  }
});

// Cambio de contraseña (con política fuerte + opción de registrar email/teléfono en primer ingreso)
router.post('/change-password', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { currentPassword, newPassword, email, telefono } = req.body as {
      currentPassword?: string;
      newPassword?: string;
      email?: string;
      telefono?: string;
    };

    const errPolitica = validarPoliticaContrasena(newPassword || '');
    if (errPolitica) {
      res.status(400).json({ error: errPolitica });
      return;
    }
    if (!currentPassword) {
      res.status(400).json({ error: 'Debe ingresar su contraseña actual.' });
      return;
    }

    const usuario = await prisma.usuario.findUnique({ where: { id: req.user!.id } });
    if (!usuario) {
      res.status(404).json({ error: 'Usuario no encontrado.' });
      return;
    }
    const ok = await bcrypt.compare(currentPassword, usuario.passwordHash);
    if (!ok) {
      res.status(400).json({ error: 'La contraseña actual no es correcta.' });
      return;
    }
    if (currentPassword === newPassword) {
      res.status(400).json({ error: 'La nueva contraseña debe ser diferente a la actual.' });
      return;
    }

    const hash = await bcrypt.hash(newPassword!, 10);
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        passwordHash: hash,
        mustChangePassword: false,
        email: email?.trim() ? email.trim().toLowerCase() : usuario.email,
        telefono: telefono?.trim() ? telefono.trim() : usuario.telefono,
      },
    });
    await registrarAuditoriaAcceso({
      usuarioId: usuario.id,
      rutIntentado: usuario.rut,
      evento: 'CAMBIO_CLAVE',
      detalle: usuario.mustChangePassword ? 'Cambio obligatorio en primer ingreso' : 'Cambio voluntario desde Mi Perfil',
      req,
    });
    res.json({ message: 'Contraseña actualizada correctamente.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cambiar contraseña.' });
  }
});

// Actualizar datos propios de contacto y registro profesional (Mi Perfil)
router.put('/mi-perfil', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { nombreSocial, email, telefono, numeroRegistroMineduc } = req.body as {
      nombreSocial?: string;
      email?: string;
      telefono?: string;
      numeroRegistroMineduc?: string;
    };
    const updated = await prisma.usuario.update({
      where: { id: req.user!.id },
      data: {
        nombreSocial: nombreSocial !== undefined ? nombreSocial.trim() || null : undefined,
        email: email !== undefined ? email.trim().toLowerCase() || null : undefined,
        telefono: telefono !== undefined ? telefono.trim() || null : undefined,
        numeroRegistroMineduc: numeroRegistroMineduc !== undefined ? numeroRegistroMineduc.trim() || null : undefined,
      },
      select: { id: true, nombreSocial: true, email: true, telefono: true, numeroRegistroMineduc: true },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar perfil.' });
  }
});

// Autoservicio: solicitar código OTP de recuperación por correo
router.post('/recuperar-solicitar', async (req, res) => {
  try {
    const { rut } = req.body as { rut?: string };
    if (!rut) {
      res.status(400).json({ error: 'Debe ingresar su RUT.' });
      return;
    }
    const cleanRut = normalizeRut(rut);
    const usuario = await prisma.usuario.findUnique({ where: { rut: cleanRut } });

    if (!usuario || !usuario.activo) {
      res.json({
        ok: true,
        tieneCorreo: false,
        message: 'Si el RUT está registrado y tiene correo asociado, recibirás un código. De lo contrario, solicita reseteo a tu Coordinador PIE.',
      });
      return;
    }

    if (!usuario.email) {
      await registrarAuditoriaAcceso({ usuarioId: usuario.id, rutIntentado: cleanRut, evento: 'RECUPERACION_OTP', detalle: 'Sin correo registrado — derivado a Coordinador PIE', req });
      res.json({
        ok: true,
        tieneCorreo: false,
        message: 'Tu cuenta aún no tiene un correo registrado para recuperación automática. Solicita el reseteo de clave a tu Coordinador PIE del establecimiento (tu clave volverá a los 4 primeros dígitos de tu RUT).',
      });
      return;
    }

    const otp = String(crypto.randomInt(100000, 999999));
    const otpHash = await bcrypt.hash(otp, 10);
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        resetOtpHash: otpHash,
        resetOtpExpira: new Date(Date.now() + 15 * 60 * 1000),
      },
    });

    const mailRes = await enviarCorreoSeguridad({
      to: usuario.email,
      subject: 'Código de recuperación — Plataforma PIE CMDS',
      html: `<p>Hola <strong>${usuario.nombreIdentidad}</strong>,</p>
             <p>Tu código de verificación para restablecer tu contraseña en la Plataforma PIE CMDS es:</p>
             <h2 style="letter-spacing:4px;color:#016098;">${otp}</h2>
             <p>Este código expira en <strong>15 minutos</strong>. Si no solicitaste este cambio, ignora este mensaje.</p>`,
    });

    await registrarAuditoriaAcceso({
      usuarioId: usuario.id,
      rutIntentado: cleanRut,
      evento: 'RECUPERACION_OTP',
      detalle: mailRes.enviado ? `OTP enviado a ${usuario.email}` : `OTP generado pero SMTP no activo (${mailRes.motivo})`,
      req,
    });

    const masked = usuario.email.replace(/(^.).+(@.+)/, '$1***$2');
    res.json({
      ok: true,
      tieneCorreo: true,
      smtpActivo: isSmtpConfigured(),
      message: mailRes.enviado
        ? `Enviamos un código de 6 dígitos a tu correo ${masked} (válido por 15 minutos).`
        : `Tienes correo registrado (${masked}), pero el envío automático SMTP aún no está configurado en el servidor. Solicita reseteo inmediato a tu Coordinador PIE.`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al procesar solicitud de recuperación.' });
  }
});

// Autoservicio: confirmar OTP y definir nueva contraseña
router.post('/recuperar-confirmar', async (req, res) => {
  try {
    const { rut, codigo, newPassword } = req.body as { rut?: string; codigo?: string; newPassword?: string };
    if (!rut || !codigo || !newPassword) {
      res.status(400).json({ error: 'Debe ingresar RUT, código de 6 dígitos y nueva contraseña.' });
      return;
    }
    const errPol = validarPoliticaContrasena(newPassword);
    if (errPol) {
      res.status(400).json({ error: errPol });
      return;
    }

    const cleanRut = normalizeRut(rut);
    const usuario = await prisma.usuario.findUnique({ where: { rut: cleanRut } });
    if (!usuario || !usuario.resetOtpHash || !usuario.resetOtpExpira || usuario.resetOtpExpira < new Date()) {
      res.status(400).json({ error: 'Código inválido o expirado. Solicita uno nuevo.' });
      return;
    }
    const valid = await bcrypt.compare(codigo.trim(), usuario.resetOtpHash);
    if (!valid) {
      res.status(400).json({ error: 'El código ingresado no es correcto.' });
      return;
    }

    const hash = await bcrypt.hash(newPassword, 10);
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        passwordHash: hash,
        mustChangePassword: false,
        intentosFallidos: 0,
        bloqueadoHasta: null,
        resetOtpHash: null,
        resetOtpExpira: null,
      },
    });
    await registrarAuditoriaAcceso({ usuarioId: usuario.id, rutIntentado: cleanRut, evento: 'CAMBIO_CLAVE', detalle: 'Restablecida vía OTP correo', req });
    res.json({ message: 'Contraseña restablecida exitosamente. Ya puedes iniciar sesión.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al confirmar recuperación.' });
  }
});

// Auditoría de accesos y seguridad (solo ADMIN_CMDS)
router.get('/auditoria-accesos', requireAuth, requireRoles('ADMIN_CMDS'), async (req: AuthRequest, res) => {
  try {
    const limit = Math.min(200, Number(req.query.limit) || 100);
    const evento = typeof req.query.evento === 'string' && req.query.evento ? req.query.evento : undefined;
    const items = await prisma.auditoriaAcceso.findMany({
      where: evento ? { evento } : undefined,
      include: { usuario: { select: { nombreIdentidad: true, rol: true } } },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
    const bloqueados = await prisma.usuario.count({ where: { bloqueadoHasta: { gt: new Date() } } });
    const pendientesCambio = await prisma.usuario.count({ where: { mustChangePassword: true, activo: true } });
    const conCorreo = await prisma.usuario.count({ where: { email: { not: null }, activo: true } });
    const totalActivos = await prisma.usuario.count({ where: { activo: true } });
    res.json({
      items,
      resumen: { totalActivos, bloqueados, pendientesCambio, conCorreo, smtpActivo: isSmtpConfigured() },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cargar auditoría de accesos.' });
  }
});

router.get('/catalogos', requireAuth, async (req: AuthRequest, res) => {
  try {
    const whereEst = req.user!.accesoTodosEstablecimientos
      ? { activo: true }
      : { activo: true, id: { in: req.user!.establecimientoIds } };

    const establecimientos = await prisma.establecimiento.findMany({
      where: whereEst,
      orderBy: { codigo: 'asc' },
    });

    res.json({
      establecimientos,
      diagnosticos: LISTADO_DIAGNOSTICOS_D170,
      escalaPautaDocente: ESCALA_PAUTA_DOCENTE,
      pautaPedagogica: PAUTA_PEDAGOGICA_INDICADORES,
      pautaSocial: PAUTA_SOCIAL_INDICADORES,
      checklistItems: CHECKLIST_EXPEDIENTE_ITEMS,
      instrumentosSugeridos: INSTRUMENTOS_SUGERIDOS,
      textosPredefinidos: TEXTOS_PREDEFINIDOS_PIE,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al cargar catálogos.' });
  }
});

export default router;
