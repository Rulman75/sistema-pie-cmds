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
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { Prisma } from '@prisma/client';
import { formatRut } from '../lib/auth';

export type ExpedienteFase3 = Prisma.ExpedienteAnualGetPayload<{
  include: {
    estudiante: true;
    establecimiento: true;
    planApoyoIndividual: true;
    planAdecuacionCurricular: true;
  };
}>;

const PUBLIC_URL = process.env.PUBLIC_APP_URL || 'https://pie.cmds.cl';

function fmtDate(d?: Date | string | null): string {
  if (!d) return '—';
  const date = typeof d === 'string' ? new Date(d) : d;
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString('es-CL');
}

function headingBox(texto: string): Paragraph {
  return new Paragraph({
    spacing: { before: 200, after: 90 },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: '1E3A8A' },
    children: [new TextRun({ text: `  ${texto}`, bold: true, color: 'FFFFFF', size: 21, font: 'Calibri' })],
  });
}

function bodyPara(texto: string): Paragraph {
  return new Paragraph({
    spacing: { after: 90 },
    children: [new TextRun({ text: texto || 'Sin registro.', size: 19, font: 'Calibri' })],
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

async function docxHeader(titulo: string, subtitulo: string, codigo: string): Promise<Table> {
  const qr = await QRCode.toBuffer(`${PUBLIC_URL}/verificar/${codigo}`, { width: 100, margin: 1 });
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
              new Paragraph({ children: [new TextRun({ text: 'CMDS ANTOFAGASTA — PROGRAMA DE INTEGRACIÓN ESCOLAR (PIE)', bold: true, size: 16, color: '475569' })] }),
              new Paragraph({ spacing: { before: 40 }, children: [new TextRun({ text: titulo, bold: true, size: 25, color: '0F172A' })] }),
              new Paragraph({ children: [new TextRun({ text: subtitulo, italics: true, size: 18, color: '334155' })] }),
              new Paragraph({ spacing: { before: 30 }, children: [new TextRun({ text: `Código de Trazabilidad CMDS: ${codigo}`, size: 16, color: '1D4ED8' })] }),
            ],
          }),
          new TableCell({
            width: { size: 20, type: WidthType.PERCENTAGE },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new ImageRun({ data: qr, transformation: { width: 70, height: 70 }, type: 'png' })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function generarDocxPai(exp: ExpedienteFase3): Promise<Buffer> {
  const pai = exp.planApoyoIndividual;
  const codigo = pai?.codigoVerificacion || `PAI-${exp.id}`;
  const dua = (pai?.estrategiasDuaJson as Record<string, string>) || {};
  const especialistas = (pai?.apoyosEspecialistasJson as { especialidad?: string; profesional?: string; horasSemanales?: string; modalidad?: string; objetivos?: string }[]) || [];
  const seg = (pai?.seguimientoTrimestralJson as { periodo?: string; fecha?: string; nivelAvance?: string; observaciones?: string }[]) || [];

  const doc = new Document({
    sections: [
      {
        children: [
          await docxHeader('PLAN DE APOYO INDIVIDUAL (PAI) 2026', 'Estrategias DUA y Organización de Apoyos Multidisciplinarios — Decreto 170 / 83', codigo),
          headingBox('I. IDENTIFICACIÓN DEL ESTUDIANTE'),
          kvTable([
            ['Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`],
            ['Estudiante / RUT', `${exp.estudiante.nombreIdentidad} | ${formatRut(exp.estudiante.rutOipe)}`],
            ['Curso / Año Escolar', `${exp.cursoNivel} — ${exp.anioEscolar}`],
            ['Diagnóstico (NEE)', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`],
            ['Fecha Elaboración / Revisión', `${fmtDate(pai?.fechaElaboracion)} / ${fmtDate(pai?.fechaRevision)}`],
          ]),
          headingBox('II. FORTALEZAS Y BARRERAS PARA EL APRENDIZAJE Y LA PARTICIPACIÓN'),
          bodyPara(`Fortalezas e intereses: ${pai?.fortalezasEstudiante || '—'}`),
          bodyPara(`Barreras identificadas: ${pai?.barrerasAprendizaje || '—'}`),
          headingBox('III. ESTRATEGIAS DE DISEÑO UNIVERSAL DE APRENDIZAJE (DUA)'),
          kvTable([
            ['Múltiples medios de Representación', dua.representacion || '—'],
            ['Múltiples medios de Acción y Expresión', dua.expresion || '—'],
            ['Múltiples medios de Compromiso / Motivación', dua.compromiso || '—'],
            ['Apoyos en Aula Común (Co-docencia)', pai?.apoyosAulaComun || '—'],
            ['Apoyos en Aula de Recursos', pai?.apoyosAulaRecursos || '—'],
          ]),
          headingBox('IV. ORGANIZACIÓN DE APOYOS POR ESPECIALISTA'),
          kvTable(
            especialistas.length > 0
              ? especialistas.map((e) => [
                  `${e.especialidad || 'Especialista'} (${e.horasSemanales || '—'} hrs/sem — ${e.modalidad || '—'})`,
                  `${e.profesional || ''} | Objetivos: ${e.objetivos || '—'}`,
                ])
              : [['Equipo PIE', 'Sin apoyos detallados registrados aún.']]
          ),
          headingBox('V. SEGUIMIENTO DE AVANCES'),
          kvTable(
            seg.length > 0
              ? seg.map((s) => [`${s.periodo || 'Período'} (${s.fecha || '—'})`, `Avance: ${s.nivelAvance || '—'} — ${s.observaciones || ''}`])
              : [['Seguimiento', 'Sin hitos de seguimiento registrados aún.']]
          ),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

export async function generarDocxPaci(exp: ExpedienteFase3): Promise<Buffer> {
  const paci = exp.planAdecuacionCurricular;
  const codigo = paci?.codigoVerificacion || `PACI-${exp.id}`;
  const acceso = (paci?.criteriosAccesoJson as Record<string, string>) || {};
  const oas = (paci?.asignaturasOaJson as { asignatura?: string; oaOriginal?: string; oaAdecuado?: string; tipoAjuste?: string; estrategias?: string; evaluacion?: string; logro?: string }[]) || [];

  const doc = new Document({
    sections: [
      {
        children: [
          await docxHeader('PLAN DE ADECUACIÓN CURRICULAR INDIVIDUAL (PACI) 2026', 'Decreto Exento N° 83/2015 — Criterios y Orientaciones de Adecuación Curricular', codigo),
          headingBox('I. IDENTIFICACIÓN Y TIPO DE ADECUACIÓN'),
          kvTable([
            ['Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`],
            ['Estudiante / RUT', `${exp.estudiante.nombreIdentidad} | ${formatRut(exp.estudiante.rutOipe)}`],
            ['Curso / Diagnóstico', `${exp.cursoNivel} | ${exp.diagnosticoSinSiglas} (${exp.tipoNee})`],
            ['Tipo de Adecuación Curricular', paci?.tipoAdecuacion || 'ACCESO'],
            ['Fecha de Elaboración', fmtDate(paci?.fechaElaboracion)],
          ]),
          headingBox('II. ADECUACIONES CURRICULARES DE ACCESO (DECRETO 83)'),
          kvTable([
            ['Presentación de la información', acceso.presentacion || '—'],
            ['Formas de respuesta', acceso.respuesta || '—'],
            ['Entorno (espacios, ubicación, apoyos)', acceso.entorno || '—'],
            ['Organización del tiempo y horario', acceso.tiempoHorario || '—'],
          ]),
          headingBox('III. ADECUACIONES EN LOS OBJETIVOS DE APRENDIZAJE (OA)'),
          kvTable(
            oas.length > 0
              ? oas.map((o) => [
                  `${o.asignatura || 'Asignatura'} (${o.tipoAjuste || 'Graduación'})`,
                  `OA Base: ${o.oaOriginal || '—'}\nOA Adecuado: ${o.oaAdecuado || '—'}\nEstrategias: ${o.estrategias || '—'} | Evaluación: ${o.evaluacion || '—'} | Logro: ${o.logro || 'En curso'}`,
                ])
              : [['Objetivos de Aprendizaje', 'No se registran adecuaciones de OA (solo adecuaciones de acceso).']]
          ),
          headingBox('IV. CRITERIOS DE PROMOCIÓN Y PARTICIPACIÓN DE LA FAMILIA'),
          bodyPara(`Criterios de evaluación y promoción: ${paci?.criteriosPromocion || '—'}`),
          bodyPara(`Participación y acuerdos con la familia: ${paci?.participacionFamilia || '—'}`),
        ],
      },
    ],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}

function buildPdf(render: (doc: PDFKit.PDFDocument) => Promise<void>): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'LETTER', margin: 45, bufferPages: true });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    render(doc).then(() => doc.end()).catch(reject);
  });
}

async function pdfHeader(doc: PDFKit.PDFDocument, titulo: string, subtitulo: string, codigo: string) {
  const qr = await QRCode.toBuffer(`${PUBLIC_URL}/verificar/${codigo}`, { width: 90, margin: 1 });
  const topY = doc.y;
  doc.fontSize(8).fillColor('#475569').font('Helvetica-Bold').text('CMDS ANTOFAGASTA — PROGRAMA DE INTEGRACIÓN ESCOLAR (PIE)', 45, topY, { width: 430 });
  doc.moveDown(0.25);
  doc.fontSize(13).fillColor('#0F172A').font('Helvetica-Bold').text(titulo, { width: 430 });
  doc.fontSize(8.5).fillColor('#334155').font('Helvetica-Oblique').text(subtitulo, { width: 430 });
  doc.fontSize(8).fillColor('#1D4ED8').font('Helvetica-Bold').text(`Código de Trazabilidad CMDS: ${codigo}`, { width: 430 });
  doc.image(qr, 490, topY - 4, { width: 70 });
  doc.moveTo(45, topY + 70).lineTo(567, topY + 70).strokeColor('#1E3A8A').lineWidth(1.5).stroke();
  doc.y = topY + 80;
}

function pdfSection(doc: PDFKit.PDFDocument, title: string) {
  if (doc.y > 690) doc.addPage();
  const y = doc.y;
  doc.rect(45, y, 522, 18).fill('#1E3A8A');
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9).text(title, 52, y + 4.5, { width: 508 });
  doc.fillColor('#0F172A').font('Helvetica').fontSize(8.8);
  doc.y = y + 24;
}

function pdfBlock(doc: PDFKit.PDFDocument, label: string, text: string) {
  if (doc.y > 710) doc.addPage();
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#1E3A8A').text(label);
  doc.font('Helvetica').fontSize(8.5).fillColor('#1E293B').text(text || 'Sin registro.');
  doc.moveDown(0.45);
}

export function generarPdfPai(exp: ExpedienteFase3): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const pai = exp.planApoyoIndividual;
    const codigo = pai?.codigoVerificacion || `PAI-${exp.id}`;
    const dua = (pai?.estrategiasDuaJson as Record<string, string>) || {};
    const especialistas = (pai?.apoyosEspecialistasJson as { especialidad?: string; profesional?: string; horasSemanales?: string; modalidad?: string; objetivos?: string }[]) || [];

    await pdfHeader(doc, 'PLAN DE APOYO INDIVIDUAL (PAI) 2026', 'Estrategias DUA y Organización de Apoyos Multidisciplinarios', codigo);
    pdfSection(doc, 'I. IDENTIFICACIÓN');
    pdfBlock(doc, 'Estudiante / Curso / Sede', `${exp.estudiante.nombreIdentidad} (${formatRut(exp.estudiante.rutOipe)}) | ${exp.cursoNivel} | ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
    pdfBlock(doc, 'Diagnóstico', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`);

    pdfSection(doc, 'II. FORTALEZAS, BARRERAS Y ESTRATEGIAS DUA');
    pdfBlock(doc, 'Fortalezas e intereses', pai?.fortalezasEstudiante || '');
    pdfBlock(doc, 'Barreras para el aprendizaje', pai?.barrerasAprendizaje || '');
    pdfBlock(doc, 'DUA — Representación', dua.representacion || '');
    pdfBlock(doc, 'DUA — Acción y Expresión', dua.expresion || '');
    pdfBlock(doc, 'DUA — Compromiso', dua.compromiso || '');
    pdfBlock(doc, 'Apoyos Aula Común / Recursos', `Aula Común: ${pai?.apoyosAulaComun || '—'}\nAula de Recursos: ${pai?.apoyosAulaRecursos || '—'}`);

    pdfSection(doc, 'III. APOYOS POR ESPECIALISTA');
    if (especialistas.length === 0) {
      pdfBlock(doc, 'Especialistas', 'Sin registros.');
    } else {
      for (const e of especialistas) {
        pdfBlock(doc, `${e.especialidad || 'Especialista'} — ${e.profesional || ''} (${e.horasSemanales || '—'} hrs/sem, ${e.modalidad || '—'})`, e.objetivos || '');
      }
    }
  });
}

export function generarPdfPaci(exp: ExpedienteFase3): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const paci = exp.planAdecuacionCurricular;
    const codigo = paci?.codigoVerificacion || `PACI-${exp.id}`;
    const acceso = (paci?.criteriosAccesoJson as Record<string, string>) || {};
    const oas = (paci?.asignaturasOaJson as { asignatura?: string; oaOriginal?: string; oaAdecuado?: string; tipoAjuste?: string; estrategias?: string; evaluacion?: string; logro?: string }[]) || [];

    await pdfHeader(doc, 'PLAN DE ADECUACIÓN CURRICULAR INDIVIDUAL (PACI) 2026', 'Decreto Exento N° 83/2015 — MINEDUC', codigo);
    pdfSection(doc, 'I. IDENTIFICACIÓN Y TIPO DE ADECUACIÓN');
    pdfBlock(doc, 'Estudiante / Curso / Sede', `${exp.estudiante.nombreIdentidad} (${formatRut(exp.estudiante.rutOipe)}) | ${exp.cursoNivel} | ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
    pdfBlock(doc, 'Tipo de Adecuación', `${paci?.tipoAdecuacion || 'ACCESO'} — Fecha: ${fmtDate(paci?.fechaElaboracion)}`);

    pdfSection(doc, 'II. ADECUACIONES DE ACCESO');
    pdfBlock(doc, 'Presentación de la información', acceso.presentacion || '');
    pdfBlock(doc, 'Formas de respuesta', acceso.respuesta || '');
    pdfBlock(doc, 'Entorno', acceso.entorno || '');
    pdfBlock(doc, 'Organización del tiempo y horario', acceso.tiempoHorario || '');

    pdfSection(doc, 'III. ADECUACIÓN DE OBJETIVOS DE APRENDIZAJE (OA)');
    if (oas.length === 0) {
      pdfBlock(doc, 'OA', 'Sin adecuaciones de OA registradas.');
    } else {
      for (const o of oas) {
        pdfBlock(
          doc,
          `${o.asignatura || 'Asignatura'} (${o.tipoAjuste || 'Graduación'}) — Logro: ${o.logro || 'En curso'}`,
          `OA Base: ${o.oaOriginal || '—'}\nOA Adecuado: ${o.oaAdecuado || '—'}\nEstrategias: ${o.estrategias || '—'} | Evaluación: ${o.evaluacion || '—'}`
        );
      }
    }

    pdfSection(doc, 'IV. CRITERIOS DE PROMOCIÓN Y FAMILIA');
    pdfBlock(doc, 'Criterios de promoción', paci?.criteriosPromocion || '');
    pdfBlock(doc, 'Participación de la familia', paci?.participacionFamilia || '');
  });
}
