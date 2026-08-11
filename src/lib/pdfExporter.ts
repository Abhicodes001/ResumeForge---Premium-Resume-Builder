import jsPDF from "jspdf";
import html2canvas from "html2canvas";

/**
 * Generates a text-based digital PDF from an HTML element using jsPDF.html().
 * Ensures text is selectable, searchable (Ctrl+F), ATS-extractable, and formatted for A4 pages.
 */
export async function generatePdf(element: HTMLElement, fileName: string): Promise<void> {
  const pdf = new jsPDF({
    unit: "pt",
    format: "a4",
    orientation: "portrait",
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const elementWidth = element.offsetWidth || element.clientWidth || 794;

  await pdf.html(element, {
    x: 0,
    y: 0,
    width: pdfWidth,
    windowWidth: elementWidth,
    autoPaging: "text",
    margin: [0, 0, 0, 0],
    html2canvas: {
      scale: 1,
      useCORS: true,
      logging: false,
    },
  });

  pdf.save(fileName);
}
