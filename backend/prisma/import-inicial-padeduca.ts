import 'dotenv/config';
import { Client } from 'pg';
import bcrypt from 'bcryptjs';
import { CodigoDiagnosticoD170, EspecialidadPIE, PrismaClient } from '@prisma/client';
import { normalizeRut } from '../src/lib/auth';
import { generarCodigoVerificacion } from '../src/lib/audit';
import { DIAGNOSTICOS_D170 } from '../src/data/catalogosPie';

const prisma = new PrismaClient();
const PADEDUCA_URL = process.env.PADEDUCA_DATABASE_URL || '';

function mapEsp(raw?: string | null): EspecialidadPIE {
  const up = (raw || '').toUpperCase();
  if (up.includes('FONO')) return 'FONOAUDIOLOGO';
  if (up.includes('PSICOPED')) return 'PSICOPEDAGOGO';
  if (up.includes('PSICO')) return 'PSICOLOGO';
  if (up.includes('TERAP') || up.includes('OCUP')) return 'TERAPEUTA_OCUPACIONAL';
  if (up.includes('KINES')) return 'KINESIOLOGO';
  if (up.includes('SOCIAL')) return 'TRABAJADOR_SOCIAL';
  if (up.includes('COORD')) return 'COORDINACION_PIE';
  return 'EDUCADOR_DIFERENCIAL';
}

function mapDiag(raw?: string | null): CodigoDiagnosticoD170 {
  const up = (raw || '').toUpperCase();
  if (up.includes('TEA') || up.includes('AUTIS')) return 'TEA';
  if (up.includes('TEL') || up.includes('LENGUAJE') || up === 'TL') return 'TL';
  if (up.includes('TDA') || up.includes('ATENCION') || up.includes('HIPER')) return 'TDA';
  if (up.includes('FIL') || up.includes('LIMITE') || up.includes('LÍMITE')) return 'FIL_NEET';
  if (up.includes('INTELECTUAL') || up.includes('DIL') || up.includes('DIM')) return 'DI_NEEP';
  if (up.includes('MOTOR')) return 'DISC_MOTORA';
  if (up.includes('VISUAL')) return 'DISC_VISUAL';
  if (up.includes('AUDIT') || up.includes('SORD')) return 'DISC_AUDITIVA';
  if (up.includes('MULT')) return 'DISC_MULTIPLE';
  if (up.includes('DISFAS')) return 'DISFASIA_SEVERA';
  return 'DEA';
}

function inferTipo(nombre: string): string {
  const up = nombre.toUpperCase();
  if (up.includes('LICEO') || up.includes('INSTITUTO') || up.includes('CEIA')) return 'LICEO';
  if (up.includes('PARVUL') || up.includes('MARCELA PAZ') || up.includes('SEMILLITA')) return 'PARVULOS';
  if (up.includes('DIFERENCIAL')) return 'DIFERENCIAL';
  return 'ESCUELA';
}

async function main() {
  console.log('Iniciando carga inicial única desde bd_cmds_educa hacia bd_pie_cmds...');
  const client = new Client({ connectionString: PADEDUCA_URL });
  await client.connect();

  try {
    // 1. Marcar al ADMIN_CMDS como transversal
    await prisma.usuario.updateMany({
      where: { rol: 'ADMIN_CMDS' },
      data: { accesoTodosEstablecimientos: true },
    });

    // 2. Establecimientos
    const estabsRes = await client.query(`
      SELECT esed_cod, esed_descripcion, esed_direccion, esed_fono, esed_email
      FROM adm_educa.edc_estab_educa
      WHERE esed_sec > 1 AND esed_cod <> '99999'
      ORDER BY esed_cod
    `);

    const existentes = await prisma.establecimiento.findMany();
    const rbdMap = new Map<string, number>();

    for (const row of estabsRes.rows) {
      const rbd = String(row.esed_cod).trim();
      const nombre = String(row.esed_descripcion).trim();
      let local = existentes.find((e) => e.rbd === rbd || e.nombre.toUpperCase() === nombre.toUpperCase());
      if (local) {
        local = await prisma.establecimiento.update({
          where: { id: local.id },
          data: {
            rbd,
            nombre,
            direccion: row.esed_direccion || local.direccion,
            telefono: row.esed_fono || local.telefono,
            email: row.esed_email || local.email,
          },
        });
      } else {
        local = await prisma.establecimiento.upsert({
          where: { codigo: `RBD-${rbd}` },
          update: { rbd, nombre, direccion: row.esed_direccion, telefono: row.esed_fono, email: row.esed_email },
          create: {
            codigo: `RBD-${rbd}`,
            rbd,
            nombre,
            tipo: inferTipo(nombre),
            direccion: row.esed_direccion || null,
            telefono: row.esed_fono || null,
            email: row.esed_email || null,
          },
        });
      }
      rbdMap.set(rbd, local.id);
    }
    console.log(`✓ ${rbdMap.size} establecimientos cargados/actualizados en bd_pie_cmds.`);

    // 3. Profesionales PIE
    const passwordHash = await bcrypt.hash('Cmds2026!', 10);
    const profsRes = await client.query(`
      SELECT e.esed_cod, pr.prpi_tipo_prof AS especialidad,
             CAST(pr.prpi_rut AS TEXT) AS prpi_rut, COALESCE(pr.prpi_dv, '') AS prpi_dv,
             pr.prpi_profesional AS nombre, pr.prpi_telefono AS telefono, pr.prpi_mail AS mail
      FROM adm_educa.pie_profesionales_pie pr
      JOIN adm_educa.edc_estab_educa e ON pr.esed_sec = e.esed_sec
      WHERE e.esed_sec > 1 AND pr.prpi_rut IS NOT NULL
    `);

    let profCount = 0;
    for (const p of profsRes.rows) {
      const rut = normalizeRut(`${p.prpi_rut}${p.prpi_dv}`);
      const estId = rbdMap.get(String(p.esed_cod).trim());
      if (!rut || !p.nombre || !estId) continue;
      const esp = mapEsp(p.especialidad);
      const user = await prisma.usuario.upsert({
        where: { rut },
        update: { nombreIdentidad: p.nombre.trim(), email: p.mail?.trim() || undefined, telefono: p.telefono?.trim() || undefined, especialidad: esp },
        create: {
          rut,
          nombreIdentidad: p.nombre.trim(),
          email: p.mail?.trim() || null,
          telefono: p.telefono?.trim() || null,
          passwordHash,
          mustChangePassword: true,
          rol: esp === 'COORDINACION_PIE' ? 'COORDINADOR_PIE' : 'ESPECIALISTA',
          especialidad: esp,
          profesionTitulo: p.especialidad?.trim() || 'Profesional PIE CMDS',
          accesoTodosEstablecimientos: false,
        },
      });
      await prisma.usuarioEstablecimiento.upsert({
        where: { usuarioId_establecimientoId: { usuarioId: user.id, establecimientoId: estId } },
        update: {},
        create: { usuarioId: user.id, establecimientoId: estId, esCoordinador: esp === 'COORDINACION_PIE' },
      });
      profCount++;
    }
    console.log(`✓ ${profCount} asignaciones de profesionales PIE importadas.`);

    // 4. Alumnos PIE reales (fial_prog_integ_escolar = 'S' y estado VIGENTE/MATRICULADO)
    const alumRes = await client.query(`
      SELECT DISTINCT ON (p.pers_rut)
             e.esed_cod,
             CAST(p.pers_rut AS TEXT) AS pers_rut, COALESCE(p.pers_dv, '') AS pers_dv,
             TRIM(p.pers_nombres || ' ' || p.pers_ape_pat || ' ' || COALESCE(p.pers_ape_mat, '')) AS nombre,
             p.pers_fec_nac AS fec_nac,
             COALESCE(
               NULLIF(TRIM(COALESCE(gt.grte_descrip, c.grte_cod, '') || ' ' || COALESCE(c.grcu_letra_curso, '')), ''),
               'Por asignar curso'
             ) AS curso,
             ep.etpe_tipo AS diagnostico,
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
        SELECT ep1.etpe_tipo
        FROM adm_educa.pie_est_personas ep1
        WHERE ep1.alcu_sec = ac.alcu_sec
        LIMIT 1
      ) ep ON TRUE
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
      WHERE f.fial_prog_integ_escolar = 'S'
        AND f.fial_estado IN ('VIGENTE', 'MATRICULADO')
        AND e.esed_sec > 1
        AND p.pers_rut IS NOT NULL
      ORDER BY p.pers_rut, f.fial_sec DESC
    `);

    let alumCount = 0;
    let nuevosExpCount = 0;
    for (const a of alumRes.rows) {
      const rut = normalizeRut(`${a.pers_rut}${a.pers_dv}`);
      const estId = rbdMap.get(String(a.esed_cod).trim());
      if (!rut || !a.nombre || !estId) continue;
      const fechaNac = a.fec_nac ? new Date(a.fec_nac) : new Date('2015-01-01');
      const apoderadoJson = a.apod_nombre
        ? {
            nombreIdentidad: a.apod_nombre,
            rutPasaporte: a.apod_rut || '',
            telefono: a.apod_fono || '',
            email: a.apod_email || '',
            relacion: a.apod_rel || 'Apoderado/a',
          }
        : undefined;

      const est = await prisma.estudiante.upsert({
        where: { rutOipe: rut },
        update: {
          nombreIdentidad: a.nombre.trim(),
          establecimientoId: estId,
          cursoActual: a.curso.trim() || 'Por asignar curso',
          ...(apoderadoJson ? { apoderadoJson } : {}),
        },
        create: {
          rutOipe: rut,
          nombreIdentidad: a.nombre.trim(),
          fechaNacimiento: Number.isNaN(fechaNac.getTime()) ? new Date('2015-01-01') : fechaNac,
          establecimientoId: estId,
          cursoActual: a.curso.trim() || 'Por asignar curso',
          apoderadoJson: apoderadoJson || {},
        },
      });
      const existingExp = await prisma.expedienteAnual.findUnique({
        where: { estudianteId_anioEscolar: { estudianteId: est.id, anioEscolar: 2026 } },
      });
      if (!existingExp) {
        const codDiag = mapDiag(a.diagnostico);
        const def = DIAGNOSTICOS_D170[codDiag];
        await prisma.expedienteAnual.create({
          data: {
            estudianteId: est.id,
            establecimientoId: estId,
            anioEscolar: 2026,
            cursoNivel: a.curso.trim() || 'Por asignar curso',
            tipoNee: def.tipoNee,
            codigoDiagnostico: codDiag,
            diagnosticoSinSiglas: a.diagnostico ? def.nombreOficialSinSiglas : `${def.nombreOficialSinSiglas} (Por confirmar diagnóstico D° 170)`,
            informePsicopedagogico: { create: { codigoVerificacion: generarCodigoVerificacion('PSI') } },
            informeFamilia: {
              create: {
                codigoVerificacion: generarCodigoVerificacion('FAM'),
                diagnosticoSinSiglas: def.nombreOficialSinSiglas,
                receptorJson: { ...(apoderadoJson || {}), esApoderadoTitular: true, esSuplentePoderSimple: false, enPresenciaDe: '' },
              },
            },
            formularioReevaluacion: { create: { codigoVerificacion: generarCodigoVerificacion('FUR'), tipoFormulario: codDiag } },
          },
        });
        nuevosExpCount++;
      }
      alumCount++;
    }
    console.log(`✓ ${alumCount} alumnos PIE vigentes procesados (${nuevosExpCount} expedientes 2026 nuevos creados).`);
  } finally {
    await client.end();
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
