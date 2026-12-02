import { AlignmentType, BorderStyle, ImageRun, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun, WidthType } from 'docx';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';

export const PUBLIC_APP_URL = process.env.PUBLIC_APP_URL || 'https://pie.cmds.cl';

export async function generateQrPng(codigo: string, width = 110): Promise<Buffer> {
  return QRCode.toBuffer(`${PUBLIC_APP_URL}/verificar/${codigo}`, { width, margin: 1 });
}

export async function docxQrFooter(codigo: string, nota?: string): Promise<Table> {
  const qr = await generateQrPng(codigo, 100);
  const url = `${PUBLIC_APP_URL}/verificar/${codigo}`;
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
      bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
      left: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
      right: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E1' },
      insideHorizontal: { style: BorderStyle.NONE },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 82, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
            children: [
              new Paragraph({
                spacing: { before: 40, after: 20 },
                children: [
                  new TextRun({ text: 'VALIDACIÓN DOCUMENTAL DIGITAL — CMDS ANTOFAGASTA', bold: true, size: 16, color: '1E293B', font: 'Calibri' }),
                ],
              }),
              new Paragraph({
                spacing: { after: 20 },
                children: [
                  new TextRun({ text: `Código de Verificación: `, bold: true, size: 16, color: '475569', font: 'Calibri' }),
                  new TextRun({ text: codigo, bold: true, size: 16, color: '1D4ED8', font: 'Calibri' }),
                ],
              }),
              new Paragraph({
                spacing: { after: 20 },
                children: [
                  new TextRun({ text: `Verifique la autenticidad e integridad de este documento en: ${url}`, size: 15, color: '475569', font: 'Calibri' }),
                ],
              }),
              ...(nota
                ? [
                    new Paragraph({
                      spacing: { after: 20 },
                      children: [new TextRun({ text: nota, italics: true, size: 14, color: '64748B', font: 'Calibri' })],
                    }),
                  ]
                : []),
            ],
          }),
          new TableCell({
            width: { size: 18, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'F8FAFC' },
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [new ImageRun({ data: qr, transformation: { width: 64, height: 64 }, type: 'png' })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function pdfQrFooter(doc: PDFKit.PDFDocument, codigo: string, nota?: string): Promise<void> {
  const qr = await generateQrPng(codigo, 96);
  const url = `${PUBLIC_APP_URL}/verificar/${codigo}`;
  const bottomLimit = doc.page.height - doc.page.margins.bottom - 76;
  if (doc.y > bottomLimit) {
    doc.addPage();
  }
  doc.moveDown(0.6);
  const startY = Math.max(doc.y, doc.page.height - doc.page.margins.bottom - 72);
  const left = doc.page.margins.left;
  const fullW = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  doc.save();
  doc.rect(left, startY, fullW, 64).fillAndStroke('#F8FAFC', '#CBD5E1');
  doc.fillColor('#1E293B').font('Helvetica-Bold').fontSize(7.5).text('VALIDACIÓN DOCUMENTAL DIGITAL — CMDS ANTOFAGASTA (ÁREA PIE)', left + 10, startY + 9, { width: fullW - 84 });
  doc.fillColor('#1D4ED8').font('Helvetica-Bold').fontSize(8).text(`Código de Trazabilidad: ${codigo}`, left + 10, startY + 21, { width: fullW - 84 });
  doc.fillColor('#475569').font('Helvetica').fontSize(7).text(`Verificable en línea: ${url}`, left + 10, startY + 34, { width: fullW - 84 });
  if (nota) {
    doc.fillColor('#64748B').font('Helvetica-Oblique').fontSize(6.5).text(nota, left + 10, startY + 46, { width: fullW - 84 });
  }
  doc.image(qr, left + fullW - 64, startY + 4, { width: 56 });
  doc.restore();
}
