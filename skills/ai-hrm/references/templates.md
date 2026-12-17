# Templates & Ví dụ thực tế - AI HRM

Tài liệu gồm các mẫu biểu chuẩn hóa cho phòng nhân sự và một ví dụ báo cáo nhân sự hàng tháng hoàn chỉnh theo bối cảnh doanh nghiệp Việt Nam.

---

## Template 1: Bảng Dashboard Nhân sự Tháng (HR Monthly Snapshot)

| Chỉ số (KPI) | Công thức chuẩn | Kỳ trước | Kỳ này | Biến động | Ngưỡng cảnh báo |
|---|---|---|---|---|---|
| **Headcount cuối kỳ** | `Đầu kỳ + Tuyển mới - Nghỉ việc` | `{N_1}` | `{N_2}` | `{+/-%}` | Theo định biên |
| **Turnover Rate (Tổng)** | `(Nghỉ việc / TB Headcount) × 100` | `{%}` | `{%}` | `{+/- đpt}` | `> 3%/tháng` |
| **Voluntary Turnover** | `(Nghỉ tự nguyện / TB Headcount) × 100` | `{%}` | `{%}` | `{+/- đpt}` | `> 2%/tháng` |
| **Absenteeism Rate** | `(Ngày vắng / Tổng ngày công chuẩn) × 100` | `{%}` | `{%}` | `{+/- đpt}` | `> 2.5%` |
| **Time-to-Hire** | `TB số ngày từ mở job đến ký Offer` | `{Ngày}` | `{Ngày}` | `{+/- ngày}` | `> 35 ngày` |

### Bảng tổng hợp Đánh giá KPI / OKR theo Phòng ban
| Phòng ban | Tổng NV đánh giá | Xuất sắc (>=110%) | Đạt kỳ vọng (85-109%) | Cần cải thiện (<85%) | Ghi chú hành động |
|---|---|---|---|---|---|
| `{Phòng Kinh doanh}` | `{N}` | `{N (%) }` | `{N (%) }` | `{N (%) }` | `{Thưởng / Lập PIP}` |
| `{Phòng Vận hành}` | `{N}` | `{N (%) }` | `{N (%) }` | `{N (%) }` | `{Đào tạo bổ sung}` |

---

## Template 2: Kế hoạch Onboarding 30-60-90 ngày & Danh sách Tuân thủ

### Lộ trình Onboarding chuẩn (Áp dụng cho nhân sự mới)
- **Ngày 1-30 (Hòa nhập & Nắm quy trình)**: Hoàn tất hồ sơ nhân sự, ký HĐ thử việc, học văn hóa & nội quy, làm quen công cụ, hoàn thành `1` đầu việc nhỏ dưới sự hướng dẫn của Buddy.
- **Ngày 31-60 (Thực thi độc lập)**: Tự chủ `70-80%` đầu việc theo JD, tham gia họp review 1-on-1 với Quản lý trực tiếp vào ngày thứ 45 để điều chỉnh kỳ vọng.
- **Ngày 61-90 (Đánh giá & Cam kết)**: Đạt tối thiểu `80%` KPI vị trí, hoàn tất biểu mẫu đánh giá thử việc trước ngày hết hạn tối thiểu `7 ngày`, ký HĐLĐ chính thức và chốt mục tiêu 6 tháng.

### Bảng nhắc việc Tuân thủ Bộ luật Lao động VN (Compliance Checklist)
| Mã NV | Họ tên | Phòng ban | Mốc cần xử lý | Ngày đến hạn | Quy định tham chiếu (BLLĐ 2019) | Mức độ |
|---|---|---|---|---|---|---|
| `{NV01}` | `{Tên}` | `{Khối}` | `Hết hạn thử việc 60 ngày` | `{DD/MM}` | `Lương thử việc >= 85%; thông báo kết quả trước khi hết hạn` | `Đỏ (<7d)` |
| `{NV02}` | `{Tên}` | `{Khối}` | `Hết hạn HĐLĐ 12 tháng lần 2` | `{DD/MM}` | `Ký tiếp phải chuyển sang HĐ không xác định thời hạn` | `Vàng (<30d)` |
| `{NV03}` | `{Tên}` | `{Khối}` | `Báo tăng BHXH kỳ tháng` | `{25/MM}` | `HĐLĐ từ đủ 01 tháng trở lên thuộc diện tham gia BHXH bắt buộc` | `Vàng (<30d)` |

---

## Ví dụ thực tế (Worked Example - Công ty Thương mại Dịch vụ 85 nhân sự)

**Ngữ cảnh**: Báo cáo nhân sự tháng 09/2026 tại TP.HCM (Headcount đầu kỳ: 82, tuyển mới: 5, nghỉ việc: 2 - trong đó 1 nghỉ tự nguyện, 1 không đạt thử việc).

### 1. Chỉ số Dashboard tháng 09/2026
- **Headcount cuối kỳ**: `82 + 5 - 2 = 85 nhân sự` (Kinh doanh: 38, Vận hành: 32, Hỗ trợ: 15).
- **Headcount trung bình**: `(82 + 85) / 2 = 83.5`.
- **Turnover Rate**: `(2 / 83.5) × 100 = 2.40%` (Voluntary: `1.20%` - nằm trong ngưỡng an toàn `< 2%`).
- **Absenteeism Rate**: Tổng `42 ngày nghỉ ốm/việc riêng không phép` trên `1,870 ngày công chuẩn` = `2.25%`.
- **Time-to-Hire**: Trung bình `28 ngày` (riêng vị trí Senior Performance Marketing mất `41 ngày` - vượt ngưỡng 35 ngày).

### 2. Tổng hợp KPI/OKR Quý 3 (80 nhân sự chính thức)
- **Xuất sắc (>= 110% KPI)**: 12 người (15%) - đề xuất thưởng nóng & xem xét lộ trình thăng tiến.
- **Đạt kỳ vọng (85% - 109% KPI)**: 58 người (72.5%).
- **Cần cải thiện (< 85% KPI)**: 10 người (12.5%) - lập kế hoạch PIP 30 ngày cho 3 nhân sự dưới 70%.

### 3. Cảnh báo Tuân thủ Pháp lý đầu tháng 10
- **Đỏ**: 02 nhân sự Sales hết hạn thử việc 60 ngày vào `06/10` -> HR gửi form đánh giá cho Sales Manager hoàn tất trước `03/10` và chuẩn bị báo tăng BHXH kỳ tháng 10.
- **Vàng**: 04 nhân sự khối Vận hành còn tồn `> 8 ngày phép năm` -> Nhắc trưởng bộ phận điều phối lịch nghỉ rải đều trong Q4/2026.

### 4. Hành động đề xuất cho HRBP & Tuyển dụng tháng 10
- Mở rộng nguồn tìm kiếm ứng viên Performance Marketing qua cộng đồng chuyên môn để kéo `Time-to-Hire` từ 41 ngày xuống dưới 30 ngày.
- Tổ chức khảo sát nhanh (Pulse Survey) 5 câu hỏi tại khối Kinh doanh nhằm duy trì `Voluntary Turnover` dưới `1.5%` trong mùa cao điểm Q4.
