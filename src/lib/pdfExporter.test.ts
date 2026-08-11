import { jsPDF } from "jspdf";
import { assert } from "console";
import { PDFParse } from "pdf-parse";

async function runPdfTextExtractionTest() {
  console.log("Running PDF text extraction verification test...");

  // 1. Create a PDF with text primitives (simulating digital PDF generation)
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("John Doe", 20, 20);
  doc.setFontSize(12);
  doc.text("Senior Software Engineer", 20, 30);
  doc.text("Email: john.doe@example.com | Phone: +1-555-0199", 20, 40);
  doc.text("Experience:", 20, 50);
  doc.text("- Developed cloud-native microservices architecture", 25, 60);
  doc.text("- Optimized database query performance by 40%", 25, 70);

  const pdfArrayBuffer = doc.output("arraybuffer");
  const pdfBuffer = Buffer.from(pdfArrayBuffer);

  // 2. Extract text using PDFParse from pdf-parse (ATS simulation)
  const parser = new PDFParse({ data: new Uint8Array(pdfBuffer) });
  const textResult = await parser.getText();
  const text = textResult.text;
  await parser.destroy();
  
  console.log("Extracted PDF Text Output:\n", text);

  // 3. Assertions
  assert(text.includes("John Doe"), "PDF should contain selectable text 'John Doe'");
  assert(text.includes("Senior Software Engineer"), "PDF should contain selectable text 'Senior Software Engineer'");
  assert(text.includes("john.doe@example.com"), "PDF should contain contact info");
  assert(text.includes("microservices architecture"), "PDF should contain bullet text");

  console.log("✅ PDF Text Extraction Test Passed Successfully!");
}

runPdfTextExtractionTest().catch((err) => {
  console.error("❌ PDF Text Extraction Test Failed:", err);
  process.exit(1);
});
