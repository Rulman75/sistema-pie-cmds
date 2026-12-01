import 'dotenv/config';
import { Client } from 'pg';
import bcrypt from 'bcryptjs';
import { EspecialidadPIE, PrismaClient, RolUsuario } from '@prisma/client';
import { normalizeRut } from '../src/lib/auth';

const prisma = new PrismaClient();
const PADEDUCA_URL = process.env.PADEDUCA_DATABASE_URL || '';

function inferRolYEspecialidad(titulo?: string | null): { rol: RolUsuario; especialidad: EspecialidadPIE } {
  const up = (titulo || '').toUpperCase();
  if (up.includes('DIFERENC') || up.includes('ESPECIAL')) return { rol: 'ESPECIALISTA', especialidad: 'EDUCADOR_DIFERENCIAL' };
  if (up.includes('PSICOPED')) return { rol: 'ESPECIALISTA', especialidad: 'PSICOPEDAGOGO' };
  if (up.includes('PSICO')) return { rol: 'ESPECIALISTA', especialidad: 'PSICOLOGO' };
  if (up.includes('FONO')) return { rol: 'ESPECIALISTA', especialidad: 'FONOAUDIOLOGO' };
  if (up.includes('TERAP') || up.includes('OCUP')) return { rol: 'ESPECIALISTA', especialidad: 'TERAPEUTA_OCUPACIONAL' };
  if (up.includes('KINES')) return { rol: 'ESPECIALISTA', especialidad: 'KINESIOLOGO' };
  if (up.includes('TRABAJ') && up.includes('SOCIAL')) return { rol: 'ESPECIALISTA', especialidad: 'TRABAJADOR_SOCIAL' };
  return { rol: 'DOCENTE_AULA', especialidad: 'DOCENTE_AULA_REGULAR' };
}

async function main() {
  console.log('Importando todos los docentes y profesionales desde bd_cmds_educa hacia bd_pie_cmds...');
  const client = new Client({ connectionString: PADEDUCA_URL });
  await client.connect();

  try {
    const estabs = await prisma.establecimiento.findMany({ select: { id: true, rbd: true } });
    const rbdMap = new Map<string, number>();
    for (const e of estabs) {
      if (e.rbd) rbdMap.set(e.rbd.trim(), e.id);
    }

    const res = await client.query(`
      SELECT DISTINCT ON (p.pers_rut, e.esed_cod)
             e.esed_cod,
             CAST(p.pers_rut AS TEXT) AS pers_rut, COALESCE(p.pers_dv, '') AS pers_dv,
             TRIM(p.pers_nombres || ' ' || p.pers_ape_pat || ' ' || COALESCE(p.pers_ape_mat, '')) AS nombre,
             fp.prof_email AS email,
             fp.prof_celular AS celular,
             fa.fapr_nom_forma_acad AS titulo
      FROM adm_educa.edc_ficha_profesores fp
      JOIN adm_educa.edc_personas p ON fp.pers_sec = p.pers_sec
      JOIN adm_educa.edc_estab_educa e ON fp.esed_sec = e.esed_sec
      LEFT JOIN LATERAL (
        SELECT fa1.fapr_nom_forma_acad
        FROM adm_educa.edc_forma_academica_prof fa1
        WHERE fa1.prof_sec = fp.prof_sec AND fa1.fapr_nom_forma_acad IS NOT NULL
        LIMIT 1
      ) fa ON TRUE
      WHERE e.esed_sec > 1 AND p.pers_rut IS NOT NULL
      ORDER BY p.pers_rut, e.esed_cod, fp.prof_sec DESC
    `);

    const passwordHash = await bcrypt.hash('Cmds2026!', 10);

    // 1. Insertar usuarios únicos en bloque
    const uniqueUsers = new Map<
      string,
      {
        rut: string;
        nombreIdentidad: string;
        email: string | null;
        telefono: string | null;
        passwordHash: string;
        mustChangePassword: boolean;
        rol: RolUsuario;
        especialidad: EspecialidadPIE;
        profesionTitulo: string;
      }
    >();

    const pairs: { rut: string; estId: number }[] = [];

    for (const row of res.rows) {
      const rut = normalizeRut(`${row.pers_rut}${row.pers_dv}`);
      const estId = rbdMap.get(String(row.esed_cod).trim());
      if (!rut || !row.nombre || !estId) continue;

      if (!uniqueUsers.has(rut)) {
        const { rol, especialidad } = inferRolYEspecialidad(row.titulo);
        uniqueUsers.set(rut, {
          rut,
          nombreIdentidad: String(row.nombre).trim(),
          email: row.email ? String(row.email).trim() : null,
          telefono: row.celular ? String(row.celular).trim() : null,
          passwordHash,
          mustChangePassword: true,
          rol,
          especialidad,
          profesionTitulo: row.titulo ? String(row.titulo).trim() : 'Docente / Profesional CMDS',
        });
      }
      pairs.push({ rut, estId });
    }

    const userBatch = Array.from(uniqueUsers.values());
    const insUsers = await prisma.usuario.createMany({ data: userBatch, skipDuplicates: true });

    // 2. Resolver IDs y asignar a sus establecimientos (muchos-a-muchos)
    const allUsers = await prisma.usuario.findMany({ select: { id: true, rut: true } });
    const rutToId = new Map(allUsers.map((u) => [u.rut, u.id]));

    const linkBatch: { usuarioId: number; establecimientoId: number; esCoordinador: boolean }[] = [];
    for (const pair of pairs) {
      const usuarioId = rutToId.get(pair.rut);
      if (usuarioId) {
        linkBatch.push({ usuarioId, establecimientoId: pair.estId, esCoordinador: false });
      }
    }

    const insLinks = await prisma.usuarioEstablecimiento.createMany({ data: linkBatch, skipDuplicates: true });

    const totalUsers = await prisma.usuario.count();
    const byEsp = await prisma.usuario.groupBy({ by: ['especialidad'], _count: true });
    console.log(`✓ Usuarios nuevos insertados: ${insUsers.count} | Asignaciones a establecimientos nuevas: ${insLinks.count}`);
    console.log(`=== TOTAL PROFESIONALES/DOCENTES EN bd_pie_cmds: ${totalUsers} ===`);
    console.table(byEsp.map((b) => ({ especialidad: b.especialidad, cantidad: b._count })));
  } finally {
    await client.end();
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
