# English 8 – Final Semester Challenge

Game ôn tập Tiếng Anh 8 cuối học kì I, năm học 2026–2027. Gồm 7 chặng và 38 câu hỏi.

## Chạy thử
Mở `index.html` bằng trình duyệt. Nếu trình duyệt chặn tài nguyên cục bộ, dùng VS Code Live Server hoặc một máy chủ tĩnh.

## Đưa lên GitHub Pages
1. Tạo repository GitHub, ví dụ `english8-final-review`.
2. Upload toàn bộ nội dung thư mục này lên nhánh `main`.
3. Vào **Settings → Pages**.
4. Chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
5. Mở URL GitHub Pages được cấp.

## Cấu trúc
- `index.html`: trang chủ/hành trình.
- `parts/`: 7 trang module.
- `css/style.css`: giao diện responsive.
- `js/data.js`: câu hỏi, đáp án, giải thích và bản dịch.
- `js/common.js`: điều hướng, chấm điểm, lưu tiến trình và âm thanh.

## Ghi chú
- Tiến trình lưu bằng LocalStorage trên trình duyệt hiện tại.
- Writing hiện chấm theo đáp án mẫu sau khi chuẩn hóa khoảng trắng, chữ hoa/thường và dấu câu cuối. Giáo viên có thể mở lời giải mẫu để đối chiếu câu tương đương.
- Q25 đã sửa câu dẫn theo lựa chọn: “helps develop a healthy habit of spending time together...”.


## Ngẫu nhiên câu hỏi và phương án
- Mỗi lần bắt đầu chặng, câu hỏi được xáo trộn ngẫu nhiên (trừ thứ tự câu Reading).
- Các phương án trắc nghiệm được xáo trộn ở tất cả các phần, kể cả Reading; đáp án đúng và phản hồi vẫn được ánh xạ theo phương án mới.

## Điều kiện vượt qua từng chặng
- Học sinh cần đạt tối thiểu 80% số câu đúng trong mỗi chặng.
- Nếu chưa đạt, hệ thống không mở chặng tiếp theo và yêu cầu đặt lại toàn bộ câu trả lời của chặng đó.
- Khi làm lại, học sinh bắt đầu từ câu đầu tiên; kết quả chưa đạt không được ghi nhận là hoàn thành.
- Chỉ khi đạt ngưỡng 80%, chặng mới được lưu hoàn thành và chặng tiếp theo mới được mở khóa.
