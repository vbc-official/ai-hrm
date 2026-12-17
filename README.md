# AI HRM (`AI-50`)

> **Tổng hợp hồ sơ và báo cáo nhân sự.** — Dành cho **Phòng nhân sự** | Phân nhóm: **Có thể thu phí** | Danh mục: `New Skills, Business`

Tổng hợp hồ sơ và báo cáo nhân sự.

---

## Khi nào sử dụng (When to Use)

- Khi cần lập báo cáo nhân sự tháng/quý với các chỉ số cốt lõi: Headcount, Turnover Rate, Absenteeism Rate, Time-to-Hire.
- Khi cần thiết kế lộ trình onboarding 30-60-90 ngày cho nhân sự mới hoặc cấp quản lý mới nhận việc.
- Khi cần tổng hợp, chuẩn hóa và phân loại kết quả đánh giá hiệu suất KPI/OKR theo phòng ban hoặc toàn công ty.
- Khi cần rà soát danh sách hồ sơ nhân sự để phát hiện các mốc tuân thủ theo Bộ luật Lao động 2019 (hết hạn thử việc, tái ký HĐLĐ, tồn phép năm, đóng BHXH/BHYT/BHTN).
- Khi cần chuẩn bị tài liệu họp giao ban Ban Giám đốc về biến động nhân sự và chi phí tuyển dụng/giữ chân.

## Quy trình thực hiện (Workflow)

1. Rà soát tính đầy đủ của hồ sơ nhân sự: Mã NV, Họ tên, Phòng ban, Ngày nhận việc, Loại HĐLĐ, Ngày hết hạn HĐ, Mức lương đóng BHXH, Quỹ phép năm.
2. Đánh dấu các trường bị thiếu hoặc sai lệch:
3. **Headcount**: Tổng nhân sự đầu kỳ, tuyển mới, nghỉ việc, cuối kỳ (phân theo phòng ban & loại hợp đồng).
4. **Turnover Rate (%)**: `(Số nhân sự nghỉ việc trong kỳ / Trung bình Headcount đầu & cuối kỳ) × 100`. Tách riêng tỷ lệ nghỉ việc tự nguyện (Voluntary) và ngoài ý muốn (Involuntary) cũng như nghỉ việc trong thời gian thử việc (Early Attrition < 90 ngày).
5. **Absenteeism Rate (%)**: `(Tổng ngày vắng mặt không phép hoặc nghỉ ốm đột xuất / Tổng ngày công chuẩn) × 100`.
6. **Time-to-Hire (ngày)**: Trung bình số ngày từ khi mở yêu cầu tuyển dụng (hoặc nhận CV đạt chuẩn) đến khi ứng viên ký offer.

## Tài liệu bên trong

- [skills/ai-hrm/SKILL.md](./skills/ai-hrm/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-hrm/references/templates.md](./skills/ai-hrm/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-hrm.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-hrm/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-hrm\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-hrm/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-hrm/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
