import PDFDocument from 'pdfkit';
import { CodigoDiagnosticoD170 } from '@prisma/client';
import { formatRut } from '../lib/auth';
import { loadFirmaBuffer, loadLogoBuffer } from '../lib/assets';
import { AutoFillContext, buildAutoFillContext, ExpedienteExportable, fmtDateCl, resolveAutoFillValue } from '../lib/autoFill';
import { pdfQrFooter } from '../lib/qrFooter';
import { PAUTA_PEDAGOGICA_INDICADORES, PAUTA_SOCIAL_INDICADORES } from '../data/catalogosPie';
import { FU_OFICIALES_DATA, FuCellDef } from '../data/fuOficialesData';

function buildPdf(render: (doc: PDFKit.PDFDocument) => Promise<void>): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'LETTER', margin: 40, bufferPages: true });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    render(doc)
      .then(() => doc.end())
      .catch(reject);
  });
}

const PAGE_LEFT = 40;
const FULL_WIDTH = 532; // 612 - 80

interface PdfCellSpec {
  width: number;
  text: string;
  subText?: string;
  fill?: string | null;
  textColor?: string;
  bold?: boolean;
  italic?: boolean;
  fontSize?: number;
  align?: 'left' | 'center' | 'right';
  minHeight?: number;
  firmaBuffer?: Buffer | null;
}

function measureCellHeight(doc: PDFKit.PDFDocument, c: PdfCellSpec): number {
  const padY = 5;
  const padX = 5;
  const w = Math.max(20, c.width - padX * 2);
  let h = padY * 2;
  const fs = c.fontSize ?? 8;
  doc.font(c.bold ? 'Helvetica-Bold' : c.italic ? 'Helvetica-Oblique' : 'Helvetica').fontSize(fs);
  if (c.text) {
    h += doc.heightOfString(c.text, { width: w, lineGap: 1.5 });
  }
  if (c.subText) {
    doc.font('Helvetica').fontSize(fs);
    h += 2 + doc.heightOfString(c.subText, { width: w, lineGap: 1.5 });
  }
  if (c.firmaBuffer) {
    h += 38;
  }
  return Math.max(h, c.minHeight ?? 18);
}

function drawRowCells(doc: PDFKit.PDFDocument, cells: PdfCellSpec[]) {
  const rowH = Math.max(...cells.map((c) => measureCellHeight(doc, c)));
  const bottomLimit = doc.page.height - doc.page.margins.bottom - 14;
  if (doc.y + rowH > bottomLimit) {
    doc.addPage();
  }
  const startY = doc.y;
  let x = PAGE_LEFT;

  for (const c of cells) {
    if (c.fill) {
      doc.rect(x, startY, c.width, rowH).fillAndStroke(c.fill, '#475569');
    } else {
      doc.rect(x, startY, c.width, rowH).strokeColor('#475569').lineWidth(0.6).stroke();
    }

    const padX = 5;
    let curY = startY + 5;
    const textW = Math.max(20, c.width - padX * 2);
    const fs = c.fontSize ?? 8;

    if (c.firmaBuffer) {
      try {
        doc.image(c.firmaBuffer, x + Math.max(padX, (c.width - 96) / 2), curY, { fit: [96, 32] });
      } catch {
        // ignore unsupported image decode
      }
      curY += 34;
    }

    if (c.text) {
      doc
        .font(c.bold ? 'Helvetica-Bold' : c.italic ? 'Helvetica-Oblique' : 'Helvetica')
        .fontSize(fs)
        .fillColor(c.textColor || '#111827')
        .text(c.text, x + padX, curY, { width: textW, align: c.align || 'left', lineGap: 1.5 });
      curY = doc.y + 2;
    }

    if (c.subText) {
      doc
        .font('Helvetica')
        .fontSize(fs)
        .fillColor('#1F2937')
        .text(c.subText, x + padX, curY, { width: textW, align: c.align || 'left', lineGap: 1.5 });
    }

    x += c.width;
  }
  doc.y = startY + rowH;
}

function drawMinHeader(
  doc: PDFKit.PDFDocument,
  logoFile: 'mineduc_2026.jpg' | 'mineduc_fu.png',
  topLine: string,
  title: string,
  subLine: string,
  accentColor: string
) {
  const logo = loadLogoBuffer(logoFile) || loadLogoBuffer('mineduc_2026.jpg');
  const startY = doc.y;
  if (logo) {
    try {
      doc.image(logo, PAGE_LEFT, startY, { fit: [78, 60] });
    } catch {
      // ignore image error
    }
  }
  const textX = PAGE_LEFT + 88;
  const textW = FULL_WIDTH - 88;
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(accentColor).text(topLine, textX, startY + 2, { width: textW, align: 'right' });
  doc.font('Helvetica-Bold').fontSize(12.5).fillColor(accentColor).text(title, textX, startY + 15, { width: textW, align: 'right' });
  doc.font('Helvetica-Oblique').fontSize(8).fillColor('#475569').text(subLine, textX, doc.y + 2, { width: textW, align: 'right' });
  const lineY = Math.max(startY + 62, doc.y + 6);
  doc.moveTo(PAGE_LEFT, lineY).lineTo(PAGE_LEFT + FULL_WIDTH, lineY).strokeColor(accentColor).lineWidth(1.5).stroke();
  doc.y = lineY + 8;
}

// ============================================================================
// 1. INFORME DE EVALUACIÓN PSICOPEDAGÓGICA 2026 (Formato Oficial #E7F7E1)
// ============================================================================
export function generarPdfPsicopedagogico(exp: ExpedienteExportable): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const psico = exp.informePsicopedagogico;
    const codigo = psico?.codigoVerificacion || `PSI-${exp.id}`;
    const instrumentos = (psico?.instrumentosAplicados as { nombre?: string; fecha?: string; resultado?: string }[]) || [];
    const analisis = (psico?.analisisJson as Record<string, string>) || {};
    const sintesis = (psico?.sintesisJson as Record<string, string>) || {};
    const sugerencias = (psico?.sugerenciasJson as Record<string, string>) || {};
    const pautaPed = (psico?.pautaPedagogicaJson as Record<string, string>) || {};
    const pautaSoc = (psico?.pautaSocialJson as Record<string, string>) || {};
    const ctx = buildAutoFillContext(exp);

    const mint = '#E7F7E1';
    const navy = '#0F4761';

    drawMinHeader(
      doc,
      'mineduc_2026.jpg',
      'Decreto 170/2010 — Evaluación Diagnóstica Integral de Necesidades Educativas Especiales',
      'INFORME DE EVALUACIÓN PSICOPEDAGÓGICA (Detección de NEE)',
      `Establecimiento: ${exp.establecimiento.nombre} (RBD ${exp.establecimiento.rbd || exp.establecimiento.codigo})`,
      navy
    );

    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'IDENTIFICACIÓN', fill: mint, textColor: navy, bold: true, fontSize: 9 }]);
    const identRows: [string, string][] = [
      ['NOMBRE DE IDENTIDAD ESTUDIANTE', exp.estudiante.nombreIdentidad],
      ['NOMBRE SOCIAL DEL ESTUDIANTE', exp.estudiante.nombreSocial || '—'],
      ['FECHA DE NACIMIENTO', fmtDateCl(exp.estudiante.fechaNacimiento)],
      ['EDAD', resolveAutoFillValue('estudiante.edad', ctx) || '—'],
      ['ESTABLECIMIENTO', `${exp.establecimiento.nombre} (RBD ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
      ['CURSO/NIVEL', `${exp.cursoNivel} — Año ${exp.anioEscolar}`],
      ['DIAGNÓSTICO', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`],
      ['FECHA DE EMISIÓN DE DIAGNÓSTICO', fmtDateCl(exp.fechaEmisionDiagnostico)],
      ['FECHA DEL INFORME', fmtDateCl(psico?.fechaInforme)],
    ];
    for (const [lbl, val] of identRows) {
      drawRowCells(doc, [
        { width: 195, text: lbl, fill: '#F8FAFC', bold: true, fontSize: 7.5 },
        { width: FULL_WIDTH - 195, text: val || '—', fontSize: 8 },
      ]);
    }

    doc.moveDown(0.5);
    const isIng = psico?.motivo === 'INGRESO';
    const isReev = psico?.motivo === 'REEVALUACION' || !psico?.motivo;
    const isOtro = psico?.motivo === 'OTRO';
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'MOTIVO DE EVALUACIÓN PSICOPEDAGÓGICA', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [
      { width: 135, text: `${isIng ? '[X]' : '[ ]'} INGRESO`, bold: true, fontSize: 8 },
      { width: 165, text: `${isReev ? '[X]' : '[ ]'} REEVALUACIÓN`, bold: true, fontSize: 8 },
      { width: FULL_WIDTH - 300, text: `${isOtro ? '[X]' : '[ ]'} OTRO: ${psico?.motivoOtroDetalle || ''}`, bold: true, fontSize: 8 },
    ]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'INSTRUMENTOS APLICADOS', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [
      {
        width: FULL_WIDTH,
        text:
          instrumentos.length > 0
            ? instrumentos.map((i) => `• ${i.nombre || 'Instrumento'} (${i.fecha || 's/f'}): ${i.resultado || 'Sin detalle'}`).join('\n')
            : 'Sin instrumentos registrados.',
        fontSize: 8,
      },
    ]);

    doc.moveDown(0.5);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'ANTECEDENTES RELEVANTES SOBRE LA HISTORIA ESCOLAR', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: psico?.historiaEscolar || 'Sin registro.', fontSize: 8, minHeight: 28 }]);

    doc.moveDown(0.5);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS (incorporar análisis cuantitativo de ser necesario)', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'a) Habilidades Cognitivas y Comunicativas', subText: analisis.cognitivasComunicativas || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje', subText: analisis.socioemocionales || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'c) Habilidades Motoras, de Autonomía y Sensoriales', subText: analisis.motorasAutonomia || 'Sin registro.', bold: true, fontSize: 8 }]);

    doc.moveDown(0.5);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'SÍNTESIS (Fortalezas, Desafíos, Progresos, Contexto, Recomendaciones, Estrategias)', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'a) Habilidades Cognitivas y Comunicativas', subText: sintesis.cognitivasComunicativas || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje', subText: sintesis.socioemocionales || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'c) Habilidades Motoras, de Autonomía y Sensoriales', subText: sintesis.motorasAutonomia || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'Conclusión', subText: psico?.conclusion || 'Sin registro.', bold: true, fontSize: 8 }]);

    doc.moveDown(0.5);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'SUGERENCIAS', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: '1.- Al establecimiento educacional', subText: sugerencias.establecimiento || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: '2.- Al equipo de aula', subText: sugerencias.equipoAula || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: '3.- Al estudiante', subText: sugerencias.estudiante || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: '4.- A la familia', subText: sugerencias.familia || 'Sin registro.', bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: '5.- Otros', subText: sugerencias.otros || 'Sin registro.', bold: true, fontSize: 8 }]);

    doc.moveDown(0.5);
    const esp = psico?.especialista;
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: 175, text: 'Nombre completo', fill: '#F8FAFC', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: esp?.nombreIdentidad || '—', fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'RUT', fill: '#F8FAFC', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: esp?.rut ? formatRut(esp.rut) : '—', fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'Profesión', fill: '#F8FAFC', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: esp?.profesionTitulo || esp?.especialidad || '—', fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'N° de registro', fill: '#F8FAFC', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: esp?.numeroRegistroMineduc || '—', fontSize: 8 }]);
    drawRowCells(doc, [
      { width: 175, text: 'Firma y Timbre', fill: '#F8FAFC', bold: true, fontSize: 8 },
      {
        width: FULL_WIDTH - 175,
        text: esp?.nombreIdentidad || '______________________________',
        firmaBuffer: loadFirmaBuffer(esp?.firmaImagenArchivo),
        align: 'center',
        fontSize: 8,
        minHeight: 42,
      },
    ]);

    // PÁGINA NUEVA: PAUTA DOCENTE DE AULA (#E7F7E1)
    doc.addPage();
    doc.font('Helvetica-Bold').fontSize(10).fillColor(navy).text('PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA DEL ESTUDIANTE EN EL CONTEXTO ESCOLAR', PAGE_LEFT, doc.y, { width: FULL_WIDTH, align: 'center' });
    doc.moveDown(0.5);

    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'IDENTIFICACIÓN', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [{ width: 175, text: 'NOMBRE ESTUDIANTE', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: exp.estudiante.nombreIdentidad, fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'CURSO', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: exp.cursoNivel, fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'FECHA DE APLICACIÓN', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: fmtDateCl(psico?.fechaPautaDocente), fontSize: 8 }]);

    doc.moveDown(0.4);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'Escala de logro para indicadores', fill: mint, textColor: navy, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [
      { width: 140, text: '1.- En inicio: aún no cumple de forma independiente.', fill: mint, fontSize: 7 },
      { width: 145, text: '2.- En desarrollo: cumple en algunas ocasiones.', fill: mint, fontSize: 7 },
      { width: 145, text: '3.- Logrado: cumple constante y autónomamente.', fill: mint, fontSize: 7 },
      { width: FULL_WIDTH - 430, text: 'N/O: No Observado', fill: mint, fontSize: 7, align: 'center' },
    ]);

    const indW = FULL_WIDTH - 120;
    const drawPautaSection = (title: string, items: { id: string; texto: string }[], values: Record<string, string>) => {
      drawRowCells(doc, [
        { width: indW, text: title, fill: mint, textColor: navy, bold: true, fontSize: 8 },
        { width: 30, text: '1', fill: mint, bold: true, fontSize: 8, align: 'center' },
        { width: 30, text: '2', fill: mint, bold: true, fontSize: 8, align: 'center' },
        { width: 30, text: '3', fill: mint, bold: true, fontSize: 8, align: 'center' },
        { width: 30, text: 'N/O', fill: mint, bold: true, fontSize: 8, align: 'center' },
      ]);
      items.forEach((it, idx) => {
        const v = values[it.id] || '';
        drawRowCells(doc, [
          { width: indW, text: `${idx + 1}. ${it.texto}`, fontSize: 7.3 },
          { width: 30, text: v === '1' ? 'X' : '', bold: true, fontSize: 8.5, align: 'center' },
          { width: 30, text: v === '2' ? 'X' : '', bold: true, fontSize: 8.5, align: 'center' },
          { width: 30, text: v === '3' ? 'X' : '', bold: true, fontSize: 8.5, align: 'center' },
          { width: 30, text: v === 'NO' ? 'X' : '', bold: true, fontSize: 8.5, align: 'center' },
        ]);
      });
    };

    drawPautaSection('Antecedentes pedagógicos', PAUTA_PEDAGOGICA_INDICADORES, pautaPed);
    drawPautaSection('Antecedentes sociales y comunicativos', PAUTA_SOCIAL_INDICADORES, pautaSoc);

    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'OBSERVACIONES DEL DOCENTE DE AULA', fill: mint, textColor: navy, bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: psico?.observacionesDocente || 'Sin observaciones adicionales.', fontSize: 8 }]);

    doc.moveDown(0.4);
    const docAula = psico?.docenteAula;
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'IDENTIFICACIÓN DEL DOCENTE DE AULA REGULAR QUE EMITE EL INFORME', fill: mint, textColor: navy, bold: true, fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'Nombre completo', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: docAula?.nombreIdentidad || '—', fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'RUT', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: docAula?.rut ? formatRut(docAula.rut) : '—', fontSize: 8 }]);
    drawRowCells(doc, [{ width: 175, text: 'Profesión', bold: true, fontSize: 8 }, { width: FULL_WIDTH - 175, text: docAula?.profesionTitulo || 'Docente de Aula Regular', fontSize: 8 }]);
    drawRowCells(doc, [
      { width: 175, text: 'Firma', bold: true, fontSize: 8 },
      {
        width: FULL_WIDTH - 175,
        text: docAula?.nombreIdentidad || '______________________________',
        firmaBuffer: loadFirmaBuffer(docAula?.firmaImagenArchivo),
        align: 'center',
        fontSize: 8,
        minHeight: 42,
      },
    ]);

    doc.moveDown(0.5);
    doc.font('Helvetica-Oblique').fontSize(7).fillColor('#475569').text(
      'Puede utilizarse el formato ministerial o uno propio que respete su estructura y contenido reflejando las necesidades y evidencias de evaluación de cada estudiante.',
      PAGE_LEFT,
      doc.y,
      { width: FULL_WIDTH, align: 'center' }
    );
    await pdfQrFooter(doc, codigo, `Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
  });
}

// ============================================================================
// 2. INFORME PARA LA FAMILIA 2026 (Formato Oficial MINEDUC #FDE9D9)
// ============================================================================
export function generarPdfFamilia(exp: ExpedienteExportable): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const fam = exp.informeFamilia;
    const codigo = fam?.codigoVerificacion || `FAM-${exp.id}`;
    const rec = (fam?.receptorJson as Record<string, unknown>) || {};
    const ped = (fam?.ambitoPedagogicoJson as Record<string, string>) || {};
    const soc = (fam?.ambitoSocialJson as Record<string, string>) || {};
    const fechasEval = (fam?.fechasEvaluacionJson as { hito?: string; fecha?: string }[]) || [];
    const prof = fam?.profesionalEntrega || exp.informePsicopedagogico?.especialista || exp.equipoAsignado?.[0]?.usuario;
    const ctx = buildAutoFillContext(exp);

    const peach = '#FDE9D9';
    const peachDark = '#F7CAAC';
    const brown = '#7C2D12';

    drawMinHeader(
      doc,
      'mineduc_2026.jpg',
      'PROCESO DE EVALUACIÓN Y DIAGNÓSTICO APOYOS EDUCACIÓN ESPECIAL',
      'INFORME PARA LA FAMILIA',
      'Decreto Supremo N° 170/2010 — Modalidad de Educación Especial',
      brown
    );

    doc.font('Helvetica-Oblique').fontSize(8.5).fillColor('#1F2937').text(
      'Según el Decreto Nº 170/2010, y reconociendo el rol fundamental de la familia en el proceso educativo, se entregan los resultados de la evaluación de su pupilo/a.',
      PAGE_LEFT,
      doc.y,
      { width: FULL_WIDTH }
    );
    doc.moveDown(0.5);

    const kv = (title: string, rows: [string, string][]) => {
      drawRowCells(doc, [{ width: FULL_WIDTH, text: title, fill: peachDark, textColor: brown, bold: true, fontSize: 8.5 }]);
      for (const [k, v] of rows) {
        drawRowCells(doc, [
          { width: 195, text: k, fill: peach, bold: true, fontSize: 7.8 },
          { width: FULL_WIDTH - 195, text: v || '—', fontSize: 8 },
        ]);
      }
      doc.moveDown(0.35);
    };

    kv('IDENTIFICACIÓN DEL ESTUDIANTE', [
      ['Nombre de identidad', exp.estudiante.nombreIdentidad],
      ['RUT / IPE', formatRut(exp.estudiante.rutOipe)],
      ['Nombre social', exp.estudiante.nombreSocial || '—'],
      ['Fecha nacimiento', fmtDateCl(exp.estudiante.fechaNacimiento)],
      ['Edad', resolveAutoFillValue('estudiante.edad', ctx) || '—'],
      ['Curso / Nivel', exp.cursoNivel],
      ['Establecimiento', `${exp.establecimiento.nombre} (RBD ${exp.establecimiento.rbd || exp.establecimiento.codigo})`],
    ]);

    kv('IDENTIFICACIÓN DEL O LA PROFESIONAL DEL ESTABLECIMIENTO EDUCACIONAL QUE ENTREGA LA INFORMACIÓN', [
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
    kv('IDENTIFICACIÓN DE LA PERSONA QUE RECIBE LA INFORMACIÓN', [
      ['Nombre de identidad', String(rec.nombreIdentidad || rec.nombre || '—')],
      ['Rut / Pasaporte', String(rec.rut || '—')],
      ['Nombre social', String(rec.nombreSocial || '—')],
      ['Teléfono', String(rec.telefono || '—')],
      ['E-mail de contacto', String(rec.email || '—')],
      ['Relación con el/la estudiante', String(rec.relacion || 'Apoderado/a')],
    ]);
    drawRowCells(doc, [
      {
        width: FULL_WIDTH,
        text: `${esTitular ? '[X]' : '[ ]'} Apoderado/a titular     ${esSuplente ? '[X]' : '[ ]'} Apoderado/a suplente     ${rec.esSuplentePoderSimple ? '[X]' : '[ ]'} Poder Simple`,
        subText: rec.enPresenciaDe ? `En presencia de: ${String(rec.enPresenciaDe)}` : undefined,
        fill: '#FFF7ED',
        bold: true,
        fontSize: 8,
      },
    ]);

    doc.moveDown(0.4);
    const isIng = fam?.motivo === 'INGRESO';
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'RESULTADOS DE LA EVALUACIÓN', fill: peachDark, textColor: brown, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [
      {
        width: FULL_WIDTH,
        text: `MOTIVO DE LA EVALUACIÓN:    ${isIng ? '[X]' : '[ ]'} Evaluación de Ingreso      ${!isIng ? '[X]' : '[ ]'} Reevaluación Diagnostica Integral`,
        fill: peach,
        bold: true,
        fontSize: 8,
      },
    ]);
    drawRowCells(doc, [
      { width: 372, text: 'INSTRUMENTOS APLICADOS', subText: fam?.instrumentosAplicados || '—', bold: true, fontSize: 7.8 },
      { width: FULL_WIDTH - 372, text: 'Fecha de evaluación (Inf. Psico.)', subText: fmtDateCl(fam?.fechaInformePsico), bold: true, fontSize: 7.5 },
    ]);
    drawRowCells(doc, [
      {
        width: FULL_WIDTH,
        text: 'DIAGNÓSTICO ASOCIADO A NEE POR EL QUE RECIBE SUBVENCIÓN (no utilice siglas)',
        subText: fam?.diagnosticoSinSiglas || exp.diagnosticoSinSiglas,
        fill: peach,
        textColor: brown,
        bold: true,
        fontSize: 8,
      },
    ]);

    doc.moveDown(0.4);
    drawRowCells(doc, [{ width: FULL_WIDTH, text: 'FORTALEZAS Y NECESIDADES DE APOYO IDENTIFICADAS EN CADA ÁMBITO', fill: peachDark, textColor: brown, bold: true, fontSize: 8.5 }]);
    drawRowCells(doc, [
      { width: 112, text: 'ÁMBITO', fill: peach, bold: true, fontSize: 8, align: 'center' },
      { width: 210, text: 'Fortalezas – Logros – Talentos', fill: peach, bold: true, fontSize: 8 },
      { width: FULL_WIDTH - 322, text: 'Necesidades de Apoyo', fill: peach, bold: true, fontSize: 8 },
    ]);
    drawRowCells(doc, [
      { width: 112, text: 'ÁMBITO PEDAGÓGICO', fill: peach, bold: true, fontSize: 7.8 },
      { width: 210, text: ped.fortalezas || '—', fontSize: 8 },
      { width: FULL_WIDTH - 322, text: ped.necesidadesApoyo || '—', fontSize: 8 },
    ]);
    drawRowCells(doc, [
      { width: 112, text: 'ÁMBITO SOCIAL/AFECTIVO', fill: peach, bold: true, fontSize: 7.8 },
      { width: 210, text: soc.fortalezas || '—', fontSize: 8 },
      { width: FULL_WIDTH - 322, text: soc.necesidadesApoyo || '—', fontSize: 8 },
    ]);

    const box = (t: string, body: string) => {
      doc.moveDown(0.35);
      drawRowCells(doc, [{ width: FULL_WIDTH, text: t, fill: peach, textColor: brown, bold: true, fontSize: 7.8 }]);
      drawRowCells(doc, [{ width: FULL_WIDTH, text: body || 'Sin registro.', fontSize: 8 }]);
    };

    box('TRABAJO COLABORATIVO Y APOYOS EDUCATIVOS PARA LA INCLUSIÓN DEL NIÑO, NIÑA O ESTUDIANTE', fam?.trabajoColaborativo || '');
    box('DESCRIPCIÓN DE LOS APOYOS QUE EL/LA ESTUDIANTE REQUIERE RECIBIR EN EL HOGAR', fam?.apoyosHogar || '');
    box('ACUERDOS Y COMPROMISOS DE LA ESCUELA Y DE LA FAMILIA', fam?.acuerdosCompromisos || '');
    box(
      'FECHAS EN QUE SE EVALUARÁN LOS AVANCES Y LOGROS',
      fechasEval.length > 0 ? fechasEval.map((f) => `• ${f.hito || 'Hito'}: ${f.fecha || 'Por definir'}`).join('\n') : 'Sin fechas registradas.'
    );

    doc.moveDown(0.5);
    drawRowCells(doc, [
      {
        width: FULL_WIDTH / 2,
        text: `${prof?.nombreIdentidad || '__________________________'}\nFirma y timbre responsable del equipo de gestión del establecimiento`,
        firmaBuffer: loadFirmaBuffer(prof?.firmaImagenArchivo),
        fill: peach,
        bold: true,
        fontSize: 7.5,
        align: 'center',
        minHeight: 54,
      },
      {
        width: FULL_WIDTH / 2,
        text: `\n\n${String(rec.nombreIdentidad || rec.nombre || '__________________________')}\nFirma familiar o representante del o la estudiante`,
        fill: peach,
        bold: true,
        fontSize: 7.5,
        align: 'center',
        minHeight: 54,
      },
    ]);

    doc.moveDown(0.4);
    doc.font('Helvetica-Oblique').fontSize(7).fillColor('#64748B').text(
      'Modalidad de Educación Especial | INFORME PARA LA FAMILIA | FORMATOS MINISTERIALES OBLIGATORIOS PARA LOS PROCESOS DE EVALUACIÓN Y REEVALUACIÓN DE INGRESO Y EGRESO',
      PAGE_LEFT,
      doc.y,
      { width: FULL_WIDTH, align: 'center' }
    );
    await pdfQrFooter(doc, codigo, `Establecimiento: ${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
  });
}

// ============================================================================
// 3. FORMULARIOS ÚNICOS DE REEVALUACIÓN OFICIALES (11 FU MINEDUC EXACTOS)
// ============================================================================
function renderFuCellText(
  cell: FuCellDef,
  savedValues: Record<string, string>,
  savedCheckboxes: Record<string, boolean>,
  ctx: AutoFillContext
): { text: string; subText?: string; textColor?: string; bold: boolean; firmaBuffer?: Buffer | null } {
  const isDark = cell.fill === '4C94D8' || cell.fill === '9BBB59' || cell.fill === '92D050';
  const textColor = isDark ? '#FFFFFF' : '#111827';

  if (cell.vMerge === 'continue') {
    return { text: '', textColor, bold: false };
  }
  if (cell.kind === 'banner') {
    if (cell.autoFill === 'estudiante.rut') {
      const rutVal = savedValues[cell.fieldKey || ''] || resolveAutoFillValue('estudiante.rut', ctx);
      return { text: `${cell.text} ${rutVal}`.trim(), textColor, bold: true };
    }
    if (cell.checkboxes && cell.checkboxes.length > 0) {
      const cbs = cell.checkboxes.map((cb) => `${(savedCheckboxes[cb.key] ?? cb.defaultChecked) ? '[X]' : '[ ]'} ${cb.label}`).join('  ');
      return { text: `${cell.text.split('☐')[0].trim()}  ${cbs}`.trim(), textColor, bold: true };
    }
    return { text: cell.text, textColor, bold: true };
  }
  if (cell.kind === 'label') {
    return { text: cell.text, textColor, bold: cell.bold };
  }
  if (cell.kind === 'input') {
    if (cell.autoFill === 'profesional.firma') {
      return {
        text: savedValues[cell.fieldKey || ''] || ctx.responsable.nombre || ' ',
        textColor,
        bold: false,
        firmaBuffer: loadFirmaBuffer(ctx.responsable.firmaArchivo),
      };
    }
    const val = (cell.fieldKey && savedValues[cell.fieldKey]) || resolveAutoFillValue(cell.autoFill, ctx) || '';
    return { text: val || ' ', textColor, bold: false };
  }
  if (cell.kind === 'prompt_input') {
    const val = (cell.fieldKey && savedValues[cell.fieldKey]) || resolveAutoFillValue(cell.autoFill, ctx) || '';
    return { text: cell.text, subText: val || undefined, textColor, bold: true };
  }
  // checkbox_only / prompt_checkbox
  if (cell.checkboxes && cell.checkboxes.length > 0) {
    const header = cell.text.split('☐')[0].trim();
    const showHeader = header && cell.checkboxes.some((c) => c.label !== header);
    const items = cell.checkboxes
      .map((cb) => `${(savedCheckboxes[cb.key] ?? Boolean(cb.defaultChecked)) ? '[X]' : '[ ]'}${cb.label ? ` ${cb.label}` : ''}`)
      .join('   ');
    const detail = cell.kind === 'prompt_checkbox' && cell.fieldKey && savedValues[cell.fieldKey] ? `Detalle: ${savedValues[cell.fieldKey]}` : undefined;
    return {
      text: showHeader ? header : items,
      subText: showHeader ? (detail ? `${items}\n${detail}` : items) : detail,
      textColor,
      bold: showHeader ? true : false,
    };
  }
  return { text: cell.text, textColor, bold: cell.bold };
}

export function generarPdfFuReevaluacion(
  exp: ExpedienteExportable,
  codigoFuOverride?: CodigoDiagnosticoD170
): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const fu = exp.formularioReevaluacion;
    const codigoFu = codigoFuOverride || fu?.tipoFormulario || exp.codigoDiagnostico;
    const esquema = FU_OFICIALES_DATA[codigoFu] || FU_OFICIALES_DATA[exp.codigoDiagnostico];
    const codigoVerif = fu?.codigoVerificacion || `FUR-${exp.id}`;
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

    drawMinHeader(
      doc,
      'mineduc_fu.png',
      esquema.subtituloNormativo,
      esquema.tituloOficial,
      `Establecimiento: ${exp.establecimiento.nombre} (RBD ${exp.establecimiento.rbd || exp.establecimiento.codigo})`,
      esquema.palette.primary
    );

    for (const line of esquema.intro) {
      doc.font('Helvetica-Oblique').fontSize(7.8).fillColor('#334155').text(line, PAGE_LEFT, doc.y, { width: FULL_WIDTH });
      doc.moveDown(0.3);
    }

    for (const tbl of esquema.tables) {
      doc.moveDown(0.3);
      for (const row of tbl.rows) {
        const totalPct = row.reduce((s, c) => s + (c.widthPct || 10), 0) || 100;
        const specs: PdfCellSpec[] = row.map((cell) => {
          const rendered = renderFuCellText(cell, savedValues, savedCheckboxes, ctx);
          return {
            width: ((cell.widthPct || 10) / totalPct) * FULL_WIDTH,
            text: rendered.text,
            subText: rendered.subText,
            fill: cell.fill ? `#${cell.fill}` : null,
            textColor: rendered.textColor,
            bold: rendered.bold,
            fontSize: 7.5,
            align: cell.align,
            firmaBuffer: rendered.firmaBuffer,
            minHeight: cell.kind === 'input' ? 17 : 15,
          };
        });
        drawRowCells(doc, specs);
      }
    }

    doc.moveDown(0.5);
    doc.font('Helvetica-Bold').fontSize(7).fillColor('#475569').text(esquema.footerLegal, PAGE_LEFT, doc.y, { width: FULL_WIDTH, align: 'center' });
    await pdfQrFooter(doc, codigoVerif, `Formulario Único Oficial (${codigoFu}) — ${exp.estudiante.nombreIdentidad}`);
  });
}
