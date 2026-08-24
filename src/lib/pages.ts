import type { CaseDocument } from "./types";

export type PageSlice = {
  page: number;
  text: string;
};

export function splitPages(text: string): PageSlice[] {
  const marker = /【第\s*(\d+)\s*頁】/g;
  const matches = [...text.matchAll(marker)];
  if (matches.length === 0) {
    const chunks: PageSlice[] = [];
    const size = 900;
    let page = 1;
    for (let i = 0; i < text.length; i += size) {
      chunks.push({ page, text: text.slice(i, i + size) });
      page += 1;
    }
    return chunks.length ? chunks : [{ page: 1, text }];
  }
  const pages: PageSlice[] = [];
  const preamble = text.slice(0, matches[0].index).trim();
  if (preamble) pages.push({ page: 1, text: preamble });
  for (let i = 0; i < matches.length; i++) {
    const pageNum = Number(matches[i][1]);
    const start = (matches[i].index ?? 0) + matches[i][0].length;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? text.length) : text.length;
    const body = text.slice(start, end).trim();
    const existing = pages.find((p) => p.page === pageNum);
    if (existing) existing.text = `${existing.text}\n${body}`.trim();
    else pages.push({ page: pageNum, text: body });
  }
  return pages.sort((a, b) => a.page - b.page);
}

export function normalizeText(value: string): string {
  return value.replace(/\s+/g, "").trim();
}

export function findExcerptLocation(
  excerpt: string,
  docs: CaseDocument[],
): { doc: CaseDocument; page: number } | null {
  const needle = normalizeText(excerpt);
  if (!needle || needle.length < 4) return null;
  for (const doc of docs) {
    if (!normalizeText(doc.text).includes(needle)) continue;
    const pages = splitPages(doc.text);
    for (const page of pages) {
      if (normalizeText(page.text).includes(needle)) {
        return { doc, page: page.page };
      }
    }
    return { doc, page: 1 };
  }
  return null;
}

export function surroundingContext(text: string, excerpt: string, radius = 80): string {
  const nText = text.replace(/\s+/g, " ");
  const nEx = excerpt.replace(/\s+/g, " ").trim();
  const idx = nText.indexOf(nEx);
  if (idx < 0) return nEx;
  const start = Math.max(0, idx - radius);
  const end = Math.min(nText.length, idx + nEx.length + radius);
  return `${start > 0 ? "…" : ""}${nText.slice(start, end)}${end < nText.length ? "…" : ""}`;
}
