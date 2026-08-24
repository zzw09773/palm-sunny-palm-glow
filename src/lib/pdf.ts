export async function extractPdfText(file: File): Promise<string> {
  const { getDocument, GlobalWorkerOptions } = await import("pdfjs-dist");
  const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
  GlobalWorkerOptions.workerSrc = worker.default;

  const data = await file.arrayBuffer();
  const pdf = await getDocument({ data }).promise;
  const pages: string[] = [];
  const max = Math.min(pdf.numPages, 40);
  for (let i = 1; i <= max; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    pages.push(`【第 ${i} 頁】\n${text.trim()}`);
  }
  if (pdf.numPages > max) pages.push(`…（僅擷取前 ${max} 頁）`);
  const joined = pages.join("\n\n").replace(/[ \t]+/g, " ").trim();
  if (joined.replace(/【第\s*\d+\s*頁】/g, "").trim().length < 20) {
    throw new Error("這份 PDF 幾乎抽不到文字，可能是掃描件，請改貼文字檔。");
  }
  return joined;
}
