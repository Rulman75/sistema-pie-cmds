import path from 'path';
import fs from 'fs';
import { Router } from 'express';
import multer from 'multer';
import bcrypt from 'bcryptjs';
import { EspecialidadPIE, RolUsuario } from '@prisma/client';
import { prisma } from '../lib/prisma';
import {
  AuthRequest,
  normalizeRut,
  registrarAuditoriaAcceso,
  requireAuth,
  requireRoles,
  validarRutChileno,
} from '../lib/auth';
import { enviarCorreoSeguridad } from '../lib/mailer';
import { generarPlantillaProfesionalesXlsx, importarProfesionalesDesdeBuffer } from '../services/importProfesionales.service';

const router = Router();
router.use(requireAuth);

const uploadMemory = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

// Descargar plantilla Excel para carga masiva de profesionales PIE
router.get('/plantilla-excel', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), (_req, res) => {
  const buf = generarPlantillaProfesionalesXlsx();
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="Plantilla_Profesionales_PIE_CMDS.xlsx"');
  res.send(buf);
});

// Importar Excel de profesionales PIE (soporta Plantilla estándar y archivo oficial RRHH CMDS PROFESIONALES_PIE.xlsx)
router.post('/importar-excel', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), uploadMemory.single('archivo'), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Debe seleccionar un archivo Excel (.xlsx / .xls).' });
      return;
    }
    const stats = await importarProfesionalesDesdeBuffer(req.file.buffer);
    res.json({ ok: true, stats });
  } catch (err) {
    console.error('Error importando Excel profesionales:', err);
    res.status(500).json({ error: 'Error al procesar el archivo Excel de profesionales.' });
  }
});

const firmasDir = path.join(__dirname, '..', '..', 'uploads', 'firmas');
if (!fs.existsSync(firmasDir)) fs.mkdirSync(firmasDir, { recursive: true });
const uploadFirma = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, firmasDir),
    filename: (req, file, cb) => cb(null, `firma_u${(req as AuthRequest).user?.id || 0}_${Date.now()}${path.extname(file.originalname) || '.png'}`),
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
});

router.post('/mi-firma', uploadFirma.single('firma'), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Debe subir una imagen PNG/JPG de su firma.' });
      return;
    }
    await prisma.usuario.update({
      where: { id: req.user!.id },
      data: { firmaImagenArchivo: req.file.filename },
    });
    res.json({ ok: true, archivo: req.file.filename });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al guardar firma digitalizada.' });
  }
});

// Listar profesionales (filtrados por establecimiento si se solicita o por permisos del usuario)
router.get('/', async (req: AuthRequest, res) => {
  try {
    const establecimientoId = req.query.establecimientoId ? Number(req.query.establecimientoId) : undefined;
    const where: Record<string, unknown> = {};

    if (establecimientoId) {
      where.OR = [
        { accesoTodosEstablecimientos: true },
        { establecimientos: { some: { establecimientoId } } },
      ];
    } else if (!req.user!.accesoTodosEstablecimientos) {
      where.establecimientos = { some: { establecimientoId: { in: req.user!.establecimientoIds } } };
    }

    const usuarios = await prisma.usuario.findMany({
      where,
      orderBy: { nombreIdentidad: 'asc' },
      select: {
        id: true,
        rut: true,
        nombreIdentidad: true,
        nombreSocial: true,
        email: true,
        telefono: true,
        rol: true,
        especialidad: true,
        profesionTitulo: true,
        numeroRegistroMineduc: true,
        accesoTodosEstablecimientos: true,
        activo: true,
        mustChangePassword: true,
        ultimoAcceso: true,
        bloqueadoHasta: true,
        establecimientos: {
          include: { establecimiento: { select: { id: true, codigo: true, nombre: true } } },
        },
      },
    });

    res.json(usuarios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al listar usuarios.' });
  }
});

// Crear profesional con asignación muchos-a-muchos de establecimientos
router.post('/', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), async (req: AuthRequest, res) => {
  try {
    const {
      rut,
      nombreIdentidad,
      nombreSocial,
      email,
      telefono,
      password,
      rol,
      especialidad,
      profesionTitulo,
      numeroRegistroMineduc,
      accesoTodosEstablecimientos,
      establecimientoIds,
    } = req.body as {
      rut: string;
      nombreIdentidad: string;
      nombreSocial?: string;
      email?: string;
      telefono?: string;
      password?: string;
      rol: RolUsuario;
      especialidad: EspecialidadPIE;
      profesionTitulo?: string;
      numeroRegistroMineduc?: string;
      accesoTodosEstablecimientos?: boolean;
      establecimientoIds?: number[];
    };

    const esAdmin = req.user!.rol === 'ADMIN_CMDS';
    const esTransversal = esAdmin && (Boolean(accesoTodosEstablecimientos) || rol === 'ADMIN_CMDS');
    const estIds = (Array.isArray(establecimientoIds) ? establecimientoIds : []).map(Number);

    if (!esAdmin) {
      // Coordinador PIE solo puede asignar establecimientos que le pertenecen
      const invalidEst = estIds.some((eid) => !req.user!.establecimientoIds.includes(eid));
      if (invalidEst || estIds.length === 0) {
        res.status(403).json({ error: 'Solo puedes asignar establecimientos donde eres Coordinador PIE.' });
        return;
      }
    }

    if (!rut || !nombreIdentidad || (!esTransversal && estIds.length === 0)) {
      res.status(400).json({ error: 'RUT, nombre y al menos un establecimiento (o acceso transversal) son obligatorios.' });
      return;
    }

    const cleanRut = normalizeRut(rut);
    if (!validarRutChileno(cleanRut)) {
      res.status(400).json({ error: 'El RUT ingresado no tiene un dígito verificador chileno válido.' });
      return;
    }
    // Clave inicial estándar CMDS: 4 primeros dígitos del RUT + cambio obligatorio al primer ingreso
    const defaultPwd = password && password.length >= 8 ? password : cleanRut.slice(0, 4);
    const passwordHash = await bcrypt.hash(defaultPwd, 10);

    const created = await prisma.usuario.create({
      data: {
        rut: cleanRut,
        nombreIdentidad: nombreIdentidad.trim(),
        nombreSocial: nombreSocial?.trim() || null,
        email: email?.trim() ? email.trim().toLowerCase() : null,
        telefono: telefono?.trim() || null,
        passwordHash,
        mustChangePassword: true,
        rol: esAdmin ? rol : rol === 'ADMIN_CMDS' ? 'ESPECIALISTA' : rol,
        especialidad,
        profesionTitulo: profesionTitulo?.trim() || null,
        numeroRegistroMineduc: numeroRegistroMineduc?.trim() || null,
        accesoTodosEstablecimientos: esTransversal,
        establecimientos: esTransversal
          ? undefined
          : {
              create: estIds.map((id) => ({
                establecimientoId: Number(id),
                esCoordinador: rol === 'COORDINADOR_PIE',
              })),
            },
      },
      include: {
        establecimientos: {
          include: { establecimiento: { select: { id: true, codigo: true, nombre: true } } },
        },
      },
    });

    res.status(201).json({ ...created, claveInicialInfo: `Primeros 4 dígitos del RUT (${cleanRut.slice(0, 4)})` });
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === 'P2002') {
      res.status(409).json({ error: 'Ya existe un profesional registrado con ese RUT.' });
      return;
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear profesional.' });
  }
});

// Actualizar profesional y sus sedes asignadas (itinerancia)
router.put('/:id', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const {
      nombreIdentidad,
      nombreSocial,
      email,
      telefono,
      rol,
      especialidad,
      profesionTitulo,
      numeroRegistroMineduc,
      accesoTodosEstablecimientos,
      activo,
      establecimientoIds,
      resetPassword,
    } = req.body;

    const existing = await prisma.usuario.findUnique({
      where: { id },
      include: { establecimientos: true },
    });
    if (!existing) {
      res.status(404).json({ error: 'Usuario no encontrado.' });
      return;
    }

    const esAdmin = req.user!.rol === 'ADMIN_CMDS';
    if (!esAdmin) {
      // Coordinador PIE NO puede modificar ADMIN_CMDS, ni transversales, ni personal fuera de su establecimiento
      const comparteEstab = existing.establecimientos.some((e) => req.user!.establecimientoIds.includes(e.establecimientoId));
      if (existing.rol === 'ADMIN_CMDS' || existing.accesoTodosEstablecimientos || !comparteEstab) {
        res.status(403).json({ error: 'Solo puedes administrar profesionales de tu propio establecimiento.' });
        return;
      }
    }

    const updateData: Record<string, unknown> = {
      nombreIdentidad: nombreIdentidad ?? existing.nombreIdentidad,
      nombreSocial: nombreSocial !== undefined ? nombreSocial || null : existing.nombreSocial,
      email: email !== undefined ? (email ? String(email).trim().toLowerCase() : null) : existing.email,
      telefono: telefono !== undefined ? telefono || null : existing.telefono,
      especialidad: especialidad ?? existing.especialidad,
      profesionTitulo: profesionTitulo !== undefined ? profesionTitulo || null : existing.profesionTitulo,
      numeroRegistroMineduc:
        numeroRegistroMineduc !== undefined ? numeroRegistroMineduc || null : existing.numeroRegistroMineduc,
      accesoTodosEstablecimientos:
        esAdmin && typeof accesoTodosEstablecimientos === 'boolean'
          ? accesoTodosEstablecimientos
          : existing.accesoTodosEstablecimientos,
      activo: typeof activo === 'boolean' ? activo : existing.activo,
    };

    if (rol && esAdmin) {
      updateData.rol = rol;
    }

    if (resetPassword) {
      const claveTemporal = existing.rut.slice(0, 4);
      updateData.passwordHash = await bcrypt.hash(claveTemporal, 10);
      updateData.mustChangePassword = true;
      updateData.intentosFallidos = 0;
      updateData.bloqueadoHasta = null;
    }

    if (!esAdmin && Array.isArray(establecimientoIds)) {
      const idsNum = establecimientoIds.map(Number);
      const foreign = idsNum.some((eid) => !req.user!.establecimientoIds.includes(eid));
      if (foreign || idsNum.length === 0) {
        res.status(403).json({ error: 'Solo puedes asignar establecimientos donde eres Coordinador PIE.' });
        return;
      }
    }

    await prisma.$transaction(async (tx) => {
      await tx.usuario.update({ where: { id }, data: updateData });
      if (esAdmin && accesoTodosEstablecimientos === true) {
        await tx.usuarioEstablecimiento.deleteMany({ where: { usuarioId: id } });
      } else if (Array.isArray(establecimientoIds)) {
        await tx.usuarioEstablecimiento.deleteMany({ where: { usuarioId: id } });
        await tx.usuarioEstablecimiento.createMany({
          data: establecimientoIds.map((estId: number) => ({
            usuarioId: id,
            establecimientoId: Number(estId),
            esCoordinador: (rol || existing.rol) === 'COORDINADOR_PIE',
          })),
        });
      }
    });

    const updated = await prisma.usuario.findUnique({
      where: { id },
      select: {
        id: true,
        rut: true,
        nombreIdentidad: true,
        nombreSocial: true,
        email: true,
        telefono: true,
        rol: true,
        especialidad: true,
        profesionTitulo: true,
        numeroRegistroMineduc: true,
        accesoTodosEstablecimientos: true,
        activo: true,
        mustChangePassword: true,
        ultimoAcceso: true,
        bloqueadoHasta: true,
        establecimientos: {
          include: { establecimiento: { select: { id: true, codigo: true, nombre: true } } },
        },
      },
    });

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar profesional.' });
  }
});

// Reseteo asistido de contraseña a los 4 primeros dígitos del RUT + desbloqueo inmediato
router.post('/:id/reset-password', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const target = await prisma.usuario.findUnique({ where: { id }, include: { establecimientos: true } });
    if (!target) {
      res.status(404).json({ error: 'Usuario no encontrado.' });
      return;
    }
    const esAdmin = req.user!.rol === 'ADMIN_CMDS';
    if (!esAdmin) {
      const comparteEstab = target.establecimientos.some((e) => req.user!.establecimientoIds.includes(e.establecimientoId));
      if (target.rol === 'ADMIN_CMDS' || target.accesoTodosEstablecimientos || !comparteEstab) {
        res.status(403).json({ error: 'Solo puedes resetear contraseñas de profesionales de tu propio establecimiento.' });
        return;
      }
    }

    const claveInicial = target.rut.slice(0, 4);
    const hash = await bcrypt.hash(claveInicial, 10);
    await prisma.usuario.update({
      where: { id },
      data: {
        passwordHash: hash,
        mustChangePassword: true,
        intentosFallidos: 0,
        bloqueadoHasta: null,
        resetOtpHash: null,
        resetOtpExpira: null,
      },
    });

    let correoEnviado = false;
    if (target.email) {
      const mail = await enviarCorreoSeguridad({
        to: target.email,
        subject: 'Contraseña restablecida — Plataforma PIE CMDS',
        html: `<p>Hola <strong>${target.nombreIdentidad}</strong>,</p>
               <p>Tu contraseña en la Plataforma PIE CMDS fue restablecida por ${req.user!.nombreIdentidad}.</p>
               <p>Tu clave temporal son los <strong>4 primeros dígitos de tu RUT</strong>. Al ingresar deberás definir una contraseña personal definitiva.</p>`,
      });
      correoEnviado = mail.enviado;
    }

    await registrarAuditoriaAcceso({
      usuarioId: target.id,
      rutIntentado: target.rut,
      evento: 'RESET_ADMIN',
      detalle: `Reseteada por ${req.user!.nombreIdentidad} (${req.user!.rut})${correoEnviado ? ' — aviso enviado por correo' : ''}`,
      req,
    });

    res.json({
      ok: true,
      claveTemporal: claveInicial,
      correoEnviado,
      message: `Clave restablecida a los 4 primeros dígitos del RUT (${claveInicial}). Al ingresar deberá cambiarla obligatoriamente.`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al resetear contraseña.' });
  }
});

// Activar o Desactivar cuenta (baja lógica inmediata)
router.patch('/:id/estado', requireRoles('ADMIN_CMDS', 'COORDINADOR_PIE'), async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const { activo } = req.body as { activo: boolean };
    if (id === req.user!.id) {
      res.status(400).json({ error: 'No puedes desactivar tu propia cuenta.' });
      return;
    }
    const target = await prisma.usuario.findUnique({ where: { id }, include: { establecimientos: true } });
    if (!target) {
      res.status(404).json({ error: 'Usuario no encontrado.' });
      return;
    }
    const esAdmin = req.user!.rol === 'ADMIN_CMDS';
    if (!esAdmin) {
      const comparteEstab = target.establecimientos.some((e) => req.user!.establecimientoIds.includes(e.establecimientoId));
      if (target.rol === 'ADMIN_CMDS' || target.accesoTodosEstablecimientos || !comparteEstab) {
        res.status(403).json({ error: 'Solo puedes activar o desactivar profesionales de tu propio establecimiento.' });
        return;
      }
    }

    await prisma.usuario.update({ where: { id }, data: { activo: Boolean(activo) } });
    await registrarAuditoriaAcceso({
      usuarioId: target.id,
      rutIntentado: target.rut,
      evento: activo ? 'ACTIVAR_USUARIO' : 'DESACTIVAR_USUARIO',
      detalle: `Acción realizada por ${req.user!.nombreIdentidad} (${req.user!.rut})`,
      req,
    });
    res.json({ ok: true, activo: Boolean(activo) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar estado de cuenta.' });
  }
});

export default router;
