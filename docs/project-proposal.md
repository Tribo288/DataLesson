# Project Proposal - DataLesson
## 1. Giới thiệu tổng quan
- **Tên dự án:** DataLesson - Nền tảng học tập - giảng dạy môn cơ sở dữ liệu.
- **Mục tiêu:** Xây dựng một trang web hỗ trợ sinh viên học tập môn cơ sở dữ liệu, giảng viên quản lý thông tin sinh viên và theo dõi tiến độ học tập thông qua giao diện trực quan.
- **Lí do chọn đề tài:** Cơ sở dữ liệu là môn nền tảng của sinh viên công nghệ thông tin, gồm mô hình ER, phụ thuộc hàm, chuẩn hóa và SQL. Hiện nay giảng viên chủ yếu giảng lý thuyết trên slide, sinh viên khó hình dung cách chuyển một phát biểu nghiệp vụ thành lược đồ quan hệ, dễ nhầm tỉ số bản số, thiếu khóa, chuẩn hóa chưa đúng. Sinh viên cũng không có môi trường an toàn để thử câu truy vấn SQL trên máy. Việc trực quan hóa ER, mô phỏng từng bước chuẩn hóa và một nơi để chạy thử SQL chính là nhu cầu thực tế của người học và người dạy môn này.
## 2. Đối tượng sử dụng
- **Sinh viên:** đọc tài liệu, làm bài tập, tương tác với mô hình ER và SQL trực quan
- **Giảng viên:** quản lí sinh viên, quản lí bài giảng, bài tập của sinh viên.
- **Quản trị viên:** Quản lí các tính năng của trang web
## 3. Yêu cầu
- Biến bài toán dạy–học Cơ sở dữ liệu thành một sản phẩm Frontend có hành trình người dùng rõ ràng từ khám phá đến thực hành và đánh giá.
- Có đầy đủ giao diện cho từng vai trò (Khách, Sinh viên, Giảng viên, Quản trị viên)
- Thể hiện CRUD/trạng thái nghiệp vụ phù hợp: chương, bài giảng, bài tập, đề, nộp bài, chấm điểm, tiến độ.
- Dùng JavaScript để xây ER diagram kéo-thả bằng SVG/Canvas, SQL Playground với dataset giả lập, tìm kiếm, lọc, kiểm tra hợp lệ, thẻ trạng thái.
- Xây dựng dữ liệu qua mock API / LocalStorage / MockAPI (kèm db.json).
- Có hệ thông RAG hỗ trợ hỏi đáp, tra cứu tài liệu