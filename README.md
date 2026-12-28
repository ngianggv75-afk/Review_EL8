# English 8 – Final Semester Challenge

Game ôn tập Tiếng Anh 8 cuối học kì I, năm học 2026–2027. Gồm 7 chặng và 38 câu hỏi.

## Chạy thử
Mở `index.html` bằng trình duyệt. Nếu trình duyệt chặn tài nguyên cục bộ, dùng VS Code Live Server hoặc một máy chủ tĩnh.

## Triển khai GitHub Pages
1. Mở repository **Settings → Pages**.
2. Trong **Build and deployment**, chọn **Source: GitHub Actions**.
3. Mở tab **Actions**, chọn workflow **Deploy static site to GitHub Pages**.
4. Chọn **Run workflow** nếu workflow chưa tự chạy sau khi bật Pages.
5. Khi workflow báo thành công, mở URL: https://ngianggv75-afk.github.io/Review_EL8/

Workflow nằm tại `.github/workflows/pages.yml` và tự triển khai mỗi khi có cập nhật trên nhánh `main`.

## Cấu trúc
- `index.html`: trang chủ/hành trình.
- `parts/`: 7 trang ôn tập kiến thức và `speaking.html` cho luyện nói theo mã đề 801/802.
- `css/style.css`: giao diện responsive cho các chặng và Speaking Practice.
- `js/data.js`: câu hỏi, đáp án, giải thích và bản dịch.
- `js/common.js`: điều hướng, chấm điểm, lưu tiến trình và âm thanh.
- `js/speaking.js`: Guided Practice, Model Conversation và Exam Simulation; hỗ trợ đọc lời thoại và nhận dạng giọng nói nếu trình duyệt cho phép.

## Ghi chú
- Tiến trình lưu bằng LocalStorage trên trình duyệt hiện tại; tiến trình không tự đồng bộ giữa các thiết bị.
- Writing hiện chấm theo đáp án mẫu sau khi chuẩn hóa khoảng trắng, chữ hoa/thường và dấu câu cuối. Giáo viên có thể mở lời giải mẫu để đối chiếu câu tương đương.
- Đáp án Q25 đã được đổi thành **habit**.

## Ngẫu nhiên câu hỏi và phương án
- Mỗi lần bắt đầu chặng, câu hỏi được xáo trộn ngẫu nhiên, ngoại trừ thứ tự năm câu hỏi Reading.
- Phương án trắc nghiệm được xáo trộn ở tất cả các phần, kể cả Reading; đáp án đúng và phản hồi được ánh xạ theo thứ tự mới.

## Điều kiện vượt qua từng chặng
- Học sinh cần đạt tối thiểu 80% số câu đúng trong mỗi chặng.
- Nếu chưa đạt, hệ thống không mở chặng tiếp theo và yêu cầu đặt lại toàn bộ câu trả lời của chặng đó.
- Khi làm lại, học sinh bắt đầu từ câu đầu tiên; kết quả chưa đạt không được ghi nhận là hoàn thành.
- Chỉ khi đạt ngưỡng 80%, chặng mới được lưu hoàn thành và chặng tiếp theo mới được mở khóa.
