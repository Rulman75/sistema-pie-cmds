import 'dotenv/config';
import { Client } from 'pg';
import { PrismaClient } from '@prisma/client';
import { normalizeRut } from '../src/lib/auth';

const prisma = new PrismaClient();
const PADEDUCA_URL = process.env.PADEDUCA_DATABASE_URL || '';

async function main() {
  console.log('Iniciando carga masiva de matrícula general vigente desde bd_cmds_educa hacia bd_pie_cmds...');
  const client = new Client({ connectionString: PADEDUCA_URL });
  await client.connect();

  try {
    const estabs = await prisma.establecimiento.findMany({ select: { id: true, rbd: true, codigo: true } });
    const rbdMap = new Map<string, number>();
    for (const e of estabs) {
      if (e.rbd) rbdMap.set(e.rbd.trim(), e.id);
    }

    const res = await client.query(`
      SELECT DISTINCT ON (p.pers_rut)
             e.esed_cod,
             CAST(p.pers_rut AS TEXT) AS pers_rut, COALESCE(p.pers_dv, '') AS pers_dv,
             TRIM(p.pers_nombres || ' ' || p.pers_ape_pat || ' ' || COALESCE(p.pers_ape_mat, '')) AS nombre,
             p.pers_fec_nac AS fec_nac,
             COALESCE(
               NULLIF(TRIM(COALESCE(gt.grte_descrip, c.grte_cod, '') || ' ' || COALESCE(c.grcu_letra_curso, '')), ''),
               'Por asignar curso'
             ) AS curso,
             ap.apod_nombre, ap.apod_rut, ap.apod_fono, ap.apod_email, ap.apod_rel
      FROM adm_educa.edc_ficha_alumno f
      JOIN adm_educa.edc_personas p ON f.pers_sec = p.pers_sec
      JOIN adm_educa.edc_estab_educa e ON f.esed_sec = e.esed_sec
      LEFT JOIN LATERAL (
        SELECT ac1.alcu_sec, ac1.grcu_sec
        FROM adm_educa.edc_alumnos_cursos ac1
        JOIN adm_educa.edc_grados_cursos c1 ON ac1.grcu_sec = c1.grcu_sec
        WHERE ac1.fial_sec = f.fial_sec
        ORDER BY c1.peri_sec DESC NULLS LAST, ac1.alcu_sec DESC
        LIMIT 1
      ) ac ON TRUE
      LEFT JOIN adm_educa.edc_grados_cursos c ON ac.grcu_sec = c.grcu_sec
      LEFT JOIN adm_educa.edc_grados_tien gt ON c.tien_cod = gt.tien_cod AND c.grte_cod = gt.grte_cod
      LEFT JOIN LATERAL (
        SELECT TRIM(pa.pers_nombres || ' ' || pa.pers_ape_pat || ' ' || COALESCE(pa.pers_ape_mat, '')) AS apod_nombre,
               (CAST(pa.pers_rut AS TEXT) || '-' || COALESCE(pa.pers_dv, '')) AS apod_rut,
               ca.coal_celular AS apod_fono, ca.coal_email AS apod_email, ca.coal_parentesco AS apod_rel
        FROM adm_educa.edc_contacto_alumnos ca
        JOIN adm_educa.edc_personas pa ON ca.pers_sec = pa.pers_sec
        WHERE ca.fiel_sec = f.fial_sec
        ORDER BY ca.coal_es_apode DESC NULLS LAST, ca.coal_sec ASC
        LIMIT 1
      ) ap ON TRUE
      WHERE f.fial_estado IN ('VIGENTE', 'MATRICULADO')
        AND e.esed_sec > 1
        AND p.pers_rut IS NOT NULL
      ORDER BY p.pers_rut, f.fial_sec DESC
    `);

    console.log(`Consultados ${res.rowCount} estudiantes vigentes únicos desde bd_cmds_educa.`);

    const batch: {
      rutOipe: string;
      nombreIdentidad: string;
      fechaNacimiento: Date;
      establecimientoId: number;
      cursoActual: string;
      apoderadoJson: object;
    }[] = [];

    const seenRuts = new Set<string>();
    for (const row of res.rows) {
      const rut = normalizeRut(`${row.pers_rut}${row.pers_dv}`);
      const estId = rbdMap.get(String(row.esed_cod).trim());
      if (!rut || !row.nombre || !estId || seenRuts.has(rut)) continue;
      seenRuts.add(rut);

      const d = row.fec_nac ? new Date(row.fec_nac) : new Date('2015-01-01');
      batch.push({
        rutOipe: rut,
        nombreIdentidad: String(row.nombre).trim(),
        fechaNacimiento: Number.isNaN(d.getTime()) ? new Date('2015-01-01') : d,
        establecimientoId: estId,
        cursoActual: String(row.curso || 'Por asignar curso').trim(),
        apoderadoJson: row.apod_nombre
          ? {
              nombreIdentidad: row.apod_nombre,
              rutPasaporte: row.apod_rut || '',
              telefono: row.apod_fono || '',
              email: row.apod_email || '',
              relacion: row.apod_rel || 'Apoderado/a',
            }
          : {},
      });
    }

    let inserted = 0;
    const CHUNK = 500;
    for (let i = 0; i < batch.length; i += CHUNK) {
      const slice = batch.slice(i, i + CHUNK);
      const r = await prisma.estudiante.createMany({ data: slice, skipDuplicates: true });
      inserted += r.count;
    }

    const totalEstudiantes = await prisma.estudiante.count();
    const totalPie = await prisma.expedienteAnual.count({ where: { anioEscolar: 2026 } });
    console.log(`✓ Insertados ${inserted} estudiantes nuevos de matrícula general.`);
    console.log(`=== TOTAL EN bd_pie_cmds: ${totalEstudiantes} estudiantes matriculados | ${totalPie} activos en PIE 2026 ===`);
  } finally {
    await client.end();
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
