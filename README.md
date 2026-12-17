# AI Document Scanner

> **EN:** Extract, clean, structure, and validate OCR text and tables from scanned documents | **VI:** Trích xuất, làm sạch và chuẩn hóa văn bản, bảng biểu từ ảnh chụp tài liệu
> **Target Users / Đối tượng:** Admin, Finance, Operations / Hành chính, Kế toán, Vận hành | **Group:** Global Bilingual | **Categories:** `Documents, Automation`

Extract, clean, structure, and validate OCR text and tables from scanned documents. Trích xuất, làm sạch và chuẩn hóa văn bản, bảng biểu từ ảnh chụp tài liệu.

---

## When to Use / Khi nào sử dụng

- **Làm sạch văn bản OCR / Clean noisy OCR text**: Fixing broken line wraps, header/footer artifacts, and corrupted Vietnamese diacritics.
- **Trích xuất hóa đơn & biên lai / Invoice & receipt parsing**: Capturing vendor, tax ID, date, line items, VAT, and total with arithmetic checks.
- **Số hóa bảng biểu / Table reconstruction**: Converting misaligned multi-column scans into clean Markdown tables or CSV.
- **Trích xuất hồ sơ & giấy tờ / Form & ID-card field extraction**: Mapping key-value pairs into structured JSON schemas.
- **Không dùng khi / Out of scope**: Guessing illegible numbers/signatures or bypassing document security/authenticity verification.

## Workflow / Quy trình thực hiện

1. **Classify Document & Layout (Nhận diện loại tài liệu & bố cục)**:
2. **Repair Common OCR Artifacts (Sửa lỗi nhận diện OCR phổ biến)**:
3. **Extract Key-Value Fields & Tables (Trích xuất trường thông tin & bảng biểu)**:
4. **Run Arithmetic & Consistency Checks (Kiểm tra chéo số học & logic)**:
5. **Tag Confidence & Missing Fields (Gắn cờ độ tin cậy & trường thiếu)**:
6. **Package Clean Output (Đóng gói đầu ra chuẩn hóa)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-document-scanner/SKILL.md](./skills/ai-document-scanner/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-document-scanner/references/templates.md](./skills/ai-document-scanner/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-document-scanner.git
```

### Antigravity (Plugin)
Copy `ai-document-scanner/` into your plugins directory / Chép thư mục `ai-document-scanner/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-document-scanner\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-document-scanner/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-document-scanner/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
