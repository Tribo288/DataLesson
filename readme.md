# DataLesson: Apps Script Auth

DataLesson dùng React qua CDN và Google Apps Script Web App để đăng ký, đăng nhập, đọc hồ sơ và đăng xuất. Hồ sơ được lưu trong tab `MockAPI` của Google Sheet.

> Đây là cấu hình demo. Web App công khai không có giới hạn tốc độ đăng nhập/đăng ký và chưa có xác minh email, khôi phục mật khẩu hay quản trị người dùng. Không dùng để lưu dữ liệu nhạy cảm hoặc làm hệ thống xác thực cho môi trường production.

## 1. Cấu trúc các file liên quan

```text
DataLesson/
├── index.html
├── login/
│   └── index.html
├── dashboard/
│   └── index.html
├── apps-script/
│   └── Code.gs
├── supabase-auth.sql
├── supabase-learning-profile.sql
└── library/
    ├── pages/
    │   ├── auth.js
    │   ├── home.js
    │   └── lesson.js
    └── scripts/
        ├── auth.js
        ├── darkmode.js
        ├── dashboard.js
        └── navbar.js
```

- [apps-script/Code.gs](./apps-script/Code.gs): API server; kiểm tra tài khoản trùng, xác thực mật khẩu, cấp phiên và chỉ trả hồ sơ đã loại bỏ trường `password`.
- [library/scripts/auth.js](./library/scripts/auth.js): gọi Apps Script API và cung cấp các hàm đăng ký, đăng nhập, đọc hồ sơ, đăng xuất cho giao diện.
- [library/pages/auth.js](./library/pages/auth.js): giao diện form; gọi các hàm trong `DataLessonAuth`.
- [library/pages/home.js](./library/pages/home.js): đọc phiên và hiển thị tài khoản trên trang chính.
- [library/scripts/dashboard.js](./library/scripts/dashboard.js): kiểm tra phiên, hiển thị hồ sơ và đăng xuất.
- [library/pages/lesson.js](./library/pages/lesson.js): bản đồ bài giảng React hiển thị trong dashboard, có điều khiển phóng to/thu nhỏ.
- [library/scripts/darkmode.js](./library/scripts/darkmode.js): nút giao diện sáng/tối; lưu lựa chọn riêng trong `localStorage`.
- `supabase-auth.sql` và `supabase-learning-profile.sql`: migration Supabase cũ, giữ lại làm tài liệu lịch sử; các trang hiện tại không tải hay gọi Supabase.

## 2. Thiết lập Google Sheet và Apps Script

1. Tạo hoặc mở Google Sheet dùng làm cơ sở dữ liệu.
2. Tạo tab tên chính xác `MockAPI`. Hàng đầu tiên phải có các cột theo đúng thứ tự:

   ```text
   id	username	email	password	role	chuoi	lop	diem1	diem2
   ```

3. Mở **Extensions → Apps Script**, chép nội dung [apps-script/Code.gs](./apps-script/Code.gs) vào dự án Apps Script gắn với Sheet.
4. Nếu tab đã có mật khẩu dạng văn bản thường, chạy `migrateExistingPasswords()` một lần trong Apps Script Editor và cấp quyền. Hàm này băm các giá trị chưa được băm trong cột `password`; không chạy nếu dữ liệu hiện có là hash do một hệ thống khác tạo. Tài khoản Supabase cũ không tự chuyển sang Sheet.
5. Chọn **Deploy → New deployment → Web app**. Đặt **Execute as** là tài khoản sở hữu Sheet và quyền truy cập là **Anyone** để trình duyệt có thể gọi API. Đây là API công khai; chỉ dùng dữ liệu demo.
6. URL `/exec` được khai báo trong `library/scripts/auth.js`. Nếu tạo deployment khác, cập nhật URL tại file này.

Mở URL `/exec` trên trình duyệt sẽ trả trạng thái dịch vụ. Nếu bị chuyển đến trang Google Sign-In, deployment chưa cho phép truy cập công khai. Sau khi thay đổi Apps Script, hãy cập nhật deployment để phát hành phiên bản mới.

## 3. API và dữ liệu tài khoản

Frontend gửi JSON bằng `POST` với `Content-Type: text/plain;charset=utf-8` để tránh preflight CORS:

- `GET ?username=...`: kiểm tra tên tài khoản đã tồn tại chưa; chỉ trả `{ exists: boolean }`, không trả hồ sơ hoặc cột `password`.
- `register`: kiểm tra trùng username/email ở server, tạo hồ sơ và phiên.
- `login`: xác thực username/mật khẩu, tạo phiên.
- `profile`: xác thực session token và trả hồ sơ hiện tại.
- `logout`: thu hồi token trong cache.

Mật khẩu mới được xử lý và băm có salt ở Apps Script bằng PBKDF2-HMAC-SHA256 trước khi ghi vào cột `password`; server không gửi giá trị mật khẩu hay hash về trình duyệt. Mật khẩu tối thiểu 8 ký tự khi đăng ký. Token phiên được giữ trong `sessionStorage` và hết hạn sau tối đa 6 giờ.

Các trường sheet `lop`, `diem1`, `diem2` được chuyển lần lượt thành `class`, `diembt`, `diembg` khi trả dữ liệu cho dashboard. `role` được tạo mặc định là `hs`; client không thể tự đặt role hoặc điểm khi đăng ký.

## 4. Cách chạy giao diện

Phục vụ thư mục bằng Live Server hoặc một web server tĩnh. Các trang tải React, ReactDOM, Babel Standalone và Tailwind qua CDN; `library/scripts/auth.js` được nạp trước component Babel để `window.DataLessonAuth` sẵn sàng.

Luồng tài khoản không cần SDK Supabase. Đăng ký không gửi email xác nhận; nút “Quên mật khẩu?” hiện chưa được nối với API.

## 5. Các phần giao diện khác

- Trang chính hiển thị tên tài khoản và liên kết tới dashboard khi có phiên.
- Dashboard đọc hồ sơ từ API; đăng xuất thu hồi phiên rồi quay về trang chính.
- Dashboard tải bản đồ bài giảng từ `library/pages/lesson.js`.
- Nút mặt trăng/mặt trời trong navbar dùng chung lựa chọn giao diện sáng/tối giữa các trang trên cùng nguồn gốc.
