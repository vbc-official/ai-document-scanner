#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
