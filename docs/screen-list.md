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
  - Biểu mẫu đăng nhập bằng Tên tài khoản và Mật khẩu.
  - Nút chuyển đổi sang biểu mẫu Đăng ký trong cùng trang.
  - Apps Script API xác thực bằng email và mật khẩu; sau đăng nhập, trang chuyển về trang chủ.

## 3. Đăng ký tài khoản
- **Đường dẫn:** Biểu mẫu chuyển đổi trong `/login/index.html`.
- **Mô tả:** Người dùng mới đăng ký tài khoản qua Apps Script API và lưu hồ sơ vào tab `MockAPI`.
- **Các thành phần chính:**
  - Tên tài khoản, Email, Mật khẩu và Xác nhận mật khẩu.
  - Kiểm tra tên tài khoản và email đã được sử dụng chưa.

## 4. Màn hình Bảng điều khiển (Dashboard)
- **Đường dẫn:** `/dashboard/index.html`
- **Mô tả:** Trang cá nhân yêu cầu phiên đăng nhập hợp lệ và đọc hồ sơ qua Apps Script API.
- **Các thành phần chính:**
  - Tên tài khoản và Email.
  - Nút đăng xuất.
