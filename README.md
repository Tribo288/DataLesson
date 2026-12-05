# DataLesson - Nền tảng Học tập & Quản lý Dữ liệu

## Cấu trúc dự án

Dự án được tổ chức theo cấu trúc các trang web tĩnh kết hợp JavaScript và tệp JSON làm cơ sở dữ liệu giả lập:

```text
DataLesson
├── index.html           # Trang chủ của website
├── app.js               # Logic xử lý JavaScript chính
├── styles.css           # Tệp định dạng CSS gốc
├── db.json              # Dữ liệu giả lập (JSON Database)
├── website.env          # Cấu hình biến môi trường
├── CNAME                # Cấu hình tên miền tùy chỉnh
├── LICENSE              # Giấy phép phần mềm
├── assets/              # Thư mục chứa tài nguyên
│   └── icons/           # Biểu tượng, favicon
├── css/                 # Thư mục CSS bổ sung
│   └── main.css         # Định dạng stylesheet chính
├── dashboard/           # Giao diện trang quản trị / bảng điều khiển
│   └── index.html
├── login/               # Giao diện trang đăng nhập
│   └── index.html
├── register/            # Giao diện trang đăng ký tài khoản
│   └── index.html
└── docs/                # Tài liệu dự án
    ├── project-proposal.md # Đề xuất dự án
    ├── screen-list.md      # Danh sách màn hình giao diện
    └── team-assignment.md  # Phân công công việc nhóm
```

## Các tính năng chính

- **Trang chủ (`index.html`):** Giới thiệu tổng quan nội dung và điều hướng người dùng.
- **Đăng nhập & Đăng ký (`login/`, `register/`):** Giao diện xác thực tài khoản người dùng.
- **Bảng điều khiển (`dashboard/`):** Khu vực quản lý học tập và theo dõi dữ liệu cá nhân.
- **Cơ sở dữ liệu giả lập (`db.json`):** Quản lý thông tin nhanh chóng qua định dạng JSON.