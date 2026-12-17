---
name: ai-hrm
description: "Tổng hợp hồ sơ và báo cáo nhân sự: xây dựng dashboard nhân sự hàng tháng (Headcount, Turnover Rate, Absenteeism, Time-to-Hire), kế hoạch onboarding 30-60-90 ngày, tổng hợp đánh giá KPI/OKR và nhắc nhở tuân thủ Bộ luật Lao động Việt Nam (HĐLĐ, thử việc, phép năm, BHXH)."
metadata:
  code: "AI-50"
  title: "AI HRM"
  group: "Có thể thu phí"
  priority: null
  score: null
  target_users: "Phòng nhân sự"
  menu_categories: ["New Skills", "Business"]
  version: "1.0.0"
---

# AI HRM - Tổng hợp hồ sơ & Báo cáo nhân sự

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill hỗ trợ phòng nhân sự (HRBP, C&B, Tuyển dụng, HR Ops) chuẩn hóa dữ liệu hồ sơ nhân viên, xuất báo cáo quản trị nhân sự định kỳ, theo dõi hội nhập 30-60-90 ngày, tổng hợp đánh giá KPI/OKR và kiểm soát tuân thủ pháp luật lao động Việt Nam.

## Khi nào kích hoạt (When to Use)

- Khi cần lập báo cáo nhân sự tháng/quý với các chỉ số cốt lõi: Headcount, Turnover Rate, Absenteeism Rate, Time-to-Hire.
- Khi cần thiết kế lộ trình onboarding 30-60-90 ngày cho nhân sự mới hoặc cấp quản lý mới nhận việc.
- Khi cần tổng hợp, chuẩn hóa và phân loại kết quả đánh giá hiệu suất KPI/OKR theo phòng ban hoặc toàn công ty.
- Khi cần rà soát danh sách hồ sơ nhân sự để phát hiện các mốc tuân thủ theo Bộ luật Lao động 2019 (hết hạn thử việc, tái ký HĐLĐ, tồn phép năm, đóng BHXH/BHYT/BHTN).
- Khi cần chuẩn bị tài liệu họp giao ban Ban Giám đốc về biến động nhân sự và chi phí tuyển dụng/giữ chân.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Khi dữ liệu đầu vào chưa đầy đủ, áp dụng các mặc định chuẩn dưới đây và đánh dấu phần cần HR xác nhận lại:

| Nhóm thông tin | Đầu vào kỳ vọng | Mặc định thông minh (Smart Defaults) |
|---|---|---|
| **Quy mô & Cơ cấu** | Danh sách nhân sự theo phòng ban, cấp bậc, loại hợp đồng | Doanh nghiệp SME 30-200 nhân sự, chia theo Khối Vận hành, Kinh doanh, Hỗ trợ |
| **Biến động kỳ báo cáo** | Số tuyển mới, nghỉ việc (tự nguyện/bắt buộc), ngày công nghỉ | Kỳ báo cáo theo tháng dương lịch; tính Turnover = Nghỉ việc / Headcount TB |
| **Chu kỳ đánh giá** | Dữ liệu điểm KPI (%) hoặc tiến độ OKR (0.0-1.0) | Thang xếp loại 4-5 bậc (Xuất sắc, Vượt kỳ vọng, Đạt, Cần cải thiện) |
| **Khung pháp lý** | Loại HĐLĐ, ngày vào làm, ngày hết thử việc, số phép đã dùng | Áp dụng Bộ luật Lao động 2019 (VN): thử việc tối đa 60 ngày (ĐH trở lên), phép năm cơ bản 12 ngày/năm |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Kiểm tra chất lượng dữ liệu & Chuẩn hóa hồ sơ
1. Rà soát tính đầy đủ của hồ sơ nhân sự: Mã NV, Họ tên, Phòng ban, Ngày nhận việc, Loại HĐLĐ, Ngày hết hạn HĐ, Mức lương đóng BHXH, Quỹ phép năm.
2. Đánh dấu các trường bị thiếu hoặc sai lệch:
   - Nhân viên đã quá ngày kết thúc thử việc nhưng chưa cập nhật trạng thái ký HĐ chính thức.
   - Nhân sự đang đóng BHXH lệch mức hoặc chưa đối chiếu mã số BHXH.
   - Dữ liệu chấm công thiếu ngày công chuẩn để tính tỷ lệ vắng mặt.

### Bước 2: Tính toán Bộ chỉ số Dashboard Nhân sự hàng tháng
1. **Headcount**: Tổng nhân sự đầu kỳ, tuyển mới, nghỉ việc, cuối kỳ (phân theo phòng ban & loại hợp đồng).
2. **Turnover Rate (%)**: `(Số nhân sự nghỉ việc trong kỳ / Trung bình Headcount đầu & cuối kỳ) × 100`. Tách riêng tỷ lệ nghỉ việc tự nguyện (Voluntary) và ngoài ý muốn (Involuntary) cũng như nghỉ việc trong thời gian thử việc (Early Attrition < 90 ngày).
3. **Absenteeism Rate (%)**: `(Tổng ngày vắng mặt không phép hoặc nghỉ ốm đột xuất / Tổng ngày công chuẩn) × 100`.
4. **Time-to-Hire (ngày)**: Trung bình số ngày từ khi mở yêu cầu tuyển dụng (hoặc nhận CV đạt chuẩn) đến khi ứng viên ký offer.

### Bước 3: Tổng hợp đánh giá KPI/OKR & Lộ trình Onboarding 30-60-90
1. **Đánh giá hiệu suất**: Thống kê phân phối điểm KPI/OKR theo phòng ban, xác định nhóm nhân sự tiềm năng cao (Top performers) và nhóm cần kế hoạch cải thiện hiệu suất (PIP). Đối chiếu tỷ lệ phân bổ để phát hiện tình trạng chấm điểm quá lỏng hoặc quá chặt giữa các trưởng bộ phận.
2. **Onboarding 30-60-90**:
   - **30 ngày đầu**: Văn hóa, quy trình nội bộ, công cụ làm việc, nắm rõ JD và kỳ vọng.
   - **60 ngày tiếp**: Thực thi độc lập các đầu việc chính, nhận phản hồi 1-on-1 giữa kỳ vào ngày thứ 45.
   - **90 ngày**: Đạt KPI chuẩn vị trí, hoàn thành đánh giá thử việc trước hạn tối thiểu 7 ngày và chốt lộ trình phát triển 6 tháng tiếp theo.

### Bước 4: Rà soát tuân thủ Bộ luật Lao động Việt Nam
Tạo danh sách cảnh báo theo mốc thời gian (trước 15-30 ngày):
- **Thử việc**: Tối đa 180 ngày (quản lý doanh nghiệp), 60 ngày (cao đẳng/đại học trở lên), 30 ngày (trung cấp/công nhân kỹ thuật), 6 ngày (lao động khác); lương thử việc tối thiểu 85% lương chính thức.
- **Hợp đồng lao động (HĐLĐ)**: Theo dõi thời hạn HĐLĐ xác định thời hạn (tối đa 36 tháng, chỉ ký nối tiếp tối đa 2 lần trước khi chuyển sang không xác định thời hạn).
- **Phép năm**: 12 ngày/năm (điều kiện bình thường), cộng thêm 1 ngày mỗi 5 năm thâm niên; cảnh báo nhân sự tồn phép lớn vào Q4 để lên kế hoạch nghỉ bù/thanh toán đúng quy định.
- **BHXH/BHYT/BHTN**: Đối soát thời điểm tăng/giảm lao động (trước ngày 25 hàng tháng hoặc theo quy định cơ quan BHXH địa phương) cho nhân sự ký HĐLĐ từ đủ 01 tháng trở lên.

### Bước 5: Phân tích nguyên nhân biến động & Đề xuất giữ chân nhân sự
1. Đối chiếu dữ liệu **Exit Interview** (lý do nghỉ việc chính: thu nhập, quản lý trực tiếp, áp lực công việc, cơ hội thăng tiến) theo từng phòng ban.
2. Tính toán chi phí thay thế ước tính (`1.5x - 3x` lương tháng cho vị trí chuyên môn) khi tỷ lệ nghỉ việc vượt ngưỡng cảnh báo.
3. Đề xuất 2-3 hành động can thiệp ngắn hạn cho tháng tới:
   - Điều chỉnh nguồn tuyển dụng hoặc rút ngắn quy trình phỏng vấn cho vị trí có Time-to-Hire `> 35 ngày`.
   - Tổ chức buổi đối thoại 1-on-1 giữa HRBP và nhân sự trọng yếu ở phòng ban có Turnover tăng đột biến.
   - Rà soát lại cơ cấu phụ cấp/thưởng KPI nếu nhóm nhân sự đạt KPI cao có dấu hiệu rời đi.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Tóm tắt điều hành Nhân sự (HR Executive Summary)**: 3-5 điểm nhấn quan trọng nhất trong kỳ và các rủi ro cần Ban Giám đốc quyết định.
2. **Bảng Dashboard Chỉ số Nhân sự**: Trình bày Headcount, Turnover, Absenteeism, Time-to-Hire kèm so sánh tháng trước (MoM) và ngưỡng cảnh báo.
3. **Báo cáo tổng hợp KPI/OKR & Tiến độ Onboarding**: Phân loại hiệu suất theo phòng ban và tình trạng nhân sự đang thử việc.
4. **Danh sách nhắc việc Tuân thủ Pháp lý (Compliance Alerts)**: Bảng hành động theo mức độ khẩn cấp (Đỏ: < 7 ngày; Vàng: 7-30 ngày).
5. **Khuyến nghị hành động cho HRBP & C&B**: Các đầu việc cụ thể cho tháng tới kèm người phụ trách và thời hạn.
6. **Phụ lục Chỉ số Tuyển dụng & Giữ chân**: Theo dõi nguồn ứng viên hiệu quả nhất và tỷ lệ đạt thử việc (Pass Probation Rate) theo từng phòng ban.
7. **Kế hoạch truyền thông nội bộ (nếu có biến động lớn)**: Ghi chú các thông điệp cần thống nhất với trưởng bộ phận khi thay đổi chính sách phép, thưởng hoặc cơ cấu nhóm.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Công thức tính Headcount, Turnover Rate, Absenteeism và Time-to-Hire nhất quán và minh bạch số liệu gốc.
- [ ] Tách bạch tỷ lệ nghỉ việc tự nguyện (Voluntary), ngoài ý muốn (Involuntary) và nghỉ việc trong giai đoạn thử việc để phản ánh đúng nguyên nhân.
- [ ] Kế hoạch onboarding 30-60-90 ngày có đầu ra đo lường được (deliverables), mốc review ngày 45 và người hướng dẫn (buddy/manager).
- [ ] Các nhắc nhở pháp lý (thử việc, HĐLĐ, phép năm, BHXH) bám sát Bộ luật Lao động 2019 và có ghi chú tham khảo bộ phận pháp chế khi có ngoại lệ.
- [ ] Không làm lộ thông tin nhạy cảm cá nhân (CCCD, tài khoản ngân hàng, mức lương chi tiết từng cá nhân) trong phần tóm tắt chung nếu không được phân quyền.
- [ ] Mọi giả định khi thiếu dữ liệu chấm công, định biên hoặc phân loại nghỉ việc đều được đánh dấu `[Giả định]` để HR đối soát trước khi gửi Ban Giám đốc.
- [ ] Đã áp dụng đúng biểu mẫu chuẩn tại [references/templates.md](./references/templates.md).

### Lưu ý bảo mật & Quản trị dữ liệu nhân sự
- Khi xuất báo cáo chia sẻ rộng cho cấp trưởng phòng, chỉ hiển thị số liệu tổng hợp theo phòng ban và danh sách nhân sự thuộc phạm vi quản lý trực tiếp.
- Lưu trữ riêng bảng lương và hồ sơ pháp lý nhạy cảm ở phân quyền C&B, không đính kèm nguyên bản vào email tổng hợp chung.
- Đối chiếu lại các mốc thời gian đóng/báo tăng giảm BHXH hàng tháng với quy định cập nhật của cơ quan BHXH địa phương.
- Định kỳ 6 tháng rà soát lại ma trận phân quyền truy cập hồ sơ nhân sự (HRIS/Google Drive) để thu hồi quyền đối với nhân sự đã chuyển bộ phận hoặc nghỉ việc.
- Lưu trữ bản ghi lịch sử thay đổi phụ lục hợp đồng và quyết định điều chỉnh lương nhằm phục vụ kiểm toán nội bộ và thanh tra lao động khi cần thiết.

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
