import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { Prisma } from '@prisma/client';
import { formatRut } from '../lib/auth';

const PUBLIC_URL = process.env.PUBLIC_APP_URL || 'https://pie.cmds.cl';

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

async function drawHeader(doc: PDFKit.PDFDocument, titulo: string, subtitulo: string, codigo: string) {
  const qr = await QRCode.toBuffer(`${PUBLIC_URL}/verificar/${codigo}`, { width: 90, margin: 1 });
  const topY = doc.y;
  doc.fontSize(8).fillColor('#475569').font('Helvetica-Bold').text('CMDS ANTOFAGASTA — PROGRAMA DE INTEGRACIÓN ESCOLAR (PIE)', 45, topY, { width: 430 });
  doc.moveDown(0.25);
  doc.fontSize(13).fillColor('#016098').font('Helvetica-Bold').text(titulo, { width: 430 });
  doc.fontSize(8.5).fillColor('#334155').font('Helvetica-Oblique').text(subtitulo, { width: 430 });
  doc.fontSize(8).fillColor('#016098').font('Helvetica-Bold').text(`Código de Verificación CMDS: ${codigo}`, { width: 430 });
  doc.image(qr, 490, topY - 4, { width: 70 });
  doc.moveTo(45, topY + 70).lineTo(567, topY + 70).strokeColor('#016098').lineWidth(1.5).stroke();
  doc.y = topY + 82;
}

function section(doc: PDFKit.PDFDocument, title: string) {
  if (doc.y > 690) doc.addPage();
  const y = doc.y;
  doc.rect(45, y, 522, 18).fill('#016098');
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9).text(title, 52, y + 4.5, { width: 508 });
  doc.fillColor('#0F172A').font('Helvetica').fontSize(9);
  doc.y = y + 25;
}

function block(doc: PDFKit.PDFDocument, label: string, val: string) {
  if (doc.y > 710) doc.addPage();
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#016098').text(label);
  doc.font('Helvetica').fontSize(8.8).fillColor('#1E293B').text(val || 'Sin registro.');
  doc.moveDown(0.45);
}

export type ExpPaec = Prisma.ExpedienteAnualGetPayload<{
  include: { estudiante: true; establecimiento: true; planPaec: true };
}>;

export function generarPdfPaec(exp: ExpPaec): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const paec = exp.planPaec;
    const codigo = paec?.codigoVerificacion || `PAEC-${exp.id}`;
    const refs = (paec?.adultosReferentesJson as { nombre?: string; cargo?: string; telefono?: string }[]) || [];

    await drawHeader(
      doc,
      'PLAN DE ACOMPAÑAMIENTO EMOCIONAL Y CONDUCTUAL (PAEC)',
      'Ley de Autismo N° 21.545 — Circular N° 586 Superintendencia de Educación',
      codigo
    );

    section(doc, 'I. IDENTIFICACIÓN DEL ESTUDIANTE');
    block(doc, 'Estudiante / RUT', `${exp.estudiante.nombreIdentidad} (${formatRut(exp.estudiante.rutOipe)})`);
    block(doc, 'Establecimiento / Curso', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre} | ${exp.cursoNivel}`);
    block(doc, 'Diagnóstico', `${exp.diagnosticoSinSiglas} (${exp.tipoNee})`);

    section(doc, 'II. PREVENCIÓN, DETONANTES Y SEÑALES DE ALERTA');
    block(doc, 'Estímulos o Situaciones Detonantes', paec?.detonantes || '');
    block(doc, 'Señales Tempranas de Alerta', paec?.senalesAlerta || '');
    block(doc, 'Estrategias de Prevención y Regulación Preventiva', paec?.estrategiasPrevencion || '');

    section(doc, 'III. PROTOCOLO DE CONTENCIÓN Y ADULTOS REFERENTES');
    block(doc, 'Protocolo de Acompañamiento ante Episodio DEC', paec?.protocoloContencion || '');
    block(
      doc,
      'Adultos Referentes Designados',
      refs.length > 0 ? refs.map((r) => `• ${r.nombre || '—'} (${r.cargo || '—'}) ${r.telefono ? `Tel: ${r.telefono}` : ''}`).join('\n') : 'Sin referentes designados.'
    );
    block(doc, 'Acuerdos de Coordinación con la Familia', paec?.acuerdosFamilia || '');
  });
}

export type DecConExp = Prisma.BitacoraDecGetPayload<{
  include: { expediente: { include: { estudiante: true; establecimiento: true } }; profesional: true };
}>;

export function generarPdfCertificadoDec(dec: DecConExp): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const exp = dec.expediente;
    await drawHeader(
      doc,
      'CERTIFICADO DE ASISTENCIA DE APODERADO — EPISODIO DEC',
      'Ley N° 21.545 (Ley de Autismo) — Acreditación para Empleador / Institución',
      dec.codigoCertificado
    );

    doc.moveDown(0.5);
    doc.font('Helvetica').fontSize(10.5).fillColor('#0F172A').text(
      `La Dirección y el Equipo del Programa de Integración Escolar (PIE) del establecimiento ${exp.establecimiento.nombre} (Código ${exp.establecimiento.codigo}), dependiente de la Corporación Municipal de Desarrollo Social de Antofagasta (CMDS), certifica que:`,
      { align: 'justify', lineGap: 4 }
    );
    doc.moveDown(0.8);

    section(doc, 'DATOS DE ACREDITACIÓN DE CONCURRENCIA');
    block(doc, 'Apoderado/a o Tutor/a Asistente', `${dec.nombreApoderadoAsistente || 'No indicado'} — RUT: ${dec.rutApoderadoAsistente || '—'}`);
    block(doc, 'Estudiante', `${exp.estudiante.nombreIdentidad} (RUT ${formatRut(exp.estudiante.rutOipe)}) — Curso: ${exp.cursoNivel}`);
    block(doc, 'Fecha de Concurrencia', new Date(dec.fechaHora).toLocaleDateString('es-CL'));
    block(doc, 'Horario de Permanencia', `Ingreso: ${dec.horaLlegadaApoderado || '—'}   |   Retiro: ${dec.horaRetiroApoderado || '—'}`);
    block(doc, 'Motivo', 'Acompañamiento presencial ante episodio de Desregulación Emocional y Conductual (DEC) conforme a protocolos de la Ley N° 21.545 y Circular N° 586 de la Superintendencia de Educación.');

    doc.moveDown(0.8);
    doc.font('Helvetica').fontSize(9.5).fillColor('#334155').text(
      'Se extiende el presente certificado a solicitud del apoderado/a para los fines laborales o institucionales que estime pertinentes (permiso por emergencia escolar Ley N° 21.545). Su autenticidad puede verificarse escaneando el código QR superior.',
      { align: 'justify', lineGap: 3 }
    );

    doc.moveDown(2.5);
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#0F172A').text('______________________________________________', { align: 'center' });
    doc.text(dec.profesional.nombreIdentidad, { align: 'center' });
    doc.font('Helvetica').fontSize(8.5).fillColor('#475569').text(dec.profesional.profesionTitulo || 'Profesional PIE — CMDS Antofagasta', { align: 'center' });
  });
}

export type ExpFudei = Prisma.ExpedienteAnualGetPayload<{
  include: { estudiante: true; establecimiento: true; borradorFudei: true };
}>;

export function generarPdfFudei(exp: ExpFudei): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const f = exp.borradorFudei;
    const codigo = f?.codigoVerificacion || `FUD-${exp.id}`;
    const idx = (f?.antecedentesIndicesJson as Record<string, string>) || {};
    const ambitos = (f?.ambitosNeeJson as Record<string, string[]>) || {};

    await drawHeader(
      doc,
      'BORRADOR FORMULARIO ÚNICO DE EVALUACIÓN INTEGRAL (FUDEI)',
      `Completitud: ${f?.porcentajeCompletitud ?? 0}% — Mapeo de Índices Comunidad Escolar MINEDUC`,
      codigo
    );

    section(doc, 'IDENTIFICACIÓN Y DIAGNÓSTICO');
    block(doc, 'Estudiante / RUT / Curso', `${exp.estudiante.nombreIdentidad} (${formatRut(exp.estudiante.rutOipe)}) | ${exp.cursoNivel}`);
    block(doc, 'Establecimiento / Diagnóstico', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre} | ${exp.diagnosticoSinSiglas} (${exp.tipoNee})`);
    block(doc, 'Requiere PACI (Decreto 83)', f?.requierePaci ? 'SÍ' : 'NO');

    section(doc, 'ANTECEDENTES EVALUACIÓN INTEGRAL (ÍNDICES 13 A 21 — MÁX. 500 CARACTERES)');
    block(doc, 'Índice 13 — Anamnesis', idx.idx13_anamnesis || '');
    block(doc, 'Índice 15 — Valoración de Salud', idx.idx15_salud || '');
    block(doc, 'Índice 16 — Evaluación Psicoeducativa', idx.idx16_psicoeducativa || '');
    block(doc, 'Índice 17 — Contexto Familiar (Favorece)', idx.idx17_famFav || '');
    block(doc, 'Índice 18 — Contexto Familiar (Dificulta)', idx.idx18_famDif || '');
    block(doc, 'Índice 19 — Contexto Escolar (Favorece)', idx.idx19_escFav || '');
    block(doc, 'Índice 20 — Contexto Escolar (Dificulta)', idx.idx20_escDif || '');
    block(doc, 'Índice 21 — Observaciones Generales', idx.idx21_obs || '');
    block(doc, 'Índice 81 — Fortalezas Personales del Estudiante', f?.fortalezasIndice81 || '');

    section(doc, 'ÁMBITOS DE NECESIDADES EDUCATIVAS ESPECIALES MARCADOS');
    for (const [amb, checks] of Object.entries(ambitos)) {
      if (Array.isArray(checks) && checks.length > 0) {
        block(doc, amb, checks.join(' • '));
      }
    }
  });
}
