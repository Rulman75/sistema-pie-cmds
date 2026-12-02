import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalMergeType,
  WidthType,
} from 'docx';
import { CodigoDiagnosticoD170 } from '@prisma/client';
import { formatRut } from '../lib/auth';
import { loadFirmaBuffer, loadLogoBuffer } from '../lib/assets';
import { AutoFillContext, buildAutoFillContext, ExpedienteExportable, fmtDateCl, resolveAutoFillValue } from '../lib/autoFill';
import { docxQrFooter } from '../lib/qrFooter';
import { PAUTA_PEDAGOGICA_INDICADORES, PAUTA_SOCIAL_INDICADORES } from '../data/catalogosPie';
import { FU_OFICIALES_DATA, FuCellDef } from '../data/fuOficialesData';

export type ExpedienteCompleto = ExpedienteExportable;

const THIN_BORDER = { style: BorderStyle.SINGLE, size: 4, color: '475569' };
const CELL_BORDERS = {
  top: THIN_BORDER,
  bottom: THIN_BORDER,
  left: THIN_BORDER,
  right: THIN_BORDER,
};

function makeCell(
  paragraphs: Paragraph[],
  opts?: {
    widthPct?: number;
    fill?: string | null;
    vMerge?: 'restart' | 'continue';
    margins?: number;
  }
): TableCell {
  const m = opts?.margins ?? 70;
  return new TableCell({
    width: opts?.widthPct ? { size: opts.widthPct, type: WidthType.PERCENTAGE } : undefined,
    shading: opts?.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: opts.fill } : undefined,
    verticalMerge:
      opts?.vMerge === 'restart'
        ? VerticalMergeType.RESTART
        : opts?.vMerge === 'continue'
        ? VerticalMergeType.CONTINUE
        : undefined,
    borders: CELL_BORDERS,
    margins: { top: m, bottom: m, left: m + 20, right: m + 20 },
    children: paragraphs.length > 0 ? paragraphs : [new Paragraph({ children: [] })],
  });
}

function pText(
  text: string,
  opts?: { bold?: boolean; italic?: boolean; size?: number; color?: string; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; spaceBefore?: number; spaceAfter?: number }
): Paragraph {
  const lines = (text || '').split('\n');
  return new Paragraph({
    alignment: opts?.align,
    spacing: { before: opts?.spaceBefore ?? 20, after: opts?.spaceAfter ?? 20 },
    children: lines.flatMap((line, i) => {
      const runs = [
        new TextRun({
          text: line,
          bold: opts?.bold,
          italics: opts?.italic,
          size: opts?.size ?? 18,
          color: opts?.color ?? '111827',
          font: 'Calibri',
        }),
      ];
      if (i < lines.length - 1) runs.push(new TextRun({ break: 1 }));
      return runs;
    }),
  });
}

function pLabelValue(label: string, value: string, size = 18): Paragraph {
  return new Paragraph({
    spacing: { before: 20, after: 20 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, size, color: '0F172A', font: 'Calibri' }),
      new TextRun({ text: value || '—', size, color: '1F2937', font: 'Calibri' }),
    ],
  });
}

function firmaParagraphs(firmaArchivo?: string | null, fallbackName?: string, reg?: string): Paragraph[] {
  const buf = loadFirmaBuffer(firmaArchivo);
  const out: Paragraph[] = [];
  if (buf) {
    out.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 40, after: 20 },
        children: [new ImageRun({ data: buf, transformation: { width: 120, height: 42 }, type: 'png' })],
      })
    );
  } else {
    out.push(new Paragraph({ spacing: { before: 140, after: 20 }, children: [] }));
  }
  out.push(
    pText(fallbackName ? `${fallbackName}${reg ? ` — Reg. MINEDUC ${reg}` : ''}` : '______________________________', {
      size: 16,
      bold: Boolean(fallbackName),
      align: AlignmentType.CENTER,
    })
  );
  return out;
}

// ============================================================================
// 1. INFORME DE EVALUACIÓN PSICOPEDAGÓGICA 2026 (Formato Oficial MINEDUC #E7F7E1)
// ============================================================================
export async function generarDocxPsicopedagogico(exp: ExpedienteCompleto): Promise<Buffer> {
  const psico = exp.informePsicopedagogico;
  const codigo = psico?.codigoVerificacion || `PSI-${exp.id}`;
  const logo = loadLogoBuffer('mineduc_2026.jpg');
  const instrumentos = (psico?.instrumentosAplicados as { nombre?: string; fecha?: string; resultado?: string }[]) || [];
  const analisis = (psico?.analisisJson as Record<string, string>) || {};
  const sintesis = (psico?.sintesisJson as Record<string, string>) || {};
  const sugerencias = (psico?.sugerenciasJson as Record<string, string>) || {};
  const pautaPed = (psico?.pautaPedagogicaJson as Record<string, string>) || {};
  const pautaSoc = (psico?.pautaSocialJson as Record<string, string>) || {};
  const ctx = buildAutoFillContext(exp);

  const mintFill = 'E7F7E1';
  const navyColor = '0F4761';

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.SINGLE, size: 8, color: navyColor },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: logo
              ? [new Paragraph({ children: [new ImageRun({ data: logo, transformation: { width: 88, height: 72 }, type: 'jpg' })] })]
              : [pText('MINEDUC\nGobierno de Chile', { bold: true, size: 16, color: navyColor })],
          }),
          new TableCell({
            width: { size: 78, type: WidthType.PERCENTAGE },
            children: [
              pText('Decreto 170/2010', { bold: true, size: 18, color: navyColor, align: AlignmentType.RIGHT }),
              pText('Evaluación Diagnóstica Integral de Necesidades Educativas Especiales', { italic: true, size: 18, color: navyColor, align: AlignmentType.RIGHT }),
              pText('INFORME DE EVALUACIÓN PSICOPEDAGÓGICA', { bold: true, size: 24, color: navyColor, align: AlignmentType.RIGHT }),
              pText('(Detección de NEE)', { bold: true, size: 19, color: navyColor, align: AlignmentType.RIGHT }),
            ],
          }),
        ],
      }),
    ],
  });

  const identRows: [string, string][] = [
    ['NOMBRE DE IDENTIDAD ESTUDIANTE', exp.estudiante.nombreIdentidad],
    ['NOMBRE SOCIAL DEL ESTUDIANTE', exp.estudiante.nombreSocial || '—'],
    ['FECHA DE NACIMIENTO', fmtDateCl(exp.estudiante.fechaNacimiento)],
    ['EDAD', resolveAutoFillValue('estudiante.edad', ctx) || '—'],
    ['ESTABLECIMIENTO', `${exp.establecimiento.nombre} (RBD: ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
    ['CURSO/NIVEL', `${exp.cursoNivel} — Año ${exp.anioEscolar}`],
    ['DIAGNÓSTICO', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`],
    ['FECHA DE EMISIÓN DE DIAGNÓSTICO', fmtDateCl(exp.fechaEmisionDiagnostico)],
    ['FECHA DEL INFORME', fmtDateCl(psico?.fechaInforme)],
  ];

  const tIdent = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell([pText('IDENTIFICACIÓN', { bold: true, size: 19, color: navyColor })], { widthPct: 100, fill: mintFill }),
        ],
      }),
      ...identRows.map(
        ([lbl, val]) =>
          new TableRow({
            children: [
              makeCell([pText(lbl, { bold: true, size: 17 })], { widthPct: 38, fill: 'F8FAFC' }),
              makeCell([pText(val || '—', { size: 18 })], { widthPct: 62 }),
            ],
          })
      ),
    ],
  });

  const isIngreso = psico?.motivo === 'INGRESO';
  const isReeval = psico?.motivo === 'REEVALUACION' || !psico?.motivo;
  const isOtro = psico?.motivo === 'OTRO';
  const tMotivo = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [makeCell([pText('MOTIVO DE EVALUACIÓN PSICOPEDAGÓGICA', { bold: true, size: 19, color: navyColor })], { widthPct: 100, fill: mintFill })],
      }),
      new TableRow({
        children: [
          makeCell([pText(`${isIngreso ? '☑' : '☐'} INGRESO`, { bold: true, size: 18 })], { widthPct: 26 }),
          makeCell([pText(`${isReeval ? '☑' : '☐'} REEVALUACIÓN`, { bold: true, size: 18 })], { widthPct: 30 }),
          makeCell([pText(`${isOtro ? '☑' : '☐'} OTRO: ${psico?.motivoOtroDetalle || ''}`, { bold: true, size: 18 })], { widthPct: 44 }),
        ],
      }),
      new TableRow({
        children: [makeCell([pText('INSTRUMENTOS APLICADOS', { bold: true, size: 18, color: navyColor })], { widthPct: 100, fill: mintFill })],
      }),
      new TableRow({
        children: [
          makeCell(
            instrumentos.length > 0
              ? instrumentos.map((i) => pText(`• ${i.nombre || 'Instrumento'} (${i.fecha || 's/f'}): ${i.resultado || 'Sin detalle'}`, { size: 17 }))
              : [pText('Sin instrumentos registrados.', { size: 17 })],
            { widthPct: 100 }
          ),
        ],
      }),
    ],
  });

  const simpleSectionTable = (headerTitle: string, blocks: { label: string; value: string }[]): Table =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [makeCell([pText(headerTitle, { bold: true, size: 18, color: navyColor })], { widthPct: 100, fill: mintFill })],
        }),
        ...blocks.map(
          (b) =>
            new TableRow({
              children: [
                makeCell(
                  [
                    ...(b.label ? [pText(b.label, { bold: true, size: 17, color: navyColor })] : []),
                    pText(b.value || 'Sin registro.', { size: 18, spaceBefore: 40, spaceAfter: 40 }),
                  ],
                  { widthPct: 100 }
                ),
              ],
            })
        ),
      ],
    });

  const tHistoria = simpleSectionTable('ANTECEDENTES RELEVANTES SOBRE LA HISTORIA ESCOLAR', [
    { label: '', value: psico?.historiaEscolar || '' },
  ]);

  const tAnalisis = simpleSectionTable(
    'ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS (incorporar análisis cuantitativo de ser necesario)',
    [
      {
        label: 'a) Habilidades Cognitivas y Comunicativas (atención, memoria, funciones ejecutivas, lenguaje oral/escrito, lectura, escritura, matemática, habilidades digitales y adaptativas)',
        value: analisis.cognitivasComunicativas || '',
      },
      {
        label: 'b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje (autoestima, motivación, autorregulación emocional, cooperación, estrategias y flexibilidad cognitiva)',
        value: analisis.socioemocionales || '',
      },
      {
        label: 'c) Habilidades Motoras, de Autonomía y Sensoriales (motricidad gruesa/fina, autonomía funcional, autocuidado, capacidades sensoperceptivas y uso de ayudas técnicas)',
        value: analisis.motorasAutonomia || '',
      },
    ]
  );

  const tSintesis = simpleSectionTable(
    'SÍNTESIS (Fortalezas, Desafíos o necesidades, Progresos, Contexto, Recomendaciones / proyecciones, Estrategias que han funcionado)',
    [
      { label: 'a) Habilidades Cognitivas y Comunicativas', value: sintesis.cognitivasComunicativas || '' },
      { label: 'b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje', value: sintesis.socioemocionales || '' },
      { label: 'c) Habilidades Motoras, de Autonomía y Sensoriales', value: sintesis.motorasAutonomia || '' },
      { label: 'Conclusión', value: psico?.conclusion || '' },
    ]
  );

  const tSugerencias = simpleSectionTable('SUGERENCIAS', [
    { label: '1.- Al establecimiento educacional', value: sugerencias.establecimiento || '' },
    { label: '2.- Al equipo de aula', value: sugerencias.equipoAula || '' },
    { label: '3.- Al estudiante', value: sugerencias.estudiante || '' },
    { label: '4.- A la familia', value: sugerencias.familia || '' },
    { label: '5.- Otros', value: sugerencias.otros || '' },
  ]);

  const esp = psico?.especialista;
  const tProf = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [makeCell([pText('IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME', { bold: true, size: 18, color: navyColor })], { widthPct: 100, fill: mintFill })],
      }),
      new TableRow({ children: [makeCell([pText('Nombre completo', { bold: true, size: 17 })], { widthPct: 35, fill: 'F8FAFC' }), makeCell([pText(esp?.nombreIdentidad || '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('RUT', { bold: true, size: 17 })], { widthPct: 35, fill: 'F8FAFC' }), makeCell([pText(esp?.rut ? formatRut(esp.rut) : '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('Profesión', { bold: true, size: 17 })], { widthPct: 35, fill: 'F8FAFC' }), makeCell([pText(esp?.profesionTitulo || esp?.especialidad || '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('N° de registro', { bold: true, size: 17 })], { widthPct: 35, fill: 'F8FAFC' }), makeCell([pText(esp?.numeroRegistroMineduc || '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({
        children: [
          makeCell([pText('Firma y Timbre', { bold: true, size: 17 })], { widthPct: 35, fill: 'F8FAFC' }),
          makeCell(firmaParagraphs(esp?.firmaImagenArchivo, esp?.nombreIdentidad, esp?.numeroRegistroMineduc ?? undefined), { widthPct: 65 }),
        ],
      }),
    ],
  });

  // BLOQUE B: PAUTA DOCENTE AULA REGULAR (Con formato #E7F7E1 oficial MINEDUC)
  const docAula = psico?.docenteAula;
  const tPautaIdent = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('IDENTIFICACIÓN', { bold: true, size: 18, color: navyColor })], { widthPct: 100, fill: mintFill })] }),
      new TableRow({ children: [makeCell([pText('NOMBRE ESTUDIANTE', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(exp.estudiante.nombreIdentidad, { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('CURSO', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(exp.cursoNivel, { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('FECHA DE APLICACIÓN', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(fmtDateCl(psico?.fechaPautaDocente), { size: 18 })], { widthPct: 65 })] }),
    ],
  });

  const makePautaRows = (headerTitle: string, items: { id: string; texto: string }[], values: Record<string, string>): TableRow[] => [
    new TableRow({
      children: [
        makeCell([pText(headerTitle, { bold: true, size: 17, color: navyColor })], { widthPct: 76, fill: mintFill }),
        makeCell([pText('1', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6, fill: mintFill }),
        makeCell([pText('2', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6, fill: mintFill }),
        makeCell([pText('3', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6, fill: mintFill }),
        makeCell([pText('N/O', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6, fill: mintFill }),
      ],
    }),
    ...items.map((item, idx) => {
      const val = values[item.id] || '';
      return new TableRow({
        children: [
          makeCell([pText(`${idx + 1}. ${item.texto}`, { size: 16 })], { widthPct: 76 }),
          makeCell([pText(val === '1' ? 'X' : '', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6 }),
          makeCell([pText(val === '2' ? 'X' : '', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6 }),
          makeCell([pText(val === '3' ? 'X' : '', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6 }),
          makeCell([pText(val === 'NO' ? 'X' : '', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 6 }),
        ],
      });
    }),
  ];

  const tPauta = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('Escala de logro para indicadores', { bold: true, size: 17, color: navyColor })], { widthPct: 100, fill: mintFill })] }),
      new TableRow({
        children: [
          makeCell([pText('1.- En inicio: aún no cumple el indicador de forma independiente.', { size: 15 })], { widthPct: 26, fill: mintFill }),
          makeCell([pText('2.- En desarrollo: cumple en algunas ocasiones o requiere apoyo.', { size: 15 })], { widthPct: 26, fill: mintFill }),
          makeCell([pText('3.- Logrado: cumple de manera constante y autónoma.', { size: 15 })], { widthPct: 26, fill: mintFill }),
          makeCell([pText('N/O: No Observado', { size: 15, align: AlignmentType.CENTER })], { widthPct: 22, fill: mintFill }),
        ],
      }),
      ...makePautaRows('Antecedentes pedagógicos', PAUTA_PEDAGOGICA_INDICADORES, pautaPed),
      ...makePautaRows('Antecedentes sociales y comunicativos', PAUTA_SOCIAL_INDICADORES, pautaSoc),
      new TableRow({
        children: [makeCell([pText('OBSERVACIONES DEL DOCENTE DE AULA', { bold: true, size: 17, color: navyColor })], { widthPct: 100, fill: mintFill })],
      }),
      new TableRow({
        children: [makeCell([pText(psico?.observacionesDocente || 'Sin observaciones adicionales.', { size: 17 })], { widthPct: 100 })],
      }),
    ],
  });

  const tDocente = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE EL INFORME', { bold: true, size: 17, color: navyColor })], { widthPct: 100, fill: mintFill })] }),
      new TableRow({ children: [makeCell([pText('Nombre completo', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(docAula?.nombreIdentidad || '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('RUT', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(docAula?.rut ? formatRut(docAula.rut) : '—', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({ children: [makeCell([pText('Profesión', { bold: true, size: 17 })], { widthPct: 35 }), makeCell([pText(docAula?.profesionTitulo || 'Docente de Aula Regular', { size: 18 })], { widthPct: 65 })] }),
      new TableRow({
        children: [
          makeCell([pText('Firma', { bold: true, size: 17 })], { widthPct: 35 }),
          makeCell(firmaParagraphs(docAula?.firmaImagenArchivo, docAula?.nombreIdentidad), { widthPct: 65 }),
        ],
      }),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 720, bottom: 720, left: 780, right: 780 } } },
        children: [
          headerTable,
          new Paragraph({ spacing: { before: 120 } }),
          tIdent,
          new Paragraph({ spacing: { before: 100 } }),
          tMotivo,
          new Paragraph({ spacing: { before: 100 } }),
          tHistoria,
          new Paragraph({ spacing: { before: 100 } }),
          tAnalisis,
          new Paragraph({ spacing: { before: 100 } }),
          tSintesis,
          new Paragraph({ spacing: { before: 100 } }),
          tSugerencias,
          new Paragraph({ spacing: { before: 100 } }),
          tProf,
          new Paragraph({ children: [new PageBreak()] }),
          pText('PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR', {
            bold: true,
            size: 21,
            color: navyColor,
            align: AlignmentType.CENTER,
            spaceAfter: 100,
          }),
          tPautaIdent,
          new Paragraph({ spacing: { before: 100 } }),
          tPauta,
          new Paragraph({ spacing: { before: 100 } }),
          tDocente,
          pText(
            'Puede utilizarse el formato ministerial o uno propio que respete su estructura y contenido reflejando las necesidades y evidencias de evaluación de cada estudiante.',
            { italic: true, size: 15, color: '475569', align: AlignmentType.CENTER, spaceBefore: 140, spaceAfter: 100 }
          ),
          await docxQrFooter(codigo, `Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

// ============================================================================
// 2. INFORME PARA LA FAMILIA 2026 (Formato Oficial MINEDUC #FDE9D9)
// ============================================================================
export async function generarDocxFamilia(exp: ExpedienteCompleto): Promise<Buffer> {
  const fam = exp.informeFamilia;
  const codigo = fam?.codigoVerificacion || `FAM-${exp.id}`;
  const logo = loadLogoBuffer('mineduc_2026.jpg') || loadLogoBuffer('mineduc_fu.png');
  const rec = (fam?.receptorJson as Record<string, unknown>) || {};
  const ped = (fam?.ambitoPedagogicoJson as Record<string, string>) || {};
  const soc = (fam?.ambitoSocialJson as Record<string, string>) || {};
  const fechasEval = (fam?.fechasEvaluacionJson as { hito?: string; fecha?: string }[]) || [];
  const prof = fam?.profesionalEntrega || exp.informePsicopedagogico?.especialista || exp.equipoAsignado?.[0]?.usuario;
  const ctx = buildAutoFillContext(exp);

  const peachFill = 'FDE9D9';
  const peachDark = 'F7CAAC';
  const brownInk = '7C2D12';

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.SINGLE, size: 8, color: 'C2410C' },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 22, type: WidthType.PERCENTAGE },
            children: logo
              ? [new Paragraph({ children: [new ImageRun({ data: logo, transformation: { width: 85, height: 68 }, type: 'jpg' })] })]
              : [pText('MINEDUC\nGobierno de Chile', { bold: true, size: 16, color: brownInk })],
          }),
          new TableCell({
            width: { size: 78, type: WidthType.PERCENTAGE },
            children: [
              pText('PROCESO DE EVALUACIÓN Y DIAGNÓSTICO APOYOS EDUCACIÓN ESPECIAL', { bold: true, size: 17, color: brownInk, align: AlignmentType.RIGHT }),
              pText('INFORME PARA LA FAMILIA', { bold: true, size: 26, color: brownInk, align: AlignmentType.RIGHT }),
              pText('Decreto Supremo N° 170/2010 — Modalidad de Educación Especial', { italic: true, size: 16, color: '475569', align: AlignmentType.RIGHT }),
            ],
          }),
        ],
      }),
    ],
  });

  const makeKvBlock = (title: string, pairs: [string, string][]): Table =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({ children: [makeCell([pText(title, { bold: true, size: 18, color: brownInk })], { widthPct: 100, fill: peachDark })] }),
        ...pairs.map(
          ([k, v]) =>
            new TableRow({
              children: [
                makeCell([pText(k, { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }),
                makeCell([pText(v || '—', { size: 18 })], { widthPct: 62 }),
              ],
            })
        ),
      ],
    });

  const tEst = makeKvBlock('IDENTIFICACIÓN DEL ESTUDIANTE', [
    ['Nombre de identidad', exp.estudiante.nombreIdentidad],
    ['RUT / IPE', formatRut(exp.estudiante.rutOipe)],
    ['Nombre social', exp.estudiante.nombreSocial || '—'],
    ['Fecha nacimiento', fmtDateCl(exp.estudiante.fechaNacimiento)],
    ['Edad', resolveAutoFillValue('estudiante.edad', ctx) || '—'],
    ['Curso / Nivel', exp.cursoNivel],
    ['Establecimiento', `${exp.establecimiento.nombre} (RBD: ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
  ]);

  const tProf = makeKvBlock('IDENTIFICACIÓN DEL O LA PROFESIONAL DEL ESTABLECIMIENTO EDUCACIONAL QUE ENTREGA LA INFORMACIÓN', [
    ['Nombre de identidad', prof?.nombreIdentidad || '—'],
    ['Rut', prof?.rut ? formatRut(prof.rut) : '—'],
    ['Nombre social', (prof as { nombreSocial?: string | null })?.nombreSocial || '—'],
    ['Rol/cargo', prof?.profesionTitulo || 'Profesional PIE'],
    ['Teléfono', prof?.telefono || '—'],
    ['E-mail de contacto', prof?.email || '—'],
    ['Fecha entrega del informe', fmtDateCl(fam?.fechaEntrega)],
  ]);

  const esTitular = Boolean(rec.esApoderadoTitular);
  const esSuplente = Boolean(rec.esSuplentePoderSimple) || !esTitular;
  const tRec = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('IDENTIFICACIÓN DE LA PERSONA QUE RECIBE LA INFORMACIÓN', { bold: true, size: 18, color: brownInk })], { widthPct: 100, fill: peachDark })] }),
      new TableRow({ children: [makeCell([pText('Nombre de identidad', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.nombreIdentidad || rec.nombre || '—'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({ children: [makeCell([pText('Rut / Pasaporte', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.rut || '—'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({ children: [makeCell([pText('Nombre social', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.nombreSocial || '—'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({ children: [makeCell([pText('Teléfono', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.telefono || '—'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({ children: [makeCell([pText('E-mail de contacto', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.email || '—'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({ children: [makeCell([pText('Relación con el/la estudiante (madre, padre, abuelo/a, tutor/a)', { bold: true, size: 17 })], { widthPct: 38, fill: peachFill }), makeCell([pText(String(rec.relacion || 'Apoderado/a'), { size: 18 })], { widthPct: 62 })] }),
      new TableRow({
        children: [
          makeCell(
            [
              pText(
                `${esTitular ? '☑' : '☐'} Apoderado/a titular     ${esSuplente ? '☑' : '☐'} Apoderado/a suplente     ${rec.esSuplentePoderSimple ? '☑' : '☐'} Apoderado suplente presenta Poder Simple`,
                { bold: true, size: 17 }
              ),
              ...(rec.enPresenciaDe ? [pLabelValue('En presencia de', String(rec.enPresenciaDe), 17)] : []),
            ],
            { widthPct: 100, fill: 'FFF7ED' }
          ),
        ],
      }),
    ],
  });

  const isIng = fam?.motivo === 'INGRESO';
  const tResultados = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('RESULTADOS DE LA EVALUACIÓN', { bold: true, size: 18, color: brownInk })], { widthPct: 100, fill: peachDark })] }),
      new TableRow({
        children: [
          makeCell(
            [
              pText(
                `MOTIVO DE LA EVALUACIÓN:    ${isIng ? '☑' : '☐'} Evaluación de Ingreso      ${!isIng ? '☑' : '☐'} Reevaluación Diagnostica Integral`,
                { bold: true, size: 18 }
              ),
            ],
            { widthPct: 100, fill: peachFill }
          ),
        ],
      }),
      new TableRow({
        children: [
          makeCell([pLabelValue('INSTRUMENTOS APLICADOS (nombre de test, pautas, entre otros)', fam?.instrumentosAplicados || '—', 17)], { widthPct: 72 }),
          makeCell([pLabelValue('Fecha de evaluación (fecha Informe psicopedagógico)', fmtDateCl(fam?.fechaInformePsico), 16)], { widthPct: 28 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell(
            [
              pText('DIAGNÓSTICO ASOCIADO A NEE POR EL QUE RECIBE SUBVENCIÓN (no utilice siglas)', { bold: true, size: 17, color: brownInk }),
              pText(fam?.diagnosticoSinSiglas || exp.diagnosticoSinSiglas, { bold: true, size: 19, spaceBefore: 30 }),
            ],
            { widthPct: 100, fill: peachFill }
          ),
        ],
      }),
    ],
  });

  const tAmbitos = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ children: [makeCell([pText('FORTALEZAS Y NECESIDADES DE APOYO IDENTIFICADAS EN CADA ÁMBITO', { bold: true, size: 18, color: brownInk })], { widthPct: 100, fill: peachDark })] }),
      new TableRow({
        children: [
          makeCell([pText('ÁMBITO', { bold: true, size: 17, align: AlignmentType.CENTER })], { widthPct: 20, fill: peachFill }),
          makeCell([pText('Fortalezas – Logros – Talentos – Habilidades destacadas', { bold: true, size: 17 })], { widthPct: 40, fill: peachFill }),
          makeCell([pText('Necesidades de Apoyo', { bold: true, size: 17 })], { widthPct: 40, fill: peachFill }),
        ],
      }),
      new TableRow({
        children: [
          makeCell([pText('ÁMBITO PEDAGÓGICO', { bold: true, size: 17 })], { widthPct: 20, fill: peachFill }),
          makeCell([pText(ped.fortalezas || '—', { size: 17 })], { widthPct: 40 }),
          makeCell([pText(ped.necesidadesApoyo || '—', { size: 17 })], { widthPct: 40 }),
        ],
      }),
      new TableRow({
        children: [
          makeCell([pText('ÁMBITO SOCIAL/AFECTIVO', { bold: true, size: 17 })], { widthPct: 20, fill: peachFill }),
          makeCell([pText(soc.fortalezas || '—', { size: 17 })], { widthPct: 40 }),
          makeCell([pText(soc.necesidadesApoyo || '—', { size: 17 })], { widthPct: 40 }),
        ],
      }),
    ],
  });

  const makeBox = (titulo: string, body: string): Table =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({ children: [makeCell([pText(titulo, { bold: true, size: 17, color: brownInk })], { widthPct: 100, fill: peachFill })] }),
        new TableRow({ children: [makeCell([pText(body || 'Sin registro.', { size: 18, spaceBefore: 30, spaceAfter: 30 })], { widthPct: 100 })] }),
      ],
    });

  const fechasTxt =
    fechasEval.length > 0
      ? fechasEval.map((f) => `• ${f.hito || 'Hito de evaluación'}: ${f.fecha || 'Por definir'}`).join('\n')
      : 'Sin fechas definidas aún.';

  const tFirmas = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          makeCell(
            [
              ...firmaParagraphs(prof?.firmaImagenArchivo, prof?.nombreIdentidad),
              pText('Firma y timbre responsable del equipo de gestión del establecimiento', { bold: true, size: 16, align: AlignmentType.CENTER }),
            ],
            { widthPct: 50, fill: peachFill }
          ),
          makeCell(
            [
              new Paragraph({ spacing: { before: 140, after: 20 }, children: [] }),
              pText(String(rec.nombreIdentidad || rec.nombre || '______________________________'), { size: 16, align: AlignmentType.CENTER }),
              pText('Firma familiar o representante del o la estudiante', { bold: true, size: 16, align: AlignmentType.CENTER }),
            ],
            { widthPct: 50, fill: peachFill }
          ),
        ],
      }),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 680, bottom: 680, left: 760, right: 760 } } },
        children: [
          headerTable,
          pText('Según el Decreto Nº 170/2010, y reconociendo el rol fundamental de la familia en el proceso educativo, se entregan los resultados de la evaluación de su pupilo/a.', {
            italic: true,
            size: 18,
            spaceBefore: 100,
            spaceAfter: 100,
          }),
          tEst,
          new Paragraph({ spacing: { before: 80 } }),
          tProf,
          new Paragraph({ spacing: { before: 80 } }),
          tRec,
          new Paragraph({ spacing: { before: 80 } }),
          tResultados,
          new Paragraph({ spacing: { before: 80 } }),
          tAmbitos,
          new Paragraph({ spacing: { before: 80 } }),
          makeBox(
            'TRABAJO COLABORATIVO Y APOYOS EDUCATIVOS PARA LA INCLUSIÓN DEL NIÑO, NIÑA O ESTUDIANTE (en sala de clases, en sala de recursos, en la participación en la comunidad educativa, articulación entre profesionales y estamentos, entre otras acciones)',
            fam?.trabajoColaborativo || ''
          ),
          new Paragraph({ spacing: { before: 80 } }),
          makeBox(
            'DESCRIPCIÓN DE LOS APOYOS QUE EL/LA ESTUDIANTE REQUIERE RECIBIR EN EL HOGAR (autoestima, resguardo de una asistencia regular a clases, apoyo escolar en el hogar, apoyo afectivo, desarrollo de hábitos -escolares, de higiene, actitud y compromiso de participación, asistencia a controles de salud u otras atenciones en redes externas, etc.)',
            fam?.apoyosHogar || ''
          ),
          new Paragraph({ spacing: { before: 80 } }),
          makeBox('ACUERDOS Y COMPROMISOS DE LA ESCUELA Y DE LA FAMILIA', fam?.acuerdosCompromisos || ''),
          new Paragraph({ spacing: { before: 80 } }),
          makeBox('FECHAS EN QUE SE EVALUARÁN LOS AVANCES Y LOGROS (solo consignar las fechas determinadas por el establecimiento)', fechasTxt),
          new Paragraph({ spacing: { before: 100 } }),
          tFirmas,
          pText('Modalidad de Educación Especial  |  INFORME PARA LA FAMILIA  |  FORMATOS MINISTERIALES OBLIGATORIOS PARA LOS PROCESOS DE EVALUACIÓN Y REEVALUACIÓN DE INGRESO Y EGRESO', {
            italic: true,
            size: 14,
            color: '64748B',
            align: AlignmentType.CENTER,
            spaceBefore: 120,
            spaceAfter: 80,
          }),
          await docxQrFooter(codigo, `Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

// ============================================================================
// 3. FORMULARIOS ÚNICOS DE REEVALUACIÓN OFICIALES (11 FU MINEDUC EXACTOS)
// ============================================================================
function renderFuCellParagraphs(
  cell: FuCellDef,
  savedValues: Record<string, string>,
  savedCheckboxes: Record<string, boolean>,
  ctx: AutoFillContext
): Paragraph[] {
  const out: Paragraph[] = [];
  const isDarkBanner = cell.fill === '4C94D8' || cell.fill === '9BBB59' || cell.fill === '92D050';
  const textColor = isDarkBanner ? 'FFFFFF' : '111827';
  const align =
    cell.align === 'center'
      ? AlignmentType.CENTER
      : cell.align === 'right'
      ? AlignmentType.RIGHT
      : AlignmentType.LEFT;

  if (cell.kind === 'banner') {
    if (cell.autoFill === 'estudiante.rut') {
      const rutVal = savedValues[cell.fieldKey || ''] || resolveAutoFillValue('estudiante.rut', ctx);
      out.push(pText(`${cell.text} ${rutVal}`.trim(), { bold: true, size: 17, color: textColor, align }));
    } else if (cell.checkboxes && cell.checkboxes.length > 0) {
      const checksTxt = cell.checkboxes
        .map((cb) => `${(savedCheckboxes[cb.key] ?? cb.defaultChecked) ? '☑' : '☐'} ${cb.label}`)
        .join('   ');
      const cleanBase = cell.text.split('☐')[0].trim();
      out.push(pText(`${cleanBase}  ${checksTxt}`.trim(), { bold: true, size: 17, color: textColor, align }));
    } else {
      out.push(pText(cell.text, { bold: true, size: isDarkBanner ? 19 : 17, color: textColor, align }));
    }
    return out;
  }

  if (cell.kind === 'label') {
    out.push(pText(cell.text, { bold: cell.bold, size: 16, color: '1F2937', align }));
    return out;
  }

  if (cell.kind === 'input') {
    if (cell.autoFill === 'profesional.firma') {
      return firmaParagraphs(ctx.responsable.firmaArchivo, savedValues[cell.fieldKey || ''] || ctx.responsable.nombre, ctx.responsable.registro);
    }
    const val = (cell.fieldKey && savedValues[cell.fieldKey]) || resolveAutoFillValue(cell.autoFill, ctx) || '';
    out.push(pText(val || ' ', { size: 17, color: '111827', align }));
    return out;
  }

  if (cell.kind === 'prompt_input') {
    const val = (cell.fieldKey && savedValues[cell.fieldKey]) || resolveAutoFillValue(cell.autoFill, ctx) || '';
    out.push(pText(cell.text, { bold: true, size: 16, color: '1E293B', align }));
    if (val) {
      out.push(pText(val, { size: 17, color: '111827', spaceBefore: 30 }));
    }
    return out;
  }

  // checkbox_only or prompt_checkbox
  if (cell.checkboxes && cell.checkboxes.length > 0) {
    const headerLine = cell.text.split('☐')[0].trim();
    if (headerLine && cell.checkboxes.some((c) => c.label !== headerLine)) {
      out.push(pText(headerLine, { bold: true, size: 16, color: '1E293B' }));
    }
    const items = cell.checkboxes.map((cb) => {
      const checked = savedCheckboxes[cb.key] ?? Boolean(cb.defaultChecked);
      return `${checked ? '☑' : '☐'}${cb.label ? ` ${cb.label}` : ''}`;
    });
    // Pack into lines neatly
    out.push(pText(items.join('    '), { size: 16, color: '111827', align }));
    if (cell.kind === 'prompt_checkbox' && cell.fieldKey && savedValues[cell.fieldKey]) {
      out.push(pText(`Detalle: ${savedValues[cell.fieldKey]}`, { italic: true, size: 16, color: '1E293B', spaceBefore: 20 }));
    }
    return out;
  }

  out.push(pText(cell.text, { size: 16 }));
  return out;
}

export async function generarDocxFuReevaluacion(
  exp: ExpedienteCompleto,
  codigoFuOverride?: CodigoDiagnosticoD170
): Promise<Buffer> {
  const fu = exp.formularioReevaluacion;
  const codigoFu = codigoFuOverride || fu?.tipoFormulario || exp.codigoDiagnostico;
  const esquema = FU_OFICIALES_DATA[codigoFu] || FU_OFICIALES_DATA[exp.codigoDiagnostico];
  const codigoVerif = fu?.codigoVerificacion || `FUR-${exp.id}`;
  const logo = loadLogoBuffer('mineduc_fu.png') || loadLogoBuffer('mineduc_2026.jpg');
  const ctx = buildAutoFillContext(exp);

  const seccionesJson = (fu?.seccionesJson as Record<string, unknown>) || {};
  const oficiales =
    (seccionesJson.formulariosOficiales as Record<
      string,
      { values?: Record<string, string>; checkboxes?: Record<string, boolean> }
    >) || {};
  const saved = oficiales[codigoFu] || {};
  const savedValues = saved.values || {};
  const savedCheckboxes = saved.checkboxes || {};

  const primaryHex = esquema.palette.primary.replace('#', '');

  const headerTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.SINGLE, size: 10, color: primaryHex },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 18, type: WidthType.PERCENTAGE },
            children: logo
              ? [new Paragraph({ children: [new ImageRun({ data: logo, transformation: { width: 72, height: 67 }, type: 'png' })] })]
              : [pText('MINEDUC\nGobierno de Chile', { bold: true, size: 16, color: primaryHex })],
          }),
          new TableCell({
            width: { size: 82, type: WidthType.PERCENTAGE },
            children: [
              pText(esquema.subtituloNormativo, { italic: true, size: 17, color: '334155', align: AlignmentType.RIGHT }),
              pText(esquema.tituloOficial, { bold: true, size: 22, color: primaryHex, align: AlignmentType.RIGHT, spaceBefore: 30 }),
              pText(`Establecimiento: ${exp.establecimiento.nombre} (RBD ${exp.establecimiento.rbd || exp.establecimiento.codigo})`, {
                size: 16,
                color: '475569',
                align: AlignmentType.RIGHT,
              }),
            ],
          }),
        ],
      }),
    ],
  });

  const children: (Paragraph | Table)[] = [headerTable];
  for (const line of esquema.intro) {
    children.push(pText(line, { size: 16, italic: true, color: '334155', spaceBefore: 80, spaceAfter: 60 }));
  }

  for (const tbl of esquema.tables) {
    const docRows = tbl.rows.map(
      (row) =>
        new TableRow({
          children: row.map((cell) =>
            makeCell(
              cell.vMerge === 'continue' ? [] : renderFuCellParagraphs(cell, savedValues, savedCheckboxes, ctx),
              {
                widthPct: cell.widthPct,
                fill: cell.fill,
                vMerge: cell.vMerge || undefined,
                margins: 55,
              }
            )
          ),
        })
    );
    children.push(new Paragraph({ spacing: { before: 70, after: 0 } }));
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: docRows,
      })
    );
  }

  children.push(
    pText(esquema.footerLegal, {
      bold: true,
      size: 14,
      color: '475569',
      align: AlignmentType.CENTER,
      spaceBefore: 140,
      spaceAfter: 90,
    })
  );
  children.push(await docxQrFooter(codigoVerif, `Formulario Único Oficial (${codigoFu}) — ${exp.estudiante.nombreIdentidad}`));

  const doc = new Document({
    sections: [
      {
        properties: { page: { margin: { top: 640, bottom: 640, left: 680, right: 680 } } },
        children,
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
