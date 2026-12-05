# Danh sách màn hình (Screen List)

Tài liệu này mô tả chi tiết các màn hình giao diện có trong dự án DataLesson.

## 1. Màn hình Trang chủ (Home)
- **Đường dẫn:** `/index.html`
- **Mô tả:** Trang chính của website, chào đón người dùng, cung cấp tổng quan về nền tảng học tập và điều hướng nhanh đến các trang chức năng khác như Đăng nhập, Đăng ký hoặc Bảng điều khiển.
- **Các thành phần chính:**
  - Thanh điều hướng (Header / Navigation bar).
  - Phần giới thiệu nội dung (Hero section).
  - Khối tính năng nổi bật.
  - Chân trang (Footer).

## 2. Màn hình Đăng nhập (Login)
- **Đường dẫn:** `/login/index.html`
- **Mô tả:** Giao diện cho phép người dùng đã có tài khoản nhập thông tin xác thực để truy cập vào hệ thống.
- **Các thành phần chính:**
  - Biểu mẫu nhập Email / Tên đăng nhập và Mật khẩu.
  - Nút Xác nhận đăng nhập.
  - Liên kết chuyển hướng sang trang Đăng ký nếu chưa có tài khoản.

## 3. Màn hình Đăng ký (Register)
- **Đường dẫn:** `/register/index.html`
- **Mô tả:** Giao diện cho phép người dùng mới tạo tài khoản trên hệ thống.
- **Các thành phần chính:**
  - Biểu mẫu nhập thông tin cá nhân (Tên, Email, Mật khẩu, Xác nhận mật khẩu).
  - Nút Xác nhận đăng ký.
  - Liên kết chuyển hướng về trang Đăng nhập nếu đã có tài khoản.

## 4. Màn hình Bảng điều khiển (Dashboard)
- **Đường dẫn:** `/dashboard/index.html`
- **Mô tả:** Giao diện quản lý cá nhân dành cho người dùng sau khi đăng nhập thành công, hiển thị thông tin học tập, tiến độ và dữ liệu liên quan.
- **Các thành phần chính:**
  - Menu điều hướng bên trái hoặc thanh công cụ quản trị.
  - Khu vực hiển thị thống kê tổng quan.
  - Bảng hoặc danh sách quản lý dữ liệu cá nhân.
