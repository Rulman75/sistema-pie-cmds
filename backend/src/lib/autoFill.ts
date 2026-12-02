import { Prisma } from '@prisma/client';
import { formatRut } from './auth';
import { calcularEdadTexto } from './audit';

export type ExpedienteExportable = Prisma.ExpedienteAnualGetPayload<{
  include: {
    estudiante: true;
    establecimiento: true;
    equipoAsignado: { include: { usuario: true } };
    informePsicopedagogico: { include: { especialista: true; docenteAula: true } };
    informeFamilia: { include: { profesionalEntrega: true } };
    formularioReevaluacion: true;
  };
}>;

export function fmtDateCl(d?: Date | string | null): string {
  if (!d) return '—';
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('es-CL');
}

export interface AutoFillContext {
  exp: ExpedienteExportable;
  responsable: {
    nombre: string;
    rut: string;
    profesion: string;
    cargo: string;
    telefono: string;
    email: string;
    registro: string;
    firmaArchivo?: string | null;
  };
  equipo: {
    nombre: string;
    especialidad: string;
    contacto: string;
    registro: string;
  }[];
}

export function buildAutoFillContext(exp: ExpedienteExportable): AutoFillContext {
  const esp = exp.informePsicopedagogico?.especialista || exp.equipoAsignado?.[0]?.usuario || null;
  const responsable = {
    nombre: esp?.nombreIdentidad || '',
    rut: esp?.rut ? formatRut(esp.rut) : '',
    profesion: esp?.profesionTitulo || esp?.especialidad?.replace(/_/g, ' ') || '',
    cargo: exp.equipoAsignado?.[0]?.rolEnCaso?.replace(/_/g, ' ') || 'Profesional PIE',
    telefono: esp?.telefono || '',
    email: esp?.email || '',
    registro: esp?.numeroRegistroMineduc || '',
    firmaArchivo: esp?.firmaImagenArchivo || null,
  };

  const equipo = (exp.equipoAsignado || []).map((eq) => {
    const u = eq.usuario;
    const contactParts = [u.telefono, u.email].filter(Boolean).join(' / ');
    return {
      nombre: u.nombreIdentidad,
      especialidad: [u.profesionTitulo || u.especialidad?.replace(/_/g, ' '), eq.rolEnCaso?.replace(/_/g, ' ')].filter(Boolean).join(' — '),
      contacto: contactParts,
      registro: u.numeroRegistroMineduc || '',
    };
  });

  return { exp, responsable, equipo };
}

export function resolveAutoFillValue(autoFillKey: string | undefined, ctx: AutoFillContext): string {
  if (!autoFillKey) return '';
  const { exp, responsable, equipo } = ctx;
  const est = exp.estudiante;

  switch (autoFillKey) {
    case 'estudiante.nombre':
      return est.nombreIdentidad || '';
    case 'estudiante.fechaNacimiento':
      return est.fechaNacimiento ? fmtDateCl(est.fechaNacimiento) : '';
    case 'estudiante.edad':
      return est.fechaNacimiento ? calcularEdadTexto(est.fechaNacimiento) : '';
    case 'estudiante.rut':
      return est.rutOipe ? formatRut(est.rutOipe) : '';
    case 'estudiante.cursoActual':
      return exp.cursoNivel || '';
    case 'establecimiento.nombre':
      return exp.establecimiento.nombre || '';
    case 'establecimiento.director':
      return exp.establecimiento.director || '';
    case 'establecimiento.rbd':
      return exp.establecimiento.rbd || exp.establecimiento.codigo || '';
    case 'expediente.anioEscolar':
      return String(exp.anioEscolar || '');
    case 'expediente.anioCorto':
      return String(exp.anioEscolar || '').slice(-2);
    case 'expediente.fechaEmisionDiagnostico':
      return exp.fechaEmisionDiagnostico ? fmtDateCl(exp.fechaEmisionDiagnostico) : '';
    case 'profesional.nombre':
      return responsable.nombre;
    case 'profesional.rut':
      return responsable.rut;
    case 'profesional.profesion':
      return responsable.profesion;
    case 'profesional.cargo':
      return responsable.cargo;
    case 'profesional.telefono':
      return responsable.telefono;
    case 'profesional.email':
      return responsable.email;
    case 'profesional.firma':
      return responsable.nombre ? `Firmado por: ${responsable.nombre}${responsable.registro ? ` (Reg. ${responsable.registro})` : ''}` : '';
    case 'fechaHoy':
      return new Date().toLocaleDateString('es-CL');
    default: {
      const m = autoFillKey.match(/^equipo\.row(\d+)\.(nombre|especialidad|contacto|registro)$/);
      if (m) {
        const idx = Number(m[1]);
        const field = m[2] as 'nombre' | 'especialidad' | 'contacto' | 'registro';
        return equipo[idx]?.[field] || '';
      }
      return '';
    }
  }
}
