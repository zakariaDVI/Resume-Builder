import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export interface ExportOptions {
  paperSize?: 'a4' | 'letter';
  dark?: boolean;
}

/**
 * Export a DOM element to a multi-page PDF by slicing the rendered canvas
 * into page-sized chunks. This avoids the negative-offset re-stamping trick
 * which clips content at page boundaries.
 */
export async function exportElementToPDF(
  element: HTMLElement,
  filename = 'resume.pdf',
  options: ExportOptions = {},
) {
  const { paperSize = 'a4', dark = false } = options;

  // Render the element at high resolution. Use the element's own background
  // so dark templates are captured correctly.
  const bg = dark ? '#1a1a2e' : '#ffffff';

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: bg,
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
    imageTimeout: 15000,
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: paperSize === 'a4' ? 'a4' : 'letter',
    compress: true,
  });

  const pageWidthMm = pdf.internal.pageSize.getWidth();
  const pageHeightMm = pdf.internal.pageSize.getHeight();

  // px-per-mm based on the canvas resolution
  const pxPerMm = canvas.width / pageWidthMm;
  const pageHeightPx = Math.floor(pageHeightMm * pxPerMm);

  const totalPages = Math.ceil(canvas.height / pageHeightPx);

  for (let page = 0; page < totalPages; page++) {
    const sourceY = page * pageHeightPx;
    const sliceHeightPx = Math.min(pageHeightPx, canvas.height - sourceY);

    // Create a page-sized canvas and draw the slice into it
    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = sliceHeightPx;
    const ctx = pageCanvas.getContext('2d');
    if (!ctx) continue;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    ctx.drawImage(
      canvas,
      0, sourceY, canvas.width, sliceHeightPx,
      0, 0, canvas.width, sliceHeightPx,
    );

    const imgData = pageCanvas.toDataURL('image/jpeg', 0.95);
    // Render the slice at its true proportional height so the last page
    // isn't stretched to fill a full page.
    const sliceHeightMm = sliceHeightPx / pxPerMm;

    if (page > 0) pdf.addPage();
    pdf.addImage(imgData, 'JPEG', 0, 0, pageWidthMm, sliceHeightMm);
  }

  pdf.save(filename);
}
