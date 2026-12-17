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

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-document-scanner/SKILL.md` and bilingual templates in `skills/ai-document-scanner/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Làm sạch văn bản OCR / Clean noisy OCR text: Fixing broken line wraps, header/footer artifacts, and corrupted Vietnamese diacritics"*
- *"Trích xuất hóa đơn & biên lai / Invoice & receipt parsing: Capturing vendor, tax ID, date, line items, VAT, and total with arithmetic checks"*
- *"Số hóa bảng biểu / Table reconstruction: Converting misaligned multi-column scans into clean Markdown tables or CSV"*

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
