# Thiết kế

## Vì sao chọn việc này
Việc xem danh sách công việc đến hạn đúng một ngày giúp truy vấn nhanh theo thời điểm cụ thể mà không cần đọc cả báo cáo tuần. Đây là thay đổi độc lập, dễ kiểm chứng và không trùng các bài đã có trong ngân hàng.

## Cách hiểu khác đã loại
- **Trả về số lượng việc theo ngày:** cách này chỉ cung cấp thống kê, ít hữu ích hơn danh sách; đã loại để giữ kết quả dạng công việc cụ thể.
- **Lọc các việc sắp đến hạn trong vài ngày:** đây là phạm vi của báo cáo tuần hiện có; đã loại để tránh trùng với tính năng "Sắp đến hạn".

## Bảng kết quả

| Lệnh và mong đợi | Bản gốc | Bản cuối |
|---|---|---|
| `node src/app.js --ngay 2026-12-10` có `Sửa lỗi đăng nhập` và `Cập nhật thư viện` | Chưa đạt | Đạt |
| `node src/app.js --ngay 2026-12-14` có `Chuẩn bị demo` | Chưa đạt | Đạt |
| `npm test` có `pass 4` và `fail 0` | Đạt | Đạt |
| `node src/app.js 2026-12-11` có `Quá hạn: 4` | Đạt | Đạt |
| `node src/app.js 2026-12-11 Nam` có `Gửi báo cáo tuần · Nam · 09/12` | Đạt | Đạt |
