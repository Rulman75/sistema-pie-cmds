import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import QRCode from 'qrcode';
import { Prisma } from '@prisma/client';
import { formatRut } from '../lib/auth';
import { calcularEdadTexto } from '../lib/audit';
import {
  getEsquemaFormularioUnico,
  PAUTA_PEDAGOGICA_INDICADORES,
  PAUTA_SOCIAL_INDICADORES,
} from '../data/catalogosPie';

export type ExpedienteCompleto = Prisma.ExpedienteAnualGetPayload<{
  include: {
    estudiante: true;
    establecimiento: true;
    informePsicopedagogico: { include: { especialista: true; docenteAula: true } };
    informeFamilia: { include: { profesionalEntrega: true } };
    formularioReevaluacion: true;
  };
}>;

const PUBLIC_URL = process.env.PUBLIC_APP_URL || 'https://pie.cmds.cl';

function fmtDate(d?: Date | string | null): string {
  if (!d) return '—';
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('es-CL');
}

async function qrBuffer(codigo: string): Promise<Buffer> {
  return QRCode.toBuffer(`${PUBLIC_URL}/verificar/${codigo}`, { width: 110, margin: 1 });
}

function headingBox(texto: string): Paragraph {
  return new Paragraph({
    spacing: { before: 220, after: 100 },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: '1E3A8A' },
    children: [new TextRun({ text: `  ${texto}`, bold: true, color: 'FFFFFF', size: 22, font: 'Calibri' })],
  });
}

function subHeading(texto: string): Paragraph {
  return new Paragraph({
    spacing: { before: 160, after: 60 },
    children: [new TextRun({ text: texto, bold: true, color: '1E3A8A', size: 21, font: 'Calibri' })],
  });
}

function bodyPara(texto: string): Paragraph {
  return new Paragraph({
    spacing: { after: 100 },
    children: [new TextRun({ text: texto || 'Sin registro.', size: 20, font: 'Calibri' })],
  });
}

function kvTable(rows: [string, string][]): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map(
      ([label, val]) =>
        new TableRow({
          children: [
            new TableCell({
              width: { size: 34, type: WidthType.PERCENTAGE },
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'EFF6FF' },
              children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 19, font: 'Calibri' })] })],
            }),
            new TableCell({
              width: { size: 66, type: WidthType.PERCENTAGE },
              children: [new Paragraph({ children: [new TextRun({ text: val || '—', size: 19, font: 'Calibri' })] })],
            }),
          ],
        })
    ),
  });
}

async function headerInstitucional(titulo: string, subtitulo: string, codigoQr: string): Promise<Table> {
  const qr = await qrBuffer(codigoQr);
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 6, color: '1E3A8A' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: '1E3A8A' },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 80, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: 'CORPORACIÓN MUNICIPAL DE DESARROLLO SOCIAL DE ANTOFAGASTA — ÁREA PIE',
                    bold: true,
                    size: 17,
                    color: '475569',
                    font: 'Calibri',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [new TextRun({ text: titulo, bold: true, size: 26, color: '0F172A', font: 'Calibri' })],
              }),
              new Paragraph({
                children: [new TextRun({ text: subtitulo, italics: true, size: 18, color: '334155', font: 'Calibri' })],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: `Código de Trazabilidad CMDS: ${codigoQr}`,
                    size: 16,
                    color: '1D4ED8',
                    font: 'Calibri',
                  }),
                ],
              }),
            ],
          }),
          new TableCell({
            width: { size: 20, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new ImageRun({
                    data: qr,
                    transformation: { width: 72, height: 72 },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function generarDocxPsicopedagogico(exp: ExpedienteCompleto): Promise<Buffer> {
  const psico = exp.informePsicopedagogico;
  const codigo = psico?.codigoVerificacion || `PSI-${exp.id}`;
  const instrumentos = (psico?.instrumentosAplicados as { nombre?: string; fecha?: string; resultado?: string }[]) || [];
  const analisis = (psico?.analisisJson as Record<string, string>) || {};
  const sintesis = (psico?.sintesisJson as Record<string, string>) || {};
  const sugerencias = (psico?.sugerenciasJson as Record<string, string>) || {};
  const pautaPed = (psico?.pautaPedagogicaJson as Record<string, string>) || {};
  const pautaSoc = (psico?.pautaSocialJson as Record<string, string>) || {};

  const pautaTable = (titulo: string, items: { id: string; texto: string }[], vals: Record<string, string>) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 76, type: WidthType.PERCENTAGE },
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: '1E3A8A' },
              children: [new Paragraph({ children: [new TextRun({ text: titulo, bold: true, color: 'FFFFFF', size: 18 })] })],
            }),
            ...['1', '2', '3', 'N/O'].map(
              (col) =>
                new TableCell({
                  width: { size: 6, type: WidthType.PERCENTAGE },
                  shading: { type: ShadingType.CLEAR, color: 'auto', fill: '1E3A8A' },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [new TextRun({ text: col, bold: true, color: 'FFFFFF', size: 18 })],
                    }),
                  ],
                })
            ),
          ],
        }),
        ...items.map(
          (item) =>
            new TableRow({
              children: [
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: item.texto, size: 17, font: 'Calibri' })] })],
                }),
                ...['1', '2', '3', 'NO'].map(
                  (code) =>
                    new TableCell({
                      children: [
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          children: [new TextRun({ text: vals[item.id] === code ? 'X' : '', bold: true, size: 18 })],
                        }),
                      ],
                    })
                ),
              ],
            })
        ),
      ],
    });

  const doc = new Document({
    sections: [
      {
        children: [
          await headerInstitucional(
            'INFORME DE EVALUACIÓN PSICOPEDAGÓGICA 2026',
            'Modalidad de Educación Especial — Decreto Supremo N° 170 / MINEDUC',
            codigo
          ),
          headingBox('I. IDENTIFICACIÓN DEL ESTUDIANTE'),
          kvTable([
            ['Nombre de identidad', exp.estudiante.nombreIdentidad],
            ['Nombre social', exp.estudiante.nombreSocial || 'No aplica'],
            ['RUT / IPE', formatRut(exp.estudiante.rutOipe)],
            ['Fecha de nacimiento / Edad', `${fmtDate(exp.estudiante.fechaNacimiento)} (${calcularEdadTexto(exp.estudiante.fechaNacimiento)})`],
            ['Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`],
            ['Curso / Nivel', exp.cursoNivel],
            ['Diagnóstico (sin siglas)', exp.diagnosticoSinSiglas],
            ['Fecha emisión diagnóstico', fmtDate(exp.fechaEmisionDiagnostico)],
            ['Fecha del informe', fmtDate(psico?.fechaInforme)],
            [
              'Motivo de evaluación psicopedagógica',
              `${psico?.motivo === 'INGRESO' ? '☑' : '☐'} INGRESO   ${psico?.motivo === 'REEVALUACION' ? '☑' : '☐'} REEVALUACIÓN   ${psico?.motivo === 'OTRO' ? '☑' : '☐'} OTRO ${psico?.motivoOtroDetalle ? `(${psico.motivoOtroDetalle})` : ''}`,
            ],
          ]),
          headingBox('II. INSTRUMENTOS APLICADOS'),
          bodyPara(
            instrumentos.length > 0
              ? instrumentos.map((i) => `• ${i.nombre || ''}${i.fecha ? ` (${i.fecha})` : ''}${i.resultado ? `: ${i.resultado}` : ''}`).join('\n')
              : 'Sin instrumentos registrados.'
          ),
          headingBox('III. ANTECEDENTES RELEVANTES SOBRE LA HISTORIA ESCOLAR'),
          bodyPara(psico?.historiaEscolar || ''),
          headingBox('IV. ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS'),
          subHeading('a) Habilidades Cognitivas y Comunicativas'),
          bodyPara(analisis.cognitivasComunicativas || ''),
          subHeading('b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje'),
          bodyPara(analisis.socioemocionales || ''),
          subHeading('c) Habilidades Motoras, de Autonomía y Sensoriales'),
          bodyPara(analisis.motorasAutonomia || ''),
          headingBox('V. SÍNTESIS'),
          subHeading('a) Habilidades Cognitivas y Comunicativas'),
          bodyPara(sintesis.cognitivasComunicativas || ''),
          subHeading('b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje'),
          bodyPara(sintesis.socioemocionales || ''),
          subHeading('c) Habilidades Motoras, de Autonomía y Sensoriales'),
          bodyPara(sintesis.motorasAutonomia || ''),
          headingBox('VI. CONCLUSIÓN Y SUGERENCIAS'),
          subHeading('Conclusión'),
          bodyPara(psico?.conclusion || ''),
          subHeading('1.- Al establecimiento educacional'),
          bodyPara(sugerencias.establecimiento || ''),
          subHeading('2.- Al equipo de aula'),
          bodyPara(sugerencias.equipoAula || ''),
          subHeading('3.- Al estudiante'),
          bodyPara(sugerencias.estudiante || ''),
          subHeading('4.- A la familia'),
          bodyPara(sugerencias.familia || ''),
          subHeading('5.- Otros'),
          bodyPara(sugerencias.otros || ''),
          headingBox('VII. IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME'),
          kvTable([
            ['Nombre completo', psico?.especialista?.nombreIdentidad || 'Pendiente'],
            ['RUT', psico?.especialista ? formatRut(psico.especialista.rut) : '—'],
            ['Profesión', psico?.especialista?.profesionTitulo || '—'],
            ['N° de registro MINEDUC', psico?.especialista?.numeroRegistroMineduc || '—'],
            ['Firma y Timbre', '\n\n________________________________________'],
          ]),
          new Paragraph({ pageBreakBefore: true }),
          headingBox('PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR'),
          kvTable([
            ['Nombre estudiante', exp.estudiante.nombreIdentidad],
            ['Curso', exp.cursoNivel],
            ['Fecha de aplicación', fmtDate(psico?.fechaPautaDocente)],
            ['Escala de logro', '1: En inicio | 2: En desarrollo | 3: Logrado | N/O: No Observado'],
          ]),
          new Paragraph({ spacing: { after: 100 } }),
          pautaTable('Antecedentes pedagógicos', PAUTA_PEDAGOGICA_INDICADORES, pautaPed),
          new Paragraph({ spacing: { after: 140 } }),
          pautaTable('Antecedentes sociales y comunicativos', PAUTA_SOCIAL_INDICADORES, pautaSoc),
          headingBox('IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE LA PAUTA'),
          kvTable([
            ['Nombre completo', psico?.docenteAula?.nombreIdentidad || 'Pendiente'],
            ['RUT', psico?.docenteAula ? formatRut(psico.docenteAula.rut) : '—'],
            ['Profesión', psico?.docenteAula?.profesionTitulo || 'Docente de Aula Regular'],
            ['Firma', '\n\n________________________________________'],
          ]),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

export async function generarDocxFamilia(exp: ExpedienteCompleto): Promise<Buffer> {
  const fam = exp.informeFamilia;
  const codigo = fam?.codigoVerificacion || `FAM-${exp.id}`;
  const receptor = (fam?.receptorJson as Record<string, unknown>) || {};
  const ped = (fam?.ambitoPedagogicoJson as Record<string, string>) || {};
  const soc = (fam?.ambitoSocialJson as Record<string, string>) || {};
  const fechas = (fam?.fechasEvaluacionJson as string[]) || [];

  const doc = new Document({
    sections: [
      {
        children: [
          await headerInstitucional(
            'INFORME PARA LA FAMILIA 2026',
            'Formatos Ministeriales Obligatorios — Decreto N° 170/2010 MINEDUC',
            codigo
          ),
          bodyPara(
            'Según el Decreto N° 170/2010, y reconociendo el rol fundamental de la familia en el proceso educativo, se entregan los resultados de la evaluación de su pupilo/a.'
          ),
          headingBox('IDENTIFICACIÓN DEL ESTUDIANTE'),
          kvTable([
            ['Nombre de identidad', exp.estudiante.nombreIdentidad],
            ['Nombre social', exp.estudiante.nombreSocial || 'No aplica'],
            ['RUT / IPE', formatRut(exp.estudiante.rutOipe)],
            ['Fecha nacimiento / Edad', `${fmtDate(exp.estudiante.fechaNacimiento)} (${calcularEdadTexto(exp.estudiante.fechaNacimiento)})`],
            ['Curso / Nivel', exp.cursoNivel],
            ['Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`],
          ]),
          headingBox('IDENTIFICACIÓN DEL O LA PROFESIONAL QUE ENTREGA LA INFORMACIÓN'),
          kvTable([
            ['Nombre de identidad', fam?.profesionalEntrega?.nombreIdentidad || '—'],
            ['RUT', fam?.profesionalEntrega ? formatRut(fam.profesionalEntrega.rut) : '—'],
            ['Nombre social', fam?.profesionalEntrega?.nombreSocial || 'No aplica'],
            ['Rol / Cargo', fam?.profesionalEntrega?.profesionTitulo || '—'],
            ['Teléfono / E-mail', `${fam?.profesionalEntrega?.telefono || '—'} / ${fam?.profesionalEntrega?.email || '—'}`],
            ['Fecha entrega del informe', fmtDate(fam?.fechaEntrega)],
          ]),
          headingBox('IDENTIFICACIÓN DE LA PERSONA QUE RECIBE LA INFORMACIÓN'),
          kvTable([
            ['Nombre de identidad', String(receptor.nombreIdentidad || '—')],
            ['RUT / Pasaporte', String(receptor.rutPasaporte || '—')],
            ['Nombre social', String(receptor.nombreSocial || 'No aplica')],
            ['Teléfono / E-mail', `${String(receptor.telefono || '—')} / ${String(receptor.email || '—')}`],
            ['Relación con el/la estudiante', String(receptor.relacion || '—')],
            [
              'Calidad de recepción',
              `${receptor.esApoderadoTitular ? '☑' : '☐'} Apoderado/a titular   ${receptor.esSuplentePoderSimple ? '☑' : '☐'} Apoderado suplente presenta Poder Simple${receptor.enPresenciaDe ? `   | En presencia de: ${receptor.enPresenciaDe}` : ''}`,
            ],
          ]),
          headingBox('RESULTADOS DE LA EVALUACIÓN'),
          kvTable([
            [
              'Motivo de la evaluación',
              `${fam?.motivo === 'INGRESO' ? '☑' : '☐'} Evaluación de Ingreso    ${fam?.motivo !== 'INGRESO' ? '☑' : '☐'} Reevaluación Diagnóstica Integral`,
            ],
            ['Instrumentos aplicados', fam?.instrumentosAplicados || '—'],
            ['Fecha de evaluación (Informe Psicopedagógico)', fmtDate(fam?.fechaInformePsico)],
            ['Diagnóstico asociado a NEE (sin siglas)', fam?.diagnosticoSinSiglas || exp.diagnosticoSinSiglas],
          ]),
          headingBox('FORTALEZAS Y NECESIDADES DE APOYO IDENTIFICADAS EN CADA ÁMBITO'),
          subHeading('ÁMBITO PEDAGÓGICO — Fortalezas, Logros, Talentos y Habilidades destacadas'),
          bodyPara(ped.fortalezas || ''),
          subHeading('ÁMBITO PEDAGÓGICO — Necesidades de Apoyo'),
          bodyPara(ped.necesidadesApoyo || ''),
          subHeading('ÁMBITO SOCIAL/AFECTIVO — Fortalezas, Logros, Talentos y Habilidades destacadas'),
          bodyPara(soc.fortalezas || ''),
          subHeading('ÁMBITO SOCIAL/AFECTIVO — Necesidades de Apoyo'),
          bodyPara(soc.necesidadesApoyo || ''),
          headingBox('TRABAJO COLABORATIVO Y APOYOS EDUCATIVOS PARA LA INCLUSIÓN'),
          bodyPara(fam?.trabajoColaborativo || ''),
          headingBox('DESCRIPCIÓN DE LOS APOYOS QUE EL/LA ESTUDIANTE REQUIERE RECIBIR EN EL HOGAR'),
          bodyPara(fam?.apoyosHogar || ''),
          headingBox('ACUERDOS Y COMPROMISOS DE LA ESCUELA Y DE LA FAMILIA'),
          bodyPara(fam?.acuerdosCompromisos || ''),
          headingBox('FECHAS EN QUE SE EVALUARÁN LOS AVANCES Y LOGROS'),
          bodyPara(fechas.filter(Boolean).length > 0 ? fechas.filter(Boolean).join('   |   ') : 'Por definir por el establecimiento.'),
          new Paragraph({ spacing: { before: 300 } }),
          kvTable([
            ['Firma y timbre responsable del equipo de gestión del establecimiento', '\n\n________________________________________'],
            ['Firma familiar o representante del o la estudiante', '\n\n________________________________________'],
          ]),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

export async function generarDocxFuReevaluacion(exp: ExpedienteCompleto): Promise<Buffer> {
  const fu = exp.formularioReevaluacion;
  const codigo = fu?.codigoVerificacion || `FUR-${exp.id}`;
  const tipo = fu?.tipoFormulario || exp.codigoDiagnostico;
  const esquema = getEsquemaFormularioUnico(tipo);
  const seccionesData = (fu?.seccionesJson as Record<string, { fields?: Record<string, unknown>; updatedByName?: string; updatedAt?: string }>) || {};
  const participantes = (fu?.profesionalesJson as { nombre: string; especialidad: string; rut: string }[]) || [];

  const bloquesSecciones: (Paragraph | Table)[] = [];

  for (const sec of esquema.secciones) {
    const saved = seccionesData[sec.id];
    const fields = saved?.fields || {};
    bloquesSecciones.push(headingBox(sec.titulo));
    if (saved?.updatedByName) {
      bloquesSecciones.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `Completado por: ${saved.updatedByName} (${fmtDate(saved.updatedAt)})`,
              italics: true,
              size: 17,
              color: '475569',
            }),
          ],
        })
      );
    }
    for (const campo of sec.campos) {
      const rawVal = fields[campo.key];
      const textVal = Array.isArray(rawVal) ? rawVal.join(', ') : String(rawVal || 'Sin registro.');
      bloquesSecciones.push(subHeading(campo.label));
      bloquesSecciones.push(bodyPara(textVal));
    }
  }

  const doc = new Document({
    sections: [
      {
        children: [
          await headerInstitucional(
            `FORMULARIO ÚNICO SÍNTESIS DE REEVALUACIÓN — ${esquema.meta.tipoNee}`,
            `${esquema.meta.nombreOficialSinSiglas} (${esquema.meta.normativa})`,
            codigo
          ),
          headingBox('ANTECEDENTES GENERALES DEL ESTUDIANTE Y PROCESO DE CIERRE'),
          kvTable([
            ['Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`],
            ['Nombre de identidad', exp.estudiante.nombreIdentidad],
            ['Nombre social', exp.estudiante.nombreSocial || 'No aplica'],
            ['RUT / IPE', formatRut(exp.estudiante.rutOipe)],
            ['Fecha nacimiento / Edad', `${fmtDate(exp.estudiante.fechaNacimiento)} (${calcularEdadTexto(exp.estudiante.fechaNacimiento)})`],
            ['Curso / Año escolar', `${exp.cursoNivel} — Año ${exp.anioEscolar}`],
            ['Diagnóstico oficial (D° 170)', `${esquema.meta.nombreOficialSinSiglas} (${esquema.meta.tipoNee})`],
            ['Decisión de cierre PIE', fu?.decisionFinal || 'PENDIENTE'],
            ['Fecha de cierre / reevaluación', fmtDate(fu?.fechaCierre)],
          ]),
          ...bloquesSecciones,
          headingBox('EQUIPO MULTIDISCIPLINARIO PARTICIPANTE EN LA REEVALUACIÓN'),
          kvTable(
            participantes.length > 0
              ? participantes.map((p) => [`${p.nombre} (${p.especialidad})`, `RUT: ${formatRut(p.rut)}   |   Firma: ______________________`])
              : [['Equipo PIE', 'Sin firmas registradas aún']]
          ),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
