# DataLesson: Supabase Auth

Website dùng React qua CDN. Supabase Auth xử lý đăng ký/đăng nhập; bảng `public.auth` lưu hồ sơ người dùng.

## 1. Cấu trúc các file liên quan

```text
DataLesson/
├── index.html
├── login/
│   └── index.html
├── dashboard/
│   └── index.html
├── supabase-auth.sql
└── library/
    ├── pages/
    │   ├── auth.js
    │   └── home.js
    └── scripts/
        ├── auth.js
        ├── darkmode.js
        ├── dashboard.js
        └── navbar.js
```

- [library/scripts/auth.js](./library/scripts/auth.js): khởi tạo Supabase client; cung cấp đăng ký, đăng nhập, đọc hồ sơ và đăng xuất.
- [library/scripts/darkmode.js](./library/scripts/darkmode.js): thành phần nút chuyển sáng/tối trên navbar; ghi nhớ lựa chọn trên trình duyệt và áp dụng trên trang chủ, login, dashboard.
- [library/pages/auth.js](./library/pages/auth.js): giao diện form; gọi các hàm trong `DataLessonAuth`.
- [library/pages/home.js](./library/pages/home.js): đọc phiên và hiển thị tài khoản trên trang chính.
- [library/scripts/dashboard.js](./library/scripts/dashboard.js): kiểm tra phiên, hiển thị hồ sơ và đăng xuất.
- [supabase-auth.sql](./supabase-auth.sql): bản lưu SQL của migration đã áp dụng cho dự án Supabase.

## 2. React được chạy như thế nào?

Các trang HTML tải React, ReactDOM, Babel Standalone, Tailwind và Supabase JS qua CDN. `auth.js` được nạp sau Supabase JS nhưng trước các component Babel để `window.DataLessonAuth` sẵn sàng cho trang.

Thứ tự script ở trang login:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="../library/scripts/auth.js"></script>
<script type="text/babel" src="../library/pages/auth.js"></script>
```

Trang chính và dashboard cũng tải Supabase JS cùng `library/scripts/auth.js` trước component của mình.

## 3. Cách các trang dùng chung xác thực

Các trang chính, login và dashboard đều tải Supabase SDK rồi `library/scripts/auth.js`. Script này tạo `window.DataLessonAuth`; component trang chỉ gọi các hàm đăng ký, đăng nhập, đọc hồ sơ hoặc đăng xuất. Trang chính dùng `library/scripts/navbar.js` để hiển thị liên kết login hoặc tên tài khoản.

## 4. Giao diện tối

Nút mặt trăng/mặt trời nằm trong navbar và chuyển giữa giao diện sáng/tối. Lựa chọn được lưu trong `localStorage` riêng cho giao diện, dùng chung giữa các trang trên cùng nguồn gốc; nếu chưa có lựa chọn, trang theo cài đặt giao diện của hệ điều hành.

## 5. Luồng đăng nhập

1. Người dùng đăng ký/đăng nhập tại `login/index.html`; giao diện gọi `window.DataLessonAuth` trong `library/scripts/auth.js`.
2. Supabase Auth tạo hoặc xác thực tài khoản. Mật khẩu không được ghi vào bảng `public.auth`.
3. Sau khi chạy `supabase-auth.sql`, trigger tạo hồ sơ gồm `auth_user_id`, `username` và `email`.
4. Khi đăng nhập, script đọc hồ sơ của người dùng hiện tại. RLS giới hạn việc đọc hồ sơ theo `auth_user_id`.
5. Đăng nhập thành công chuyển về trang chính; trang chính đọc phiên, hiển thị username và liên kết tới dashboard.
6. Dashboard kiểm tra phiên, hiển thị hồ sơ. Đăng xuất gọi Supabase Auth rồi quay về trang chính.

Phiên được lưu trong `sessionStorage` để dùng xuyên các trang trong cùng tab; không dùng `localStorage` và phiên mất khi đóng tab.

## 6. Thiết lập và thử nghiệm

1. Các migration đã được áp dụng: liên kết `public.auth` với Auth, thêm trigger/RLS, backfill hồ sơ thiếu, phơi bày `public` cho PostgREST và xóa cột mật khẩu dư thừa.
2. Trong Supabase Auth URL Configuration, cho phép URL trang chủ mà `emailRedirectTo` sử dụng.
3. Phục vụ thư mục bằng Live Server và đảm bảo trình duyệt tải được các thư viện CDN.
4. Đăng ký tài khoản, xác nhận email nếu Supabase yêu cầu, rồi đăng nhập.
5. Kiểm tra tên tài khoản trên trang chính, mở dashboard và thử đăng xuất.

Mật khẩu do Supabase Auth quản lý; `public.auth` chỉ lưu hồ sơ.
