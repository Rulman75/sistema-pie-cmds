import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { RolUsuario, EspecialidadPIE } from '@prisma/client';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'cmds_pie_colaborativo_jwt_secret_2026_antofagasta';

export interface AuthUserPayload {
  id: number;
  rut: string;
  nombreIdentidad: string;
  nombreSocial: string | null;
  rol: RolUsuario;
  especialidad: EspecialidadPIE;
  accesoTodosEstablecimientos: boolean;
  establecimientoIds: number[];
}

export interface AuthRequest extends Request {
  user?: AuthUserPayload;
}

export function normalizeRut(raw: string): string {
  return raw.replace(/[^0-9kK]/g, '').toUpperCase();
}

export function formatRut(raw: string): string {
  const clean = normalizeRut(raw);
  if (clean.length < 2) return clean;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);
  const withDots = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${withDots}-${dv}`;
}

export function validarRutChileno(raw: string): boolean {
  const clean = normalizeRut(raw);
  if (clean.length < 7 || clean.length > 9) return false;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1);
  if (!/^\d+$/.test(body)) return false;
  let sum = 0;
  let mult = 2;
  for (let i = body.length - 1; i >= 0; i--) {
    sum += Number(body[i]) * mult;
    mult = mult === 7 ? 2 : mult + 1;
  }
  const rest = 11 - (sum % 11);
  const expected = rest === 11 ? '0' : rest === 10 ? 'K' : String(rest);
  return dv === expected;
}

export function signToken(payload: AuthUserPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });
}

export function validarPoliticaContrasena(pwd: string): string | null {
  if (!pwd || pwd.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
  if (!/[A-Z]/.test(pwd)) return 'La contraseña debe incluir al menos una letra mayúscula.';
  if (!/[a-z]/.test(pwd)) return 'La contraseña debe incluir al menos una letra minúscula.';
  if (!/[0-9]/.test(pwd)) return 'La contraseña debe incluir al menos un número.';
  return null;
}

export function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) return fwd.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export async function registrarAuditoriaAcceso(params: {
  usuarioId?: number | null;
  rutIntentado: string;
  evento: string;
  detalle?: string;
  req: Request;
}) {
  try {
    await prisma.auditoriaAcceso.create({
      data: {
        usuarioId: params.usuarioId ?? null,
        rutIntentado: params.rutIntentado,
        evento: params.evento,
        detalle: params.detalle || null,
        ip: getClientIp(params.req),
        userAgent: String(params.req.headers['user-agent'] || '').slice(0, 240),
      },
    });
  } catch (e) {
    console.error('Error registrando auditoria acceso:', e);
  }
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;

    if (!token) {
      res.status(401).json({ error: 'No autenticado. Token requerido.' });
      return;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as { id: number };
    const usuario = await prisma.usuario.findUnique({
      where: { id: decoded.id },
      include: { establecimientos: { select: { establecimientoId: true } } },
    });

    if (!usuario || !usuario.activo) {
      res.status(401).json({ error: 'Usuario inválido o inactivo.' });
      return;
    }

    req.user = {
      id: usuario.id,
      rut: usuario.rut,
      nombreIdentidad: usuario.nombreIdentidad,
      nombreSocial: usuario.nombreSocial,
      rol: usuario.rol,
      especialidad: usuario.especialidad,
      accesoTodosEstablecimientos: usuario.rol === 'ADMIN_CMDS' || usuario.accesoTodosEstablecimientos,
      establecimientoIds: usuario.establecimientos.map((e) => e.establecimientoId),
    };
    next();
  } catch {
    res.status(401).json({ error: 'Sesión expirada o token inválido.' });
  }
}

export function requireRoles(...roles: RolUsuario[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'No autenticado.' });
      return;
    }
    if (!roles.includes(req.user.rol)) {
      res.status(403).json({ error: 'No tienes permisos para realizar esta acción.' });
      return;
    }
    next();
  };
}

export function canAccessEstablecimiento(user: AuthUserPayload, establecimientoId: number): boolean {
  if (user.rol === 'ADMIN_CMDS' || user.accesoTodosEstablecimientos) return true;
  return user.establecimientoIds.includes(establecimientoId);
}
