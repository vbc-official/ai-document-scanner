import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-document-scanner",
  "title": "AI Document Scanner - Extract, clean, structure, and validate OCR text and tables from scanned documents | Trích xuất, làm sạch và chuẩn hóa văn bản, bảng biểu từ ảnh chụp tài liệu",
  "description": "Extract, clean, structure, and validate OCR text and tables from scanned documents. Trích xuất, làm sạch và chuẩn hóa văn bản, bảng biểu từ ảnh chụp tài liệu. Target: Admin, Finance, Operations / Hành chính, Kế toán, Vận hành.",
  "prompts": [
    "Làm sạch văn bản OCR / Clean noisy OCR text: Fixing broken line wraps, header/footer artifacts, and corrupted Vietnamese diacritics",
    "Trích xuất hóa đơn & biên lai / Invoice & receipt parsing: Capturing vendor, tax ID, date, line items, VAT, and total with arithmetic checks",
    "Số hóa bảng biểu / Table reconstruction: Converting misaligned multi-column scans into clean Markdown tables or CSV"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
