import crypto from 'crypto';
import { prisma } from './prisma';

export function generarCodigoVerificacion(prefijo: string): string {
  const rand = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${prefijo}-2026-${rand}`;
}

export function calcularEdadTexto(fechaNacimiento: Date, referencia: Date = new Date()): string {
  let years = referencia.getFullYear() - fechaNacimiento.getFullYear();
  let months = referencia.getMonth() - fechaNacimiento.getMonth();
  if (referencia.getDate() < fechaNacimiento.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return `${years} años, ${months} meses`;
}

export async function registrarAuditoria(params: {
  expedienteId?: number;
  entidad: string;
  entidadId: number;
  seccion?: string;
  usuarioId: number;
  accion: string;
  resumenCambio: string;
}) {
  await prisma.auditoriaCambio.create({
    data: {
      expedienteId: params.expedienteId,
      entidad: params.entidad,
      entidadId: params.entidadId,
      seccion: params.seccion,
      usuarioId: params.usuarioId,
      accion: params.accion,
      resumenCambio: params.resumenCambio,
    },
  });
}
