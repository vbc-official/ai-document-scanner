# AI Document Scanner - Bilingual Templates & Examples

Reference templates for cleaning OCR text, extracting structured fields, and flagging verification issues in English and Vietnamese.
Mẫu chuẩn hóa dữ liệu OCR song ngữ Anh - Việt cho hóa đơn, biên lai và bảng biểu.

---

## 1. English Template: Noisy Expense Receipt -> Verified JSON & Table

**Input (Raw OCR Snippet)**:
```text
ACME COFFEE R0ASTERS
123 Main St - Tax lD: 94-38291O2
Date: 2026/05/14  Receipt #A-0049
2x Latte Grande   $5.50    $11.00
1x Croissant      $4.25     $4.25
Subtota1:                  $15.25
Tax (8%):                   $1.22
T0TAL:                     $16.47
Card: **** 88[?]1
```

**Structured Output**:

### Document Summary
- **Document Type**: POS Expense Receipt
- **Clarity**: Medium (1 obscured card digit flagged)
- **Arithmetic Check**: `11.00 + 4.25 = 15.25`; `15.25 + 1.22 = 16.47` -> **PASS**

### Structured JSON
```json
{
  "vendor": "ACME COFFEE ROASTERS",
  "tax_id": "94-3829102",
  "date": "2026-05-14",
  "receipt_number": "A-0049",
  "currency": "USD",
  "line_items": [
    { "item": "Latte Grande", "qty": 2, "unit_price": 5.50, "line_total": 11.00 },
    { "item": "Croissant", "qty": 1, "unit_price": 4.25, "line_total": 4.25 }
  ],
  "subtotal": 15.25,
  "tax": 1.22,
  "total": 16.47,
  "payment_last4": "88[UNREADABLE]1"
}
```

### Verification Flags
- Repaired OCR artifacts: `R0ASTERS` -> `ROASTERS`, `lD` -> `ID`, `291O2` -> `29102`, `Subtota1` -> `Subtotal`, `T0TAL` -> `TOTAL`.
- `[UNREADABLE]`: Third digit of `payment_last4` (`88[?]1`) requires visual confirmation.

---

## 2. Vietnamese Template: Hóa Đơn GTGT (OCR Nhiễu) -> Bảng Chuẩn Hóa

**Đầu vào (OCR thô bị lỗi dấu & ký tự)**:
```text
C0NG TY TNHH GIAI PHAP S0 ABC
MST: 0312345678 - Ngay: 15/O8/2026
So hoa don: 000l245
1. Dich vu tu van phan mem | SL: 1 | Don gia: 10.000.000 | Thanh tien: 10.000.000
2. Thue GTGT 8%: 800.000
Tong cong thanh toan: 10.800.000 VND
Nguoi mua: Nguyen Van [mo]
```

**Đầu ra chuẩn hóa**:

### Tổng quan tài liệu
- **Loại tài liệu**: Hóa đơn Giá trị gia tăng (GTGT)
- **Độ rõ nét**: Trung bình (tên người mua bị mờ)
- **Kiểm tra số học**: `10.000.000 + 800.000 = 10.800.000 VND` -> **KHỚP**

### Thông tin chính (Key-Value)
| Trường thông tin | Giá trị chuẩn hóa | Ghi chú OCR |
| :--- | :--- | :--- |
| Đơn vị bán | Công ty TNHH Giải pháp Số ABC | Sửa `C0NG TY`, `S0` |
| Mã số thuế (MST) | `0312345678` | Hợp lệ (10 chữ số) |
| Ngày hóa đơn | `2026-08-15` (15/08/2026) | Sửa `O8` -> `08` |
| Số hóa đơn | `0001245` | Sửa `l` -> `1` |
| Người mua hàng | `Nguyen Van [UNREADABLE]` | Cần đối chiếu ảnh gốc |
| Tổng thanh toán | `10,800,000 VND` | Khớp tiền hàng + VAT 8% |

### Danh sách cần kiểm tra (Verification Flags)
- `[UNREADABLE]`: Tên đệm/tên của `Người mua` bị mờ ở cuối dòng, không tự suy đoán.
