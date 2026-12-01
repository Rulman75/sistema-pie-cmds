import XLSX from 'xlsx';
import bcrypt from 'bcryptjs';
import { EspecialidadPIE, RolUsuario } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { normalizeRut } from '../lib/auth';

function normHeader(h: string): string {
  return String(h || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, '_');
}

function normCode(s: string): string {
  return String(s || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

function extractEstabCode(s: string): string | null {
  const m = String(s || '')
    .toUpperCase()
    .match(/\b([A-Z])\s*-?\s*(\d{1,3})\b/);
  return m ? `${m[1]}-${m[2]}` : null;
}

export function mapFuncionACargoPie(
  funcionRaw: string,
  cargoRaw: string,
  rolExplicit?: string
): { rol: RolUsuario; especialidad: EspecialidadPIE; tituloLimpio: string } {
  const f = `${funcionRaw || ''} ${cargoRaw || ''}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();

  const tituloLimpio = (funcionRaw || cargoRaw || 'Profesional PIE CMDS').trim();

  let especialidad: EspecialidadPIE = 'EDUCADOR_DIFERENCIAL';
  let rol: RolUsuario = 'ESPECIALISTA';

  if (f.includes('COORD')) {
    especialidad = 'COORDINACION_PIE';
    rol = 'COORDINADOR_PIE';
  } else if (f.includes('PSICOP')) {
    especialidad = 'PSICOPEDAGOGO';
  } else if (f.includes('PSICOLOG')) {
    especialidad = 'PSICOLOGO';
  } else if (f.includes('FONOAUD')) {
    especialidad = 'FONOAUDIOLOGO';
  } else if (f.includes('TERAPEUTA') || f.includes('OCUPAC')) {
    especialidad = 'TERAPEUTA_OCUPACIONAL';
  } else if (f.includes('KINES')) {
    especialidad = 'KINESIOLOGO';
  } else if (f.includes('SOCIAL')) {
    especialidad = 'TRABAJADOR_SOCIAL';
  } else if (f.includes('DIFERENC') || f.includes('MONITOR') || f.includes('CO-EDUC') || f.includes('LSCH') || f.includes('INTERPRETE') || f.includes('CODOCENT') || f.includes('DOCENTE PIE')) {
    especialidad = 'EDUCADOR_DIFERENCIAL';
  } else if (f.includes('DOCENTE')) {
    especialidad = 'DOCENTE_AULA_REGULAR';
    rol = 'DOCENTE_AULA';
  } else if (f.includes('DIRECTOR') || f.includes('UTP')) {
    especialidad = 'GESTION_DIRECTIVA';
    rol = 'DIRECCION';
  }

  if (rolExplicit) {
    const rUp = rolExplicit.trim().toUpperCase();
    if (['ADMIN_CMDS', 'COORDINADOR_PIE', 'ESPECIALISTA', 'DOCENTE_AULA', 'DIRECCION'].includes(rUp)) {
      rol = rUp as RolUsuario;
    }
  }

  return { rol, especialidad, tituloLimpio };
}

export function generarPlantillaProfesionalesXlsx(): Buffer {
  const ejemplo = [
    {
      RUT: '15.890.123-4',
      NOMBRE_COMPLETO: 'María José Pérez González',
      EMAIL: 'mperez@cmds-educacion.cl',
      TELEFONO: '+56 9 8123 4567',
      FUNCION_ESPECIALIDAD: 'PSICOLOGA PIE',
      ROL: 'ESPECIALISTA',
      NUMERO_REGISTRO_MINEDUC: 'REG-MIN-12345',
      ESTABLECIMIENTOS: 'D-68, D-75',
    },
    {
      RUT: '16.234.567-K',
      NOMBRE_COMPLETO: 'Juan Pablo Soto Morales',
      EMAIL: 'jsoto@cmds-educacion.cl',
      TELEFONO: '+56 9 8765 4321',
      FUNCION_ESPECIALIDAD: 'COORDINADOR PIE',
      ROL: 'COORDINADOR_PIE',
      NUMERO_REGISTRO_MINEDUC: 'REG-MIN-67890',
      ESTABLECIMIENTOS: 'TRANSVERSAL',
    },
  ];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(ejemplo);
  XLSX.utils.book_append_sheet(wb, ws, 'Profesionales_PIE');
  return XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
}

export async function importarProfesionalesDesdeBuffer(buffer: Buffer) {
  const wb = XLSX.read(buffer, { type: 'buffer' });
  const ws = wb.Sheets[wb.SheetNames[0]];
  const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, { defval: '' });

  const estabs = await prisma.establecimiento.findMany({ select: { id: true, codigo: true, rbd: true, nombre: true } });
  const byCode = new Map<string, number>();
  for (const e of estabs) {
    byCode.set(normCode(e.codigo), e.id);
    if (e.rbd) byCode.set(normCode(e.rbd), e.id);
    const ec = extractEstabCode(e.codigo) || extractEstabCode(e.nombre);
    if (ec) byCode.set(normCode(ec), e.id);
  }

  const passwordHash = await bcrypt.hash('Cmds2026!', 10);

  let filasProcesadas = 0;
  let creados = 0;
  let actualizados = 0;
  let asignacionesCreadas = 0;
  let filasOmitidas = 0;
  const establecimientosCreados: string[] = [];

  // Agrupar por RUT (un profesional puede aparecer en varias filas si trabaja en varios establecimientos)
  interface AggUser {
    rut: string;
    nombre: string;
    email: string | null;
    telefono: string | null;
    rol: RolUsuario;
    especialidad: EspecialidadPIE;
    titulo: string;
    regMineduc: string | null;
    transversal: boolean;
    estabIds: Set<number>;
  }

  const usersMap = new Map<string, AggUser>();

  for (const raw of rawRows) {
    // Normalizar claves de columnas eliminando espacios extra de archivos RRHH CMDS
    const row: Record<string, string> = {};
    for (const [k, v] of Object.entries(raw)) {
      row[normHeader(k)] = String(v ?? '').trim();
    }

    // Soportar formato oficial RRHH (RUT_EMPLEADO + DV) y formato Plantilla (RUT)
    const rutRaw = row['RUT_EMPLEADO'] ? `${row['RUT_EMPLEADO']}${row['DV'] || ''}` : row['RUT'] || '';
    const rut = normalizeRut(rutRaw);
    if (!rut || rut.length < 6) {
      filasOmitidas++;
      continue;
    }

    const nombre =
      row['NOMBRE_COMPLETO'] ||
      [row['NOMBRE'], row['PATERNO'], row['MATERNO']].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
    if (!nombre) {
      filasOmitidas++;
      continue;
    }

    const funcion = row['FUNCION_UNIDAD_TRABAJO'] || row['FUNCION_ESPECIALIDAD'] || row['ESPECIALIDAD'] || '';
    const cargo = row['CARGO'] || row['DESCRIPCION'] || '';
    const rolExplicit = row['ROL'] || '';
    const { rol, especialidad, tituloLimpio } = mapFuncionACargoPie(funcion, cargo, rolExplicit);

    const email = row['EMAIL'] || row['EMAIL_CORPORATIVO'] || row['CORREO'] || null;
    const telefono = row['TELEFONO'] || null;
    const regMineduc = row['NUMERO_REGISTRO_MINEDUC'] || row['REGISTRO_MINEDUC'] || null;

    // Resolver establecimiento(s)
    const desUnidad = row['DES_UNIDAD_TRABAJO'] || row['ESTABLECIMIENTOS'] || row['ESTABLECIMIENTO'] || '';
    const tokens = desUnidad
      .split(/[,;/]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    let esTransversal = false;
    const matchedIds: number[] = [];

    for (const tok of tokens) {
      const up = tok.toUpperCase();
      if (up.includes('TRANSVERSAL') || up.includes('TODOS') || up.includes('CASA CENTRAL') || up.includes('CORPORACION')) {
        esTransversal = true;
        continue;
      }
      const ec = extractEstabCode(tok);
      let estId = ec ? byCode.get(normCode(ec)) : byCode.get(normCode(tok));

      // Si es un establecimiento válido con código oficial (ej. LICEO F-96) que no estaba creado aún, lo creamos
      if (!estId && ec) {
        const nuevoEst = await prisma.establecimiento.upsert({
          where: { codigo: ec },
          update: {},
          create: {
            codigo: ec,
            nombre: tok.toUpperCase(),
            tipo: tok.toUpperCase().includes('LICEO') ? 'LICEO' : 'ESCUELA',
          },
        });
        estId = nuevoEst.id;
        byCode.set(normCode(ec), estId);
        establecimientosCreados.push(ec);
      }

      if (estId) matchedIds.push(estId);
    }

    const prev = usersMap.get(rut);
    if (!prev) {
      usersMap.set(rut, {
        rut,
        nombre,
        email,
        telefono,
        rol,
        especialidad,
        titulo: tituloLimpio,
        regMineduc,
        transversal: esTransversal,
        estabIds: new Set(matchedIds),
      });
    } else {
      if (esTransversal) prev.transversal = true;
      for (const id of matchedIds) prev.estabIds.add(id);
      // Si en otra fila aparece como COORDINADOR_PIE, priorizar ese rol
      if (rol === 'COORDINADOR_PIE') {
        prev.rol = 'COORDINADOR_PIE';
        prev.especialidad = 'COORDINACION_PIE';
      }
    }
    filasProcesadas++;
  }

  // Persistir en PostgreSQL
  const existingUsers = await prisma.usuario.findMany({ select: { id: true, rut: true, rol: true } });
  const existingMap = new Map(existingUsers.map((u) => [u.rut, u]));

  const linkBatch: { usuarioId: number; establecimientoId: number; esCoordinador: boolean }[] = [];

  for (const u of usersMap.values()) {
    const existing = existingMap.get(u.rut);
    let userId: number;

    if (existing) {
      // No degradar a un ADMIN_CMDS si aparece en la planilla
      const nextRol = existing.rol === 'ADMIN_CMDS' ? 'ADMIN_CMDS' : u.rol;
      await prisma.usuario.update({
        where: { id: existing.id },
        data: {
          nombreIdentidad: u.nombre,
          email: u.email || undefined,
          telefono: u.telefono || undefined,
          rol: nextRol,
          especialidad: u.especialidad,
          profesionTitulo: u.titulo,
          numeroRegistroMineduc: u.regMineduc || undefined,
          ...(u.transversal ? { accesoTodosEstablecimientos: true } : {}),
        },
      });
      userId = existing.id;
      actualizados++;
    } else {
      const rutPwdHash = await bcrypt.hash(u.rut.slice(0, 4), 10);
      const created = await prisma.usuario.create({
        data: {
          rut: u.rut,
          nombreIdentidad: u.nombre,
          email: u.email,
          telefono: u.telefono,
          passwordHash: rutPwdHash,
          mustChangePassword: true,
          rol: u.rol,
          especialidad: u.especialidad,
          profesionTitulo: u.titulo,
          numeroRegistroMineduc: u.regMineduc,
          accesoTodosEstablecimientos: u.transversal,
        },
      });
      userId = created.id;
      creados++;
    }

    for (const estId of u.estabIds) {
      linkBatch.push({
        usuarioId: userId,
        establecimientoId: estId,
        esCoordinador: u.rol === 'COORDINADOR_PIE',
      });
    }
  }

  if (linkBatch.length > 0) {
    const r = await prisma.usuarioEstablecimiento.createMany({ data: linkBatch, skipDuplicates: true });
    asignacionesCreadas = r.count;
  }

  return {
    filasProcesadas,
    filasOmitidas,
    profesionalesUnicos: usersMap.size,
    creados,
    actualizados,
    asignacionesCreadas,
    establecimientosCreados,
  };
}
