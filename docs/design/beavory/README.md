# Beavory · Paddle

Các tệp dùng trên trang nằm trong `public/` và `app/` ở thư mục gốc dự án. Các biến thể logo, icon PNG và bảng màu tham khảo nằm trong `logo/`, `icons/` và `web/` cạnh tài liệu này.

Mở `index.html` để đổi giao diện sáng và tối, sao chép mã HEX, biến CSS hoặc tải bảng màu CSS.

## Dùng logo

- Cả hai giao diện sáng và tối dùng `public/logo/beavory-paddle-yellow.svg`, màu #FFCC00, nền trong suốt.
- Dùng bản graphite hoặc inverse cho ảnh đại diện. Các bản PNG có kích thước 1024 × 1024 px.
- Biểu tượng đứng riêng. Đặt tên beavory bằng chữ HTML bên cạnh. Khi có tên kèm theo, dùng alt rỗng cho biểu tượng để tránh đọc lặp.

## Tích hợp web

Next.js dùng `app/favicon.ico` cho biểu tượng mặc định và `/icons/favicon.svg` cho trình duyệt hỗ trợ SVG.

```html
<link rel="stylesheet" href="/web/beavory.css">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/icons/favicon.svg" type="image/svg+xml">
```

CSS mặc định theo thiết bị. Đặt `data-theme="dark"` hoặc `data-theme="light"` trên thẻ html để chọn thủ công.

```css
body { background: var(--bv-bg); color: var(--bv-text); }
nav { background: var(--bv-surface); border-bottom: 1px solid var(--bv-border); }
a { color: var(--bv-link); text-decoration: underline; }
.primary {
  background: var(--bv-brand);
  color: var(--bv-on-brand);
  border: 1px solid var(--bv-on-brand);
  border-radius: .5rem;
  padding: .75rem 1.25rem;
  font-weight: 650;
}
.primary:hover { background: var(--bv-brand-hover); }
.primary:active { background: var(--bv-brand-pressed); }
:focus-visible { outline: 3px solid var(--bv-focus); outline-offset: 3px; }
```

Dành màu vàng cho logo, thao tác chính và một số điểm nhấn. Dùng `--bv-brand-text` cho chữ nhấn theo từng nền. Nền vàng với chữ than có độ tương phản 12,2∶1. Tránh chữ trắng trên vàng hoặc chữ vàng trên trắng vì độ tương phản chỉ 1,5∶1.

Dùng `--bv-border` cho đường phân cách trang trí và `--bv-border-strong` cho viền trường nhập. Kèm biểu tượng hoặc nhãn văn bản khi thông báo trạng thái.

## Tệp tham chiếu

- `web/beavory-colors.json` chứa hai dải màu và các màu theo chức năng.
- `web/contrast.csv` ghi tỷ lệ tương phản trên các cặp nền và màu đặc. Ngưỡng kiểm tra là 4,5∶1 cho chữ, 3∶1 cho viền đậm và vòng tiêu điểm. Kết quả này áp dụng cho từng cặp được liệt kê.
- `preview/` chứa hình minh họa bảng màu và trang web ở hai chế độ.
