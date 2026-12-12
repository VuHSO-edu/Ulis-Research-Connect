# SPEC — ULIS Research Connect (Landing Page)

> **Phạm vi:** Đợt T3 — Landing Page giới thiệu dự án, minh họa trải nghiệm tìm/làm/đăng khảo sát và thu thập đăng ký sử dụng chính thức.  
> **Trạng thái:** Sẵn sàng triển khai (`ready-for-agent`)  
> **Tài liệu nguồn:** `CK.md` (8 mục blueprint + assets), `GK.md` (số liệu khảo sát 111 SV ULIS), `Idea.md` (bối cảnh & mục tiêu), `ui-ux-pro-max` Design System & Web Landing Page Best Practices.

---

## 1. Problem Statement & Value Proposition

### Vấn đề thực tế (theo `GK.md` & `Idea.md`)
- **Người tạo khảo sát** (sinh viên ULIS làm môn học, NCKH, khóa luận, CLB) khó tìm đủ số lượng phản hồi, đặc biệt với nhóm đối tượng cụ thể. Kênh chia sẻ hiện tại phân tán (mạng xã hội, nhóm lớp, bạn bè), tốn thời gian và thiếu công cụ phân loại theo chủ đề/đối tượng.
- **Người tham gia khảo sát** thiếu động lực do khảo sát quá dài, không rõ mục đích/cách sử dụng dữ liệu và chưa có quyền lợi cụ thể → dẫn đến trả lời hời hợt, ảnh hưởng chất lượng dữ liệu.
- **Số liệu minh chứng (`GK.md`):** Khảo sát **111 sinh viên ULIS** cho thấy **52,3%** đánh giá cơ chế **"Cho và Nhận"** (tích điểm khi làm khảo sát để đổi lượt tiếp cận cho khảo sát của mình) là khả thi và mong muốn có cơ chế tích điểm rõ ràng.

### Giải pháp trên Landing Page
Landing page **ULIS Research Connect** trình bày trực quan mô hình trung gian kết nối sinh viên tạo khảo sát và người tham gia phù hợp thông qua:
1. **Minh bạch thông tin:** Hiển thị rõ mục đích, chủ đề, thời gian dự kiến và điểm thưởng trước khi làm.
2. **Cơ chế "Cho và Nhận" (Reciprocal Economy):** Lấy cảm hứng UX từ *SurveyCircle* — tách biệt nền tảng kết nối với công cụ thu thập dữ liệu (Google Forms) để đảm bảo quyền riêng tư, giảm tải nhận thức và tạo động lực tham gia hai chiều.
3. **Trải nghiệm tương tác ngay trên trang:** Cho phép tìm kiếm/lọc và bấm làm **3 khảo sát Google Form thật**, thử luồng **đăng khảo sát → chờ phê duyệt**, xem **feedback người dùng thử nghiệm**, và **đăng ký nhận thông báo bản chính thức**.

---

## 2. Design System & Visual Direction (`ui-ux-pro-max` + `CK.md`)

### Phong cách & Bố cục
- **Style:** Minimalism & Clean Academic Trust — nhiều khoảng trắng (whitespace), phân cấp thị giác rõ ràng, tập trung vào khả năng đọc và chuyển đổi (CRO).
- **Tone màu chủ đạo (`CK.md`):** **Xanh dương – Trắng** (Academic Blue & Clean White), đảm bảo độ tương phản **WCAG AA ≥ 4.5:1** cho mọi văn bản và nút bấm.

### Bảng màu (CSS Custom Properties)
| Token | Hex | Vai trò sử dụng |
|---|---|---|
| `--color-primary` | `#1E3A8A` | Xanh dương đậm (Logo accent, tiêu đề nổi bật, footer/hero highlight) |
| `--color-primary-action` | `#2563EB` | Nút CTA chính ("Tìm khảo sát", "Đăng khảo sát", "Làm khảo sát") |
| `--color-primary-hover` | `#1D4ED8` | Trạng thái hover của CTA chính |
| `--color-secondary` | `#3B82F6` | Nhấn phụ, badge điểm thưởng, icon highlight |
| `--color-bg` | `#FFFFFF` | Nền trang chính |
| `--color-bg-subtle` | `#F8FAFC` | Nền xen kẽ giữa các section (giới thiệu, feedback, đăng ký) |
| `--color-surface` | `#FFFFFF` | Nền thẻ (card) khảo sát, form, testimonial |
| `--color-text` | `#0F172A` | Văn bản chính (heading, body) |
| `--color-text-muted` | `#475569` | Văn bản phụ, mô tả ngắn, metadata |
| `--color-border` | `#DBEAFE` / `#E2E8F0` | Viền thẻ, ô nhập liệu |
| `--color-success` | `#059669` | Trạng thái hoàn thành / đã gửi |
| `--color-warning` | `#D97706` | Badge trạng thái **"Chờ phê duyệt"** |
| `--color-error` | `#DC2626` | Thông báo lỗi inline validation |

### Typography
- **Font chính:** `Be Vietnam Pro` (hoặc `Plus Jakarta Sans` + fallback `system-ui, sans-serif`) qua Google Fonts — hỗ trợ đầy đủ dấu tiếng Việt, nét hiện đại, dễ đọc trên cả desktop và mobile.
- **Tỉ lệ chữ:** Base `16px`, `line-height: 1.5–1.6` cho đoạn văn; Heading phân cấp rõ (`H1: 2.25rem–3rem`, `H2: 1.75rem–2.25rem`, `H3: 1.25rem`).

### Icon & Hình ảnh
- **Icons:** Dùng SVG chuẩn (**Lucide** hoặc **Heroicons**), **không dùng emoji làm icon UI**.
- **Assets có sẵn trong `assets/`:**
  - `assets/image1.png` — Ảnh minh họa sinh viên ngồi làm việc (dùng ở Hero).
  - `assets/image2.png` — Ảnh Trần Khánh Linh (Khoa NN&VH Anh).
  - `assets/image3.png` — Ảnh Trương Như Quỳnh (Khoa NN&VH Nhật Bản).

---

## 3. Cấu trúc Landing Page (8 mục theo `CK.md` + Best Practices)

### Thanh điều hướng trên cùng (Sticky Header)
- Tối giản, không chứa link thoát ra ngoài gây nhiễu chuyển đổi.
- Gồm: Logo + tên **ULIS Research Connect**, các anchor links cuộn mượt (`Giới thiệu`, `Lợi ích`, `Tìm khảo sát`, `Đăng khảo sát`, `Đánh giá`), và 1 nút CTA nhỏ (`Đăng ký ngay`).
- Trên mobile (`< 768px`): có nút menu hamburger đóng/mở rõ ràng, dễ bấm (`≥ 44×44px`).

### Mục 1: Đầu trang (Hero Section)
- **Logo:** Kích thước lớn, dễ nhận diện, đặt ở vị trí nổi bật đầu trang.
- **Slogan:** Đặt ngay gần logo (ví dụ: *"Kết nối nghiên cứu — Chia sẻ tri thức sinh viên ULIS"*).
- **Tên dự án (Tiếng Anh):** `ULIS Research Connect` (`H1`).
- **Mô tả (Tiếng Việt):** *"Nền tảng kết nối và chia sẻ khảo sát dành cho sinh viên Trường Đại học Ngoại ngữ - ĐHQGHN"*.
- **Micro-badge tin cậy:** *"Dành cho sinh viên ULIS · Dựa trên khảo sát 111 sinh viên"*.
- **2 nút CTA chính:**
  1. **Tìm khảo sát** (Primary button `#2563EB`) → cuộn mượt đến Mục 4.
  2. **Đăng khảo sát** (Secondary outline button) → cuộn mượt đến Mục 5.
- **Ảnh minh họa:** `assets/image1.png` hiển thị cân đối bên phải (desktop) hoặc bên dưới (mobile), có `alt` mô tả đầy đủ.

### Mục 2: Giới thiệu (Vấn đề & Tính năng nền tảng)
- **Cột 1 — Vấn đề sinh viên gặp phải:**
  - Người tạo khảo sát: thiếu phản hồi đúng đối tượng, chia sẻ phân tán qua nhóm chat/MXH, tốn thời gian.
  - Người tham gia: khảo sát dài, thiếu minh bạch mục đích/dữ liệu, thiếu động lực → trả lời hời hợt.
- **Cột 2 — Tính năng của ULIS Research Connect:**
  - Tập trung & phân loại khảo sát theo chủ đề, ngôn ngữ, đối tượng mục tiêu.
  - Hiển thị minh bạch thời gian hoàn thành & mục đích nghiên cứu.
  - Tích hợp liên kết biểu mẫu ngoài (Google Forms), bảo mật dữ liệu gốc cho người nghiên cứu.

### Mục 3: Các lợi ích của website & Cơ chế "Cho và Nhận"
- **Trực quan hóa cơ chế "Cho và Nhận" (3 bước):**
  1. **Tham gia khảo sát:** Chọn khảo sát phù hợp, biết trước thời gian & mục đích.
  2. **Tích điểm đóng góp:** Nhận điểm thưởng minh họa (1–3 điểm tùy độ dài).
  3. **Tăng lượt tiếp cận:** Dùng điểm để ưu tiên hiển thị khảo sát của bạn tới đúng sinh viên ULIS.
- **Lợi ích theo 2 nhóm đối tượng (`Idea.md`):**
  - *Dành cho người tạo khảo sát:* Tiết kiệm thời gian, tiếp cận đúng đối tượng, tăng tỷ lệ hoàn thành nghiêm túc.
  - *Dành cho người tham gia:* Chủ động chọn khảo sát ngắn/phù hợp, nhận quyền lợi điểm tích lũy công bằng.

### Mục 4: Tìm và làm khảo sát (Interactive Directory)
- **Thanh tìm kiếm & Lọc:**
  - Ô tìm kiếm theo tên khảo sát / từ khóa (lọc realtime ngay khi gõ, có nút xóa nhanh).
  - Bộ lọc nhanh theo chủ đề (Tất cả, Môi trường, Tiêu dùng, Đời sống sinh viên).
- **Danh sách 3 khảo sát mẫu thật từ `CK.md`:**
  Mỗi thẻ khảo sát hiển thị rõ: Tên khảo sát, Chủ đề, Thời gian dự kiến (minh họa), Điểm cộng (minh họa), Mục đích ngắn gọn, và nút **"Làm khảo sát"** (`target="_blank" rel="noopener noreferrer"`):
  1. **KHẢO SÁT NHẬN THỨC VÀ HÀNH VI TIẾT KIỆM ĐIỆN CỦA GIỚI TRẺ VIỆT NAM**
     - Thời gian dự kiến: ~3–5 phút · Điểm cộng: `+2 điểm`
     - Link: `https://docs.google.com/forms/d/e/1FAIpQLSfL2Gr8w-vsyzoGDuGdr8BOOOkemb0LoFtZmayEaZvyET9qxg/viewform`
  2. **Khảo sát hành vi mua sắm trên Shopee**
     - Thời gian dự kiến: ~3 phút · Điểm cộng: `+2 điểm`
     - Link: `https://docs.google.com/forms/d/e/1FAIpQLSe9NfJauM6Ew8yyoFfSbuesz8jQn9x0hC0HwdJUHtYWXZSPfw/viewform`
  3. **KHẢO SÁT VỀ ẢNH HƯỞNG CỦA THÓI QUEN NGỦ TỚI KẾT QUẢ HỌC TẬP CỦA SINH VIÊN ULIS**
     - Thời gian dự kiến: ~4–5 phút · Điểm cộng: `+3 điểm`
     - Link: `https://docs.google.com/forms/d/e/1FAIpQLSd-dLCMf049jkCHAfBIzX0a3h9Twz4M8_4nvXkHtFRbTth4Zw/viewform`
- **Empty state:** Nếu từ khóa không khớp khảo sát nào, hiển thị thông báo thân thiện kèm nút *"Xem tất cả khảo sát"*.

### Mục 5: Đăng khảo sát (Interactive Submission Flow)
- **Form gồm 4 trường bắt buộc (có `<label>` rõ ràng & dấu `*`):**
  1. **Tên khảo sát** (input text)
  2. **Chủ đề / Lĩnh vực** (select hoặc input gợi ý: Học tập & NCKH, Đời sống sinh viên, Tiêu dùng & Thị trường, Ngôn ngữ & Văn hóa, Môi trường & Xã hội, Khác)
  3. **Mô tả khảo sát** (textarea — khuyến khích ghi rõ mục đích & thời gian dự kiến)
  4. **Đường dẫn biểu mẫu** (input URL — kiểm tra định dạng `https://...` inline)
- **Hành vi khi bấm nút "Đăng khảo sát":**
  - Validate dữ liệu (không để trống, không chỉ có khoảng trắng, URL hợp lệ). Hiển thị lỗi ngay dưới trường nhập nếu sai.
  - Khi hợp lệ: hiển thị khối trạng thái **"Chờ phê duyệt"** rõ ràng (kèm tóm tắt tên khảo sát vừa gửi và thông báo ban quản trị sẽ kiểm duyệt trước khi hiển thị công khai), có nút *"Đăng thêm khảo sát khác"*.
  - *(Lưu ý phạm vi T3: không cần backend thật; có thể lưu tạm danh sách chờ duyệt trong `sessionStorage` để minh họa trực quan trên giao diện).*

### Mục 6: Feedback của người đã sử dụng bản thử nghiệm (Social Proof)
Hiển thị 2 thẻ đánh giá cân đối, có ảnh chân dung (`object-cover`, bo tròn, có `alt` text), họ tên, khoa, và trích dẫn trải nghiệm thực tế:
1. **Trần Khánh Linh** — *Khoa NN&VH Anh* (`assets/image2.png`)
2. **Trương Như Quỳnh** — *Khoa NN&VH Nhật Bản* (`assets/image3.png`)

### Mục 7: Đăng ký sử dụng website chính thức (Lead Capture CTA)
- Khối kêu gọi hành động nổi bật trên nền xanh nhạt / xanh đậm tương phản cao.
- Form gọn nhẹ (tối đa 3 trường để giảm ma sát chuyển đổi):
  1. **Họ và tên**
  2. **Email (ưu tiên email `@vnu.edu.vn` hoặc Gmail cá nhân)**
  3. **Nhu cầu chính** (Tìm người làm khảo sát / Tham gia làm khảo sát / Cả hai)
- Validate inline + hiển thị thông báo xác nhận đăng ký thành công ngay tại chỗ.

### Mục 8: Chân trang (Footer)
Hiển thị đầy đủ, chính xác thông tin liên hệ từ `CK.md`:
- **Đơn vị thực hiện:** Nhóm 134 Bánh Mì Que
- **Email:** `nguyenthichauahihi@gmail.com` (link `mailto:`)
- **Số điện thoại:** `0384681569` (link `tel:`)
- **Địa chỉ:** Số 2 Phạm Văn Đồng (Trường Đại học Ngoại ngữ - ĐHQGHN)

---

## 4. Yêu cầu Kỹ thuật, Hiệu năng & Khả năng truy cập (Accessibility)

- **Kiến trúc triển khai:** Static HTML5 + CSS3 + Vanilla JavaScript (không cần build phức tạp, deploy trực tiếp lên **GitHub Pages** với chi phí 0 đồng).
- **Responsive Breakpoints:** Kiểm tra hiển thị mượt mà tại `375px` (Mobile), `768px` (Tablet), `1024px` (Laptop), `1440px` (Desktop). Không bị tràn ngang (`overflow-x`).
- **Accessibility (WCAG AA):**
  - Đầy đủ landmark HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`).
  - Mọi nút/link/input đều có `:focus-visible` rõ ràng khi điều hướng bằng phím `Tab`.
  - Mọi `<img>` có `alt` mô tả; mọi `<input>`/`<select>`/`<textarea>` có `<label for="...">` gắn kết tường minh.
  - Kích thước vùng chạm trên mobile tối thiểu `44×44px`.
  - Tôn trọng `@media (prefers-reduced-motion: reduce)`.

---

## 5. Phạm vi loại trừ (Out of Scope cho đợt T3)
- Hệ thống đăng nhập/tài khoản, xác thực OTP, ví điểm thật, trang quản trị duyệt bài thật, backend/database.
- 6 màn mockup ứng dụng chi tiết hoặc thí nghiệm đánh giá ≥ 50 sinh viên (thuộc các giai đoạn sau).

---

## 6. Tiêu chí nghiệm thu (Acceptance & Testing Checklist)
1. Trang mở lên hiển thị đủ **8 mục** theo đúng thứ tự và nội dung của `CK.md`, tone **Xanh dương – Trắng**.
2. Logo to, slogan gần logo, tên tiếng Anh `ULIS Research Connect` và mô tả tiếng Việt hiển thị rõ ngay màn hình đầu tiên.
3. Hai nút CTA ở Hero cuộn mượt đến đúng mục **Tìm khảo sát** và **Đăng khảo sát**.
4. Thanh tìm kiếm và bộ lọc ở Mục 4 lọc được danh sách 3 khảo sát mẫu; **3 nút "Làm khảo sát"** mở đúng 3 link Google Form thật trong `CK.md`.
5. Form **Đăng khảo sát** (Mục 5) kiểm tra hợp lệ các trường và hiển thị trạng thái **"Chờ phê duyệt"** sau khi gửi.
6. Hiển thị đúng ảnh và thông tin của 2 bạn feedback (`assets/image2.png`, `assets/image3.png`).
7. Form **Đăng ký sử dụng** (Mục 7) hoạt động và báo xác nhận thành công.
8. Chân trang (Mục 8) hiển thị đúng thông tin **Nhóm 134 Bánh Mì Que**, email, SĐT, địa chỉ **Số 2 Phạm Văn Đồng**.
9. Không có lỗi console, không vỡ layout ở `375px`, `768px`, `1024px`, `1440px`.
