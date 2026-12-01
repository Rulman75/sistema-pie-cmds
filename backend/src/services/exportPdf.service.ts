import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { ExpedienteCompleto } from './exportDocx.service';
import { formatRut } from '../lib/auth';
import { calcularEdadTexto } from '../lib/audit';
import {
  getEsquemaFormularioUnico,
  PAUTA_PEDAGOGICA_INDICADORES,
  PAUTA_SOCIAL_INDICADORES,
} from '../data/catalogosPie';

const PUBLIC_URL = process.env.PUBLIC_APP_URL || 'https://pie.cmds.cl';

function fmtDate(d?: Date | string | null): string {
  if (!d) return '—';
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('es-CL');
}

function buildPdf(render: (doc: PDFKit.PDFDocument) => Promise<void>): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'LETTER', margin: 45, bufferPages: true });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
    render(doc)
      .then(() => doc.end())
      .catch(reject);
  });
}

async function drawHeader(doc: PDFKit.PDFDocument, titulo: string, subtitulo: string, codigo: string) {
  const qr = await QRCode.toBuffer(`${PUBLIC_URL}/verificar/${codigo}`, { width: 90, margin: 1 });
  const topY = doc.y;
  doc.fontSize(8).fillColor('#475569').font('Helvetica-Bold').text('CORPORACIÓN MUNICIPAL DE DESARROLLO SOCIAL DE ANTOFAGASTA — ÁREA PIE', 45, topY, { width: 430 });
  doc.moveDown(0.3);
  doc.fontSize(14).fillColor('#0F172A').font('Helvetica-Bold').text(titulo, { width: 430 });
  doc.fontSize(9).fillColor('#334155').font('Helvetica-Oblique').text(subtitulo, { width: 430 });
  doc.moveDown(0.2);
  doc.fontSize(8).fillColor('#1D4ED8').font('Helvetica-Bold').text(`Código de Trazabilidad CMDS: ${codigo}`, { width: 430 });

  doc.image(qr, 490, topY - 4, { width: 72 });
  doc.moveTo(45, topY + 72).lineTo(567, topY + 72).strokeColor('#1E3A8A').lineWidth(1.5).stroke();
  doc.y = topY + 82;
}

function drawSectionBanner(doc: PDFKit.PDFDocument, title: string) {
  if (doc.y > 690) doc.addPage();
  const y = doc.y;
  doc.rect(45, y, 522, 19).fill('#1E3A8A');
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(9.5).text(title, 52, y + 5, { width: 508 });
  doc.fillColor('#0F172A').font('Helvetica').fontSize(9);
  doc.y = y + 25;
}

function drawKv(doc: PDFKit.PDFDocument, label: string, value: string) {
  if (doc.y > 720) doc.addPage();
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#1E3A8A').text(`${label}: `, { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor('#0F172A').text(value || '—');
  doc.moveDown(0.2);
}

function drawBlock(doc: PDFKit.PDFDocument, title: string, content: string) {
  if (doc.y > 700) doc.addPage();
  doc.font('Helvetica-Bold').fontSize(9).fillColor('#1E3A8A').text(title);
  doc.font('Helvetica').fontSize(8.8).fillColor('#1E293B').text(content || 'Sin registro.', { align: 'left' });
  doc.moveDown(0.5);
}

export function generarPdfPsicopedagogico(exp: ExpedienteCompleto): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const psico = exp.informePsicopedagogico;
    const codigo = psico?.codigoVerificacion || `PSI-${exp.id}`;
    const instrumentos = (psico?.instrumentosAplicados as { nombre?: string; fecha?: string; resultado?: string }[]) || [];
    const analisis = (psico?.analisisJson as Record<string, string>) || {};
    const sintesis = (psico?.sintesisJson as Record<string, string>) || {};
    const sugerencias = (psico?.sugerenciasJson as Record<string, string>) || {};
    const pautaPed = (psico?.pautaPedagogicaJson as Record<string, string>) || {};
    const pautaSoc = (psico?.pautaSocialJson as Record<string, string>) || {};

    await drawHeader(doc, 'INFORME DE EVALUACIÓN PSICOPEDAGÓGICA 2026', 'Modalidad de Educación Especial — Decreto Supremo N° 170 MINEDUC', codigo);

    drawSectionBanner(doc, 'I. IDENTIFICACIÓN DEL ESTUDIANTE');
    drawKv(doc, 'Nombre de identidad', exp.estudiante.nombreIdentidad);
    drawKv(doc, 'Nombre social', exp.estudiante.nombreSocial || 'No aplica');
    drawKv(doc, 'RUT / IPE', formatRut(exp.estudiante.rutOipe));
    drawKv(doc, 'Fecha nacimiento / Edad', `${fmtDate(exp.estudiante.fechaNacimiento)} (${calcularEdadTexto(exp.estudiante.fechaNacimiento)})`);
    drawKv(doc, 'Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
    drawKv(doc, 'Curso / Nivel', exp.cursoNivel);
    drawKv(doc, 'Diagnóstico (sin siglas)', exp.diagnosticoSinSiglas);
    drawKv(doc, 'Motivo / Fecha Informe', `${psico?.motivo || 'REEVALUACION'} — ${fmtDate(psico?.fechaInforme)}`);

    drawSectionBanner(doc, 'II. INSTRUMENTOS APLICADOS E HISTORIA ESCOLAR');
    drawBlock(
      doc,
      'Instrumentos Aplicados',
      instrumentos.length > 0
        ? instrumentos.map((i) => `• ${i.nombre || ''}${i.fecha ? ` (${i.fecha})` : ''}${i.resultado ? `: ${i.resultado}` : ''}`).join('\n')
        : 'Sin instrumentos registrados.'
    );
    drawBlock(doc, 'Antecedentes Relevantes sobre la Historia Escolar', psico?.historiaEscolar || '');

    drawSectionBanner(doc, 'III. ANÁLISIS CUALITATIVO DE INSTRUMENTOS APLICADOS');
    drawBlock(doc, 'a) Habilidades Cognitivas y Comunicativas', analisis.cognitivasComunicativas || '');
    drawBlock(doc, 'b) Habilidades Personales, Socioemocionales y de Aproximación al Aprendizaje', analisis.socioemocionales || '');
    drawBlock(doc, 'c) Habilidades Motoras, de Autonomía y Sensoriales', analisis.motorasAutonomia || '');

    drawSectionBanner(doc, 'IV. SÍNTESIS, CONCLUSIÓN Y SUGERENCIAS');
    drawBlock(doc, 'Síntesis — Cognitivas y Comunicativas', sintesis.cognitivasComunicativas || '');
    drawBlock(doc, 'Síntesis — Socioemocionales y Aproximación al Aprendizaje', sintesis.socioemocionales || '');
    drawBlock(doc, 'Síntesis — Motoras, Autonomía y Sensoriales', sintesis.motorasAutonomia || '');
    drawBlock(doc, 'Conclusión', psico?.conclusion || '');
    drawBlock(doc, '1.- Al establecimiento educacional', sugerencias.establecimiento || '');
    drawBlock(doc, '2.- Al equipo de aula', sugerencias.equipoAula || '');
    drawBlock(doc, '3.- Al estudiante', sugerencias.estudiante || '');
    drawBlock(doc, '4.- A la familia', sugerencias.familia || '');
    drawBlock(doc, '5.- Otros', sugerencias.otros || '');

    drawSectionBanner(doc, 'V. IDENTIFICACIÓN DEL PROFESIONAL QUE EMITE EL INFORME');
    drawKv(doc, 'Nombre completo', psico?.especialista?.nombreIdentidad || 'Pendiente');
    drawKv(doc, 'RUT / Registro MINEDUC', `${psico?.especialista ? formatRut(psico.especialista.rut) : '—'} | Reg: ${psico?.especialista?.numeroRegistroMineduc || '—'}`);
    drawKv(doc, 'Profesión', psico?.especialista?.profesionTitulo || '—');
    doc.moveDown(1.5);
    doc.text('______________________________________________', { align: 'center' });
    doc.fontSize(8).text('Firma y Timbre Profesional', { align: 'center' });

    doc.addPage();
    drawSectionBanner(doc, 'PAUTA DE EVALUACIÓN Y OBSERVACIÓN PEDAGÓGICA (DOCENTE AULA REGULAR)');
    drawKv(doc, 'Estudiante / Curso / Fecha', `${exp.estudiante.nombreIdentidad} | ${exp.cursoNivel} | ${fmtDate(psico?.fechaPautaDocente)}`);
    drawKv(doc, 'Escala', '1: En inicio | 2: En desarrollo | 3: Logrado | N/O: No Observado');
    doc.moveDown(0.3);

    doc.font('Helvetica-Bold').fontSize(9).fillColor('#1E3A8A').text('Antecedentes Pedagógicos');
    for (const item of PAUTA_PEDAGOGICA_INDICADORES) {
      if (doc.y > 720) doc.addPage();
      const val = pautaPed[item.id] || '—';
      doc.font('Helvetica-Bold').fontSize(8).fillColor('#0F172A').text(`[ ${val === 'NO' ? 'N/O' : val} ] `, { continued: true });
      doc.font('Helvetica').fontSize(8).text(item.texto);
    }

    doc.moveDown(0.5);
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#1E3A8A').text('Antecedentes Sociales y Comunicativos');
    for (const item of PAUTA_SOCIAL_INDICADORES) {
      if (doc.y > 720) doc.addPage();
      const val = pautaSoc[item.id] || '—';
      doc.font('Helvetica-Bold').fontSize(8).fillColor('#0F172A').text(`[ ${val === 'NO' ? 'N/O' : val} ] `, { continued: true });
      doc.font('Helvetica').fontSize(8).text(item.texto);
    }

    doc.moveDown(0.6);
    drawSectionBanner(doc, 'DOCENTE DE AULA REGULAR QUE EMITE LA PAUTA');
    drawKv(doc, 'Nombre completo', psico?.docenteAula?.nombreIdentidad || 'Pendiente');
    drawKv(doc, 'RUT / Profesión', `${psico?.docenteAula ? formatRut(psico.docenteAula.rut) : '—'} | ${psico?.docenteAula?.profesionTitulo || 'Docente Aula Regular'}`);
  });
}

export function generarPdfFamilia(exp: ExpedienteCompleto): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const fam = exp.informeFamilia;
    const codigo = fam?.codigoVerificacion || `FAM-${exp.id}`;
    const receptor = (fam?.receptorJson as Record<string, unknown>) || {};
    const ped = (fam?.ambitoPedagogicoJson as Record<string, string>) || {};
    const soc = (fam?.ambitoSocialJson as Record<string, string>) || {};
    const fechas = (fam?.fechasEvaluacionJson as string[]) || [];

    await drawHeader(doc, 'INFORME PARA LA FAMILIA 2026', 'Formatos Ministeriales Obligatorios — Decreto Supremo N° 170/2010', codigo);

    drawSectionBanner(doc, 'IDENTIFICACIÓN DEL ESTUDIANTE');
    drawKv(doc, 'Nombre identidad / Nombre social', `${exp.estudiante.nombreIdentidad} / ${exp.estudiante.nombreSocial || 'No aplica'}`);
    drawKv(doc, 'RUT / IPE / Edad', `${formatRut(exp.estudiante.rutOipe)} | ${calcularEdadTexto(exp.estudiante.fechaNacimiento)}`);
    drawKv(doc, 'Establecimiento / Curso', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre} | ${exp.cursoNivel}`);

    drawSectionBanner(doc, 'PROFESIONAL QUE ENTREGA Y PERSONA QUE RECIBE');
    drawKv(doc, 'Profesional entrega', `${fam?.profesionalEntrega?.nombreIdentidad || '—'} (${fam?.profesionalEntrega?.profesionTitulo || '—'}) — Fecha: ${fmtDate(fam?.fechaEntrega)}`);
    drawKv(doc, 'Recibe información', `${String(receptor.nombreIdentidad || '—')} | RUT: ${String(receptor.rutPasaporte || '—')} | Relación: ${String(receptor.relacion || '—')}`);
    drawKv(
      doc,
      'Calidad de recepción',
      `${receptor.esApoderadoTitular ? '[X]' : '[ ]'} Apoderado titular   ${receptor.esSuplentePoderSimple ? '[X]' : '[ ]'} Suplente con Poder Simple`
    );

    drawSectionBanner(doc, 'RESULTADOS DE LA EVALUACIÓN');
    drawKv(doc, 'Motivo', fam?.motivo === 'INGRESO' ? 'Evaluación de Ingreso' : 'Reevaluación Diagnóstica Integral');
    drawKv(doc, 'Instrumentos aplicados', fam?.instrumentosAplicados || '—');
    drawKv(doc, 'Fecha Informe Psicopedagógico', fmtDate(fam?.fechaInformePsico));
    drawKv(doc, 'Diagnóstico asociado a NEE (sin siglas)', fam?.diagnosticoSinSiglas || exp.diagnosticoSinSiglas);

    drawSectionBanner(doc, 'FORTALEZAS, NECESIDADES Y APOYOS');
    drawBlock(doc, 'Ámbito Pedagógico — Fortalezas, Logros y Talentos', ped.fortalezas || '');
    drawBlock(doc, 'Ámbito Pedagógico — Necesidades de Apoyo', ped.necesidadesApoyo || '');
    drawBlock(doc, 'Ámbito Social/Afectivo — Fortalezas, Logros y Talentos', soc.fortalezas || '');
    drawBlock(doc, 'Ámbito Social/Afectivo — Necesidades de Apoyo', soc.necesidadesApoyo || '');
    drawBlock(doc, 'Trabajo Colaborativo y Apoyos Educativos para la Inclusión', fam?.trabajoColaborativo || '');
    drawBlock(doc, 'Apoyos que el/la Estudiante Requiere Recibir en el Hogar', fam?.apoyosHogar || '');
    drawBlock(doc, 'Acuerdos y Compromisos de la Escuela y de la Familia', fam?.acuerdosCompromisos || '');
    drawBlock(doc, 'Fechas de Evaluación de Avances y Logros', fechas.filter(Boolean).join('  |  ') || 'Por definir');

    doc.moveDown(1.5);
    const sigY = doc.y;
    doc.text('______________________________', 60, sigY);
    doc.text('______________________________', 330, sigY);
    doc.fontSize(8).text('Firma y Timbre Equipo de Gestión', 60, sigY + 14);
    doc.fontSize(8).text('Firma Familiar o Representante', 330, sigY + 14);
  });
}

export function generarPdfFuReevaluacion(exp: ExpedienteCompleto): Promise<Buffer> {
  return buildPdf(async (doc) => {
    const fu = exp.formularioReevaluacion;
    const codigo = fu?.codigoVerificacion || `FUR-${exp.id}`;
    const tipo = fu?.tipoFormulario || exp.codigoDiagnostico;
    const esquema = getEsquemaFormularioUnico(tipo);
    const seccionesData = (fu?.seccionesJson as Record<string, { fields?: Record<string, unknown>; updatedByName?: string; updatedAt?: string }>) || {};
    const participantes = (fu?.profesionalesJson as { nombre: string; especialidad: string; rut: string }[]) || [];

    await drawHeader(
      doc,
      `FORMULARIO ÚNICO DE REEVALUACIÓN — ${esquema.meta.tipoNee}`,
      `${esquema.meta.nombreOficialSinSiglas} (${esquema.meta.normativa})`,
      codigo
    );

    drawSectionBanner(doc, 'ANTECEDENTES DEL ESTUDIANTE Y DECISIÓN DE CIERRE');
    drawKv(doc, 'Establecimiento', `${exp.establecimiento.codigo} — ${exp.establecimiento.nombre}`);
    drawKv(doc, 'Estudiante / RUT', `${exp.estudiante.nombreIdentidad} | ${formatRut(exp.estudiante.rutOipe)}`);
    drawKv(doc, 'Curso / Año Escolar', `${exp.cursoNivel} — ${exp.anioEscolar}`);
    drawKv(doc, 'Decisión de Cierre PIE', `${fu?.decisionFinal || 'PENDIENTE'} (Fecha: ${fmtDate(fu?.fechaCierre)})`);

    for (const sec of esquema.secciones) {
      const saved = seccionesData[sec.id];
      const fields = saved?.fields || {};
      drawSectionBanner(doc, sec.titulo);
      if (saved?.updatedByName) {
        doc.font('Helvetica-Oblique').fontSize(8).fillColor('#475569').text(`Responsable sección: ${saved.updatedByName} (${fmtDate(saved.updatedAt)})`);
        doc.moveDown(0.3);
      }
      for (const campo of sec.campos) {
        const rawVal = fields[campo.key];
        const textVal = Array.isArray(rawVal) ? rawVal.join(', ') : String(rawVal || 'Sin registro.');
        drawBlock(doc, campo.label, textVal);
      }
    }

    drawSectionBanner(doc, 'EQUIPO MULTIDISCIPLINARIO PARTICIPANTE');
    if (participantes.length === 0) {
      drawBlock(doc, 'Participantes', 'Sin profesionales registrados aún.');
    } else {
      for (const p of participantes) {
        drawKv(doc, `${p.nombre} (${p.especialidad})`, `RUT: ${formatRut(p.rut)}`);
      }
    }
  });
}
