# Đặc Sản Tây Nguyên

Website giới thiệu và bán đặc sản Tây Nguyên (bài tập môn Thiết kế Web).

## Cấu trúc
- `index.html` — trang chủ
- `products.html` — danh sách sản phẩm (bộ lọc + 6 sản phẩm)
- `product-detail.html` — chi tiết sản phẩm mẫu (Cà phê Buôn Ma Thuột)
- `contact.html` — liên hệ / đặt hàng
- `css/style.css` — CSS dùng chung toàn site
- `js/main.js` — tương tác nhỏ (nút thêm giỏ hàng)
- `images/` — ảnh sản phẩm và banner

## Đợt sửa 1 — đồng bộ cấu trúc
- Đồng bộ header, nav và footer giống nhau trên cả 4 trang.
- Sửa toàn bộ đường dẫn ảnh bị sai/gãy, đổi tên file ảnh cho gọn.
- Thêm Google Fonts còn thiếu, thêm `flex-wrap` cho header responsive.
- Điền lại `js/main.js` và gắn vào cả 4 trang.

## Đợt sửa 2 — chỉnh phông chữ & cỡ chữ
- Bỏ font mono (IBM Plex Mono) khỏi các nhãn có chữ tiếng Việt đầy dấu
  (`.eyebrow`, `.brand-tagline`, `.spec-list dt`) vì mono hiển thị dấu thanh
  tiếng Việt không đẹp bằng font nhân bản (Inter) — chỉ giữ mono cho phần
  hiển thị số (giá tiền, số thứ tự trong vòng tròn liên hệ).
- Tăng các cỡ chữ quá nhỏ (0.68rem → tối thiểu 0.78rem) để dễ đọc hơn.
- Tăng line-height của heading (1.2 → 1.32) để dấu thanh không bị chèn sát
  dòng trên khi tiêu đề xuống hàng.
- Giảm nhẹ cỡ chữ tối đa của h1/h2 (bớt "khủng" trên màn hình lớn) để chữ có
  dấu không bị cảm giác quá to/thô.
- Giảm letter-spacing ở các nhãn viết hoa (eyebrow, dt) từ 0.14em xuống
  0.05em vì chữ hoa tiếng Việt có dấu vốn đã rộng hơn chữ Latin thường.

## Đối chiếu checklist đề bài (đã đạt)
- Đủ 4 trang HTML + `css/style.css` + `js/main.js` + `images/`.
- Mỗi trang: `<!DOCTYPE html>`, `lang="vi"`, `charset UTF-8`, `viewport`,
  `<title>` và `meta description` riêng.
- `index.html`: header (tên site + khẩu hiệu + logo chữ), nav 4 mục,
  4 khu vực trong `<main>` (hero, sản phẩm nổi bật, câu chuyện vùng miền,
  cam kết chất lượng), footer đủ thông tin liên hệ + bản quyền + liên kết phụ.
- `products.html`: `<h1>`, mô tả ngắn, `<aside>` bộ lọc, 6 sản phẩm dạng
  `<article>` (ảnh, tên, mô tả, giá, link chi tiết), footer thống nhất.
- `product-detail.html`: `<h1>`, ảnh có `alt`, mô tả, giá, `<dl>` đủ 4 mục
  (xuất xứ/khối lượng/hạn dùng/bảo quản), nhóm nút hành động, sản phẩm liên
  quan, footer thống nhất.
- `contact.html`: `<h1>`, mô tả ngắn, form đủ 5 trường + label + `required`
  + kiểu input phù hợp (text/email/tel), thông tin liên hệ bổ sung, footer
  thống nhất.
- CSS: `:root` đúng token đề bài, box-sizing border-box, Flexbox (header,
  nav, action-group, form-row, product-card__footer), Grid (product-grid,
  products-layout, detail-layout, related-grid), mobile-first + media query
  min-width, transition trên nút/thẻ sản phẩm/ô nhập liệu, 2 `@keyframes`
  không lặp vô hạn, có xử lý `prefers-reduced-motion`, không dùng
  `transition: all`.
