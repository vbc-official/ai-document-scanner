---
name: ai-document-scanner
description: >
  Extract, clean, structure, and validate OCR text and tables from scanned documents.
  Trích xuất, làm sạch, chuẩn hóa văn bản và bảng biểu từ ảnh chụp tài liệu.
metadata:
  title: "AI Document Scanner"
  group: "Global Bilingual"
  target_users: "Admin, Finance, Operations / Hành chính, Kế toán, Vận hành"
  menu_categories:
    - "Documents"
    - "Automation"
  version: "1.0.0"
---

# AI Document Scanner

Extract, repair, and structure raw OCR output, photos, or scanned PDFs (invoices, receipts, ID cards, forms, and tables) into clean Markdown, CSV, or JSON with explicit verification flags.
Trích xuất, sửa lỗi và chuẩn hóa dữ liệu từ văn bản OCR, ảnh chụp hoặc PDF scan (hóa đơn, biên lai, giấy tờ tùy thân, biểu mẫu, bảng biểu) sang Markdown, CSV hoặc JSON kèm cảnh báo kiểm chứng rõ ràng.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Làm sạch văn bản OCR / Clean noisy OCR text**: Fixing broken line wraps, header/footer artifacts, and corrupted Vietnamese diacritics.
- **Trích xuất hóa đơn & biên lai / Invoice & receipt parsing**: Capturing vendor, tax ID, date, line items, VAT, and total with arithmetic checks.
- **Số hóa bảng biểu / Table reconstruction**: Converting misaligned multi-column scans into clean Markdown tables or CSV.
- **Trích xuất hồ sơ & giấy tờ / Form & ID-card field extraction**: Mapping key-value pairs into structured JSON schemas.
- **Không dùng khi / Out of scope**: Guessing illegible numbers/signatures or bypassing document security/authenticity verification.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Purpose / Mục đích | Smart Default / Mặc định thông minh |
| :--- | :--- | :--- |
| Source Content / Nội dung nguồn | Raw OCR text, image, or PDF scan | Process all visible pages/sections |
| Document Type / Loại tài liệu | Invoice, Receipt, ID, Contract, Table | Auto-detect from layout & keywords |
| Output Format / Định dạng xuất | Markdown, JSON, CSV, or Clean Text | Markdown summary + structured table/JSON |
| Strictness / Mức độ kiểm chứng | Flag uncertain or blurred characters | Always flag low-confidence text `[UNREADABLE]` |

- **Zero-Guessing Integrity Rule**: Never silently invent or auto-complete blurred numbers, tax IDs, dates, or names. Mark unclear spans as `[UNREADABLE]` or `[VERIFY: <best_guess>]`.
- **Locale & Number Formatting Rule**: Preserve awareness of regional formats - Vietnam uses `.` for thousands and `,` for decimals (`1.250.000,50 VND`) and `DD/MM/YYYY` dates, while US formats use `,` for thousands and `.` for decimals (`$1,250.50`) and `MM/DD/YYYY`.

### Common OCR Artifact Repair Table (Bảng sửa lỗi OCR thường gặp)

| Artifact / Lỗi OCR | Context / Ngữ cảnh | Repaired / Chuẩn hóa |
| :--- | :--- | :--- |
| `l` / `I` <-> `1` | Invoice IDs, dates, totals | `000l245` -> `0001245`, `lD` -> `ID` |
| `O` <-> `0` | Tax IDs, prices, years | `291O2` -> `29102`, `T0TAL` -> `TOTAL` |
| `S` <-> `5`, `B` <-> `8` | Amounts, serial numbers | Verify against line-item math before fixing |
| Broken VI diacritics | Vietnamese headers/items | `H6a d0n` -> `Hóa đơn`, `C0ng ty` -> `Công ty` |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Classify Document & Layout (Nhận diện loại tài liệu & bố cục)**:
   - Identify document type (VAT Invoice, POS Receipt, National ID, Bank Statement, General Form) and reading order (single-column, multi-column, or tabular).
2. **Repair Common OCR Artifacts (Sửa lỗi nhận diện OCR phổ biến)**:
   - Fix character confusions using context: `l / 1 / I`, `O / 0`, `S / 5`, `B / 8`, `rn / m`.
   - Restore broken Vietnamese diacritics only when unambiguous from surrounding vocabulary (e.g., `H6a d0n` -> `Hóa đơn`, `C0ng ty` -> `Công ty`).
   - Remove scanning noise (page numbers, repeated watermarks, broken hyphenations).
3. **Extract Key-Value Fields & Tables (Trích xuất trường thông tin & bảng biểu)**:
   - Normalize dates (`YYYY-MM-DD` alongside original format), currencies (`VND`, `USD`), and numeric separators.
   - Reconstruct table rows and columns accurately without shifting cells.
4. **Run Arithmetic & Consistency Checks (Kiểm tra chéo số học & logic)**:
   - For invoices/receipts: verify `Quantity x Unit Price = Line Total`, `Sum(Line Totals) + Tax = Grand Total`.
   - Flag any discrepancy explicitly as `[MATH_MISMATCH]`.
5. **Tag Confidence & Missing Fields (Gắn cờ độ tin cậy & trường thiếu)**:
   - Mark missing required fields as `null` or `[MISSING]`, and blurry characters as `[UNREADABLE]`.
   - When an entire line or stamp is obscured by glare or fold creases, note the exact region so the user can re-scan.
6. **Package Clean Output (Đóng gói đầu ra chuẩn hóa)**:
   - Deliver both human-readable Markdown and machine-ready JSON/CSV as appropriate.
   - Include a concise audit note listing every repaired OCR artifact so reviewers can spot-check changes quickly.
   - Preserve original document IDs and reference codes verbatim alongside normalized dates.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Document Metadata & Confidence Summary (Thông tin tổng quan & độ tin cậy)**:
   - Document Type, Language, Overall Clarity (`High` / `Medium` / `Needs Review`).
   - Arithmetic & Schema Validation Status (`PASS` / `MISMATCH` / `INCOMPLETE`).
2. **Extracted Key-Value Fields (Bảng trường thông tin chính)**:
   - Clean Markdown table for human review (`Field` | `Normalized Value` | `OCR Note`).
   - Structured JSON block with standardized keys (`YYYY-MM-DD` dates, numeric totals).
3. **Reconstructed Line Items / Tables (Bảng chi tiết hàng hóa / dữ liệu - nếu có)**:
   - Aligned Markdown table (or CSV block) preserving exact row order.
   - Explicit subtotal, tax, discount, and grand total verification.
4. **Verification Flags (Danh sách điểm cần người dùng kiểm tra lại)**:
   - Explicit list of `[UNREADABLE]`, `[VERIFY: ...]`, `[MISSING]`, or `[MATH_MISMATCH]` items.
   - Summary of all repaired OCR artifacts for fast human spot-checking.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **No Hallucinated Data**: Unclear digits/words are marked `[UNREADABLE]` or `[VERIFY]`, never guessed.
- [ ] **OCR Artifacts Cleaned**: Broken line breaks and obvious `O/0`, `l/1`, or diacritic glitches are repaired.
- [ ] **Math Verified**: Invoice/receipt subtotals, taxes, and totals are cross-checked.
- [ ] **Schema Consistency**: Dates (`YYYY-MM-DD`), numbers, and column counts are uniform across all rows.
- [ ] **Locale Integrity**: Vietnamese (`.` thousands) and US (`,` thousands) separators are interpreted accurately.
- [ ] **Missing Fields Flagged**: Absent required fields are explicitly marked `null` or `[MISSING]`.
- [ ] **Privacy & Safety**: Sensitive IDs are handled accurately without adding unverified commentary.
- [ ] **Templates Verified**: Output format aligns with [references/templates.md](./references/templates.md).

See [references/templates.md](./references/templates.md) for complete English and Vietnamese OCR extraction examples.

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
