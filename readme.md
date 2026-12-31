# DataLesson: Apps Script Auth

DataLesson dùng React qua CDN và Google Apps Script Web App để đăng ký, đăng nhập, đọc hồ sơ và đăng xuất. Hồ sơ được lưu trong tab `MockAPI` của Google Sheet.

> Đây là cấu hình demo. Web App công khai không có giới hạn tốc độ đăng nhập/đăng ký và chưa có xác minh email, khôi phục mật khẩu hay quản trị người dùng. Không dùng để lưu dữ liệu nhạy cảm hoặc làm hệ thống xác thực cho môi trường production.

## 1. Cấu trúc các file liên quan

```text
DataLesson/
├── index.html
├── assets/
│   ├── badges/
│   ├── banners/
│   ├── css/
│   ├── house/
│   ├── icons/
│   ├── images/
│   ├── map/
│   └── mascot/
├── apps-script/
│   └── Code.gs
├── dashboard/
│   ├── index.html
│   └── teacher/
│       ├── index.html
│       ├── dashboard.css
│       └── dashboard.js
├── demos/
│   ├── map-demo.html
│   └── map-demo.css
├── docs/
├── library/
│   ├── css/
│   │   └── colors.css
│   ├── pages/
│   │   └── practice.js
│   └── scripts/
├── login/
│   └── index.html
└── readme.md
```

- [apps-script/Code.gs](./apps-script/Code.gs): API server; kiểm tra tài khoản trùng, xác thực mật khẩu, cấp phiên và chỉ trả hồ sơ đã loại bỏ trường `password`.
- [library/scripts/auth.js](./library/scripts/auth.js): gọi Apps Script API và cung cấp các hàm đăng ký, đăng nhập, đọc hồ sơ, đăng xuất cho giao diện.
- [library/pages/auth.js](./library/pages/auth.js): giao diện form; gọi các hàm trong `DataLessonAuth`.
- [library/pages/home.js](./library/pages/home.js): đọc phiên và hiển thị tài khoản trên trang chính.
- [library/scripts/dashboard.js](./library/scripts/dashboard.js): dashboard sinh viên; kiểm tra phiên, hiển thị tổng quan, điểm số, điểm danh, bài tập, chat và hồ sơ.
- [dashboard/index.html](./dashboard/index.html): lối vào dashboard, điều hướng sinh viên/giảng viên theo vai trò tài khoản.
- [dashboard/student/index.html](./dashboard/student/index.html): dashboard sinh viên, tái sử dụng bài giảng/thực hành từ `library/` và hiển thị chat nổi ở góc phải dưới.
- Chat sinh viên dùng web component JavaScript tại [library/scripts/chat-widget.js](./library/scripts/chat-widget.js), nhúng trực tiếp vào dashboard sinh viên và trang tài liệu; không cần route hay iframe riêng. Khai báo URL RAG backend trong meta `datalesson-rag-api-url` của trang sinh viên.
- [dashboard/teacher/index.html](./dashboard/teacher/index.html): trang dashboard giảng viên CSDL mang thương hiệu DataLesson, dùng favicon làm biểu tượng và React qua CDN.
- [dashboard/teacher/dashboard.js](./dashboard/teacher/dashboard.js): component, điều hướng các mục giảng viên, bộ lọc bài nộp, nhắc sinh viên và hộp thoại thao tác.
- [dashboard/teacher/ai-management.js](./dashboard/teacher/ai-management.js): mục Quản lý AI bên trong dashboard giảng viên, gồm thống kê sử dụng, nhu cầu hỗ trợ và bài tập liên quan.
- [dashboard/teacher/documents-manager.js](./dashboard/teacher/documents-manager.js): giao diện quản lý tài liệu RAG (tải lên, tự cập nhật trạng thái xử lý, xóa) chạy trực tiếp trong dashboard giảng viên, gọi backend qua meta `datalesson-rag-api-url`.
- Backend RAG trả trạng thái `processing` ngay sau khi nhận file; embedding chạy nền, còn các lần ghi chunk vào Supabase được chia lô để giới hạn kích thước request.
- [dashboard/teacher/teacher-sections.js](./dashboard/teacher/teacher-sections.js): dữ liệu mô phỏng và màn hình lớp học, bài tập, chấm bài, phân tích lỗi sai, tài liệu và cài đặt.
- Quản lý tài liệu RAG nằm trực tiếp trong dashboard giảng viên, không cần deploy ứng dụng giao diện riêng; chỉ cần backend RAG hoạt động và cập nhật URL trong meta `datalesson-rag-api-url` khi đổi backend.
- [dashboard/teacher/dashboard.css](./dashboard/teacher/dashboard.css): giao diện Orange Cat Academic responsive, đồng bộ màu thương hiệu và hỗ trợ sáng/tối.
- [dashboard/teacher/documents.css](./dashboard/teacher/documents.css): giao diện responsive cho kho tài liệu RAG trong dashboard giảng viên.
- [library/pages/lesson.js](./library/pages/lesson.js): bản đồ bài giảng React hiển thị trong dashboard, có điều khiển phóng to/thu nhỏ.
- [library/pages/practice.js](./library/pages/practice.js): công cụ vẽ mô hình ER chạy trong phiên trình duyệt; sơ đồ có thể tải về dạng PNG và không được lưu lên máy chủ.
- [library/css/colors.css](./library/css/colors.css): bảng màu dùng chung cho giao diện sáng và tối.
- [library/scripts/darkmode.js](./library/scripts/darkmode.js): nút giao diện sáng/tối; lưu lựa chọn riêng trong `localStorage`.
- `assets/`: hình ảnh, biểu tượng, stylesheet và tài nguyên giao diện.
- `demos/`: trang demo bản đồ và stylesheet độc lập của demo.
- `docs/`: tài liệu mô tả và phân công dự án.

## 2. Thiết lập Google Sheet và Apps Script

1. Tạo hoặc mở Google Sheet dùng làm cơ sở dữ liệu.
2. Tạo tab tên chính xác `MockAPI`. Hàng đầu tiên phải có các cột theo đúng thứ tự:

   ```text
   id	username	email	password	role	chuoi	lop	diem1	diem2
   ```

3. Mở **Extensions → Apps Script**, chép nội dung [apps-script/Code.gs](./apps-script/Code.gs) vào dự án Apps Script gắn với Sheet.
4. Nếu tab đã có mật khẩu dạng văn bản thường, chạy `migrateExistingPasswords()` một lần trong Apps Script Editor và cấp quyền. Hàm này băm các giá trị chưa được băm trong cột `password`; không chạy nếu dữ liệu hiện có là hash do một hệ thống khác tạo.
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

Đăng ký không gửi email xác nhận; nút “Quên mật khẩu?” hiện chưa được nối với API.

## 5. Các phần giao diện khác

- Trang chính hiển thị tên tài khoản và liên kết tới dashboard khi có phiên.
- Dashboard theo vai trò được tổ chức trong `dashboard/student/` và `dashboard/teacher/`; lối vào `dashboard/index.html` chọn dashboard dựa trên role.
- Dashboard sinh viên dùng dữ liệu mô phỏng cho tiến độ, điểm danh và bài tập; điểm hồ sơ vẫn lấy từ tài khoản. Bản đồ bài giảng và công cụ vẽ ER được nạp từ `library/pages/`; chat nổi được nhúng trực tiếp từ `library/scripts/chat-widget.js`.
- Dashboard dùng React, Babel và Tailwind từ CDN, không cần cài đặt build tool; mở `dashboard/index.html` bằng Live Server để được điều hướng theo role.
- Nút mặt trăng/mặt trời trong navbar dùng chung lựa chọn giao diện sáng/tối giữa các trang trên cùng nguồn gốc.
