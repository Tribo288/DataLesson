# DataLesson - Nền tảng Học tập & Quản lý Dữ liệu
## Demo
https://tludatalesson.site

## Tính năng
- Học mô hình ER và chuyển đổi sang lược đồ quan hệ
- Thực hành SQL
- Quản lý khóa học, bài tập và người dùng
- Theo dõi tiến độ học tập
- Giao diện sáng/tối
## Cấu trúc dự án

Dự án được tổ chức theo cấu trúc các trang web tĩnh kết hợp JavaScript và tệp JSON làm cơ sở dữ liệu giả lập:

```text
DataLesson
├── index.html           # Trang chủ của website
├── js/                  # Logic xử lý JavaScript
│   └── app.js
├── css/                 # Thư mục CSS
│   └── main.css              
├── website.env          # Cấu hình biến môi trường
├── CNAME                # Cấu hình tên miền tùy chỉnh
├── LICENSE              # Giấy phép phần mềm
├── assets/              # Thư mục chứa tài nguyên
│   └── images/          # Hình ảnh
│   └── icons/           # Biểu tượng, favicon
├── pages/
│   └──dashboard/        # Giao diện trang quản trị / bảng điều khiển
│   │  └── index.html
│   └──login/               # Giao diện trang đăng nhập
│   │  └── index.html
│   └──register/            # Giao diện trang đăng ký tài khoản
│   │  └── index.html

└── docs/                # Tài liệu dự án
    ├── project-proposal.md # Đề xuất dự án
    ├── screen-list.md      # Danh sách màn hình giao diện
    └── team-assignment.md  # Phân công công việc nhóm
```
## Dữ liệu và giới hạn
- Dữ liệu người dùng được lưu trong Supabase
- Phiên bản hiện tại chưa có backend và xác thực server
