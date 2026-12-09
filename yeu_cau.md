# Yêu cầu

## Mục tiêu
Thêm khả năng liệt kê các công việc Todo đến hạn đúng một ngày do người dùng nhập.

## Bối cảnh
Ứng dụng hiện có báo cáo tuần và báo cáo cá nhân, nhưng chưa có cách xem nhanh danh sách công việc của đúng một ngày, kể cả việc đã hoàn thành hay chưa hoàn thành.

## Ràng buộc
- Giữ nguyên các lệnh báo cáo hiện có.
- Chỉ thay đổi mã trong thư mục `src/`.
- Tổng thay đổi trong `src/` không quá 40 dòng.
- Không sửa các tệp test cũ.
- Lệnh mới dùng cú pháp `node src/app.js --ngay yyyy-mm-dd`.

## Tiêu chí hoàn thành
- Với `2026-12-10`, kết quả có tiêu đề `Việc đến hạn 10/12:` và hai dòng `Sửa lỗi đăng nhập` cùng `Cập nhật thư viện`.
- Với `2026-12-14`, kết quả có `Chuẩn bị demo`.
- Ngày sai định dạng phải báo `Ngày không hợp lệ. Dùng định dạng yyyy-mm-dd.` và mã thoát khác 0.
- `npm test` vẫn đạt 4/4 test.
- Lệnh báo cáo tuần cũ và lệnh báo cáo cá nhân cũ vẫn cho kết quả không đổi.
