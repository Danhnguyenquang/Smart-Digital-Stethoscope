# Smart Digital Stethoscope

Smart Digital Stethoscope (Shcare) là dự án nguyên mẫu ống nghe điện tử kết nối. Bản giới thiệu này gồm giao diện dạng sóng tim và phổi với tín hiệu giả lập, cùng mã nguồn gói nhận diện Shcare.

## Xem mô phỏng

Trong thư mục dự án, chạy `python -m http.server 8000 --bind 127.0.0.1` rồi mở [trang mô phỏng](http://127.0.0.1:8000/). Chọn **Tim** hoặc **Phổi** để đổi dạng sóng. Nút **Tạm dừng** giữ nguyên khung hình để quan sát. Tín hiệu là dữ liệu tổng hợp dùng để minh họa giao diện.

## Mã nguồn

- `demo/` chứa trình mô phỏng chạy trong trình duyệt bằng JavaScript và Canvas.
- `packages/shcare-brand/` chứa logo, phông chữ, bộ biến thiết kế CSS, JSON và TypeScript, cùng kiểm thử đi kèm. Chạy `npm --prefix packages/shcare-brand test` để kiểm tra gói này.

Xem [giấy phép dự án](LICENSE) và [bản tiếng Việt](LICENSE.vi.md). Các giấy phép phông chữ nằm trong [`packages/shcare-brand/fonts/`](packages/shcare-brand/fonts/).
