# DataLesson: Navbar và đăng nhập

Tài liệu này giải thích cách thanh điều hướng (navbar), trang đăng nhập và trang cá nhân hoạt động trong dự án. Website dùng React qua CDN, vì vậy không cần cài React bằng npm để chạy bản demo.

## 1. Cấu trúc các file liên quan

```text
DataLesson/
├── index.html
├── login/
│   └── index.html
├── dashboard/
│   └── index.html
└── library/
    └── scripts/
        ├── navbar.js
        ├── login.js
        └── dashboard.js
```

- [index.html](./index.html): khung HTML của trang chính, tải React, Babel và script navbar.
- [navbar.js](./library/scripts/navbar.js): chứa component `Navbar` dùng chung và component `App` của trang chính.
- [login/index.html](./login/index.html): khung HTML cho đăng nhập; tải navbar trước rồi mới tải logic login.
- [login.js](./library/scripts/login.js): hiển thị navbar và form đăng nhập, kiểm tra tài khoản mẫu.
- [dashboard/index.html](./dashboard/index.html): khung HTML trang cá nhân.
- [dashboard.js](./library/scripts/dashboard.js): kiểm tra đăng nhập, dựng giao diện dashboard và xử lý đăng xuất.

## 2. React được chạy như thế nào?

Các trang HTML tải những thư viện sau qua CDN:

1. **React**: tạo component và quản lý state.
2. **ReactDOM**: gắn component React vào phần tử HTML.
3. **Babel Standalone**: chuyển cú pháp JSX trong các file `.js` thành JavaScript mà trình duyệt chạy được.
4. **Tailwind CSS**: tạo kiểu từ các class như `bg-white`, `text-blue-600` và `p-4`.

Mỗi trang có một phần tử gốc để React quản lý:

```html
<div id="root"></div>
```

Các script có JSX được khai báo với `type="text/babel"`. Babel phải được tải trước các script đó. Ví dụ trong [login/index.html](./login/index.html):

```html
<script type="text/babel" src="../library/scripts/navbar.js"></script>
<script type="text/babel" src="../library/scripts/login.js"></script>
```

Thứ tự này quan trọng: `navbar.js` tạo component dùng chung `window.DataLessonNavbar`; sau đó `login.js` mới dùng component đó.

## 3. Navbar dùng chung

Component `Navbar` nằm trong [navbar.js](./library/scripts/navbar.js). File này làm hai việc:

- Định nghĩa navbar để trang chính và trang login cùng sử dụng.
- Dựng nội dung trang chính bằng component `App` khi `#root` có `data-page="home"`.

Trong [index.html](./index.html), thuộc tính sau đánh dấu đây là trang chính:

```html
<div id="root" data-page="home"></div>
```

Trang login cũng tải `navbar.js`, nhưng root có `data-page="login"`. Vì vậy `navbar.js` chỉ cung cấp component navbar mà không dựng đè nội dung login. Không đổi tên file thành `Navbar.js`: chữ hoa/thường trong đường dẫn có thể khiến script không được tìm thấy.

### Navbar trên trang chính

Navbar dùng `activeTab` để biết mục nội dung nào đang được chọn. Ví dụ, bấm **Giới thiệu** sẽ cập nhật state và hiện nội dung tương ứng mà không tải lại trang. Nút menu trên màn hình nhỏ dùng state `isOpen` để mở hoặc đóng danh sách điều hướng.

### Navbar trên trang login

Navbar kiểm tra đường dẫn hiện tại để biết có đang ở `/login/` hay không. Khi ở trang login, các đường dẫn nội bộ cần đi lên thư mục cha, nên `rootPath` được đặt thành `../`.

- Chưa đăng nhập: mục tài khoản trên trang chính là **Đăng nhập**; trên trang login là **Đăng ký**.
- Đã đăng nhập: mục tài khoản hiển thị tên user và dẫn tới dashboard.
- Các mục điều hướng trên trang login dẫn người dùng trở lại trang chính.

## 4. Luồng đăng nhập

1. Người dùng mở `login/index.html`.
2. `login.js` đọc `saved_user` từ `localStorage`.
3. Nếu chưa đăng nhập, React hiển thị form với username, password và nút **Đăng nhập**.
4. Khi gửi form, `handleLogin` kiểm tra thông tin demo:
   - Username: `admin`
   - Password: `123`
5. Nếu đúng, tên user được lưu vào `localStorage` dưới khóa `saved_user`, sau đó trình duyệt chuyển về trang chính.
6. Trang chính đọc trạng thái đăng nhập khi dựng navbar và thay mục **Đăng nhập** bằng tên user.
7. Bấm tên user sẽ mở trang cá nhân tại `dashboard/`.

Các ô nhập liệu trong `login.js` là controlled inputs: giá trị được giữ trong React state bằng `useState`, và được cập nhật qua `onChange`.

## 5. Đăng ký

Mục **Đăng ký** trong navbar của trang login và liên kết dưới form trỏ tới `register/`. Trang đăng ký **chưa được tạo**; liên kết chỉ là điểm đến dự kiến. Khi triển khai trang đó, hãy tạo `register/index.html` và cập nhật đường dẫn nếu cấu trúc thư mục thay đổi.

## 6. Dashboard và đăng xuất

`dashboard.js` kiểm tra `saved_user` trước khi dựng trang:

- Nếu chưa có user, trình duyệt được chuyển về trang login.
- Nếu đã có user, React hiển thị lời chào và tên tài khoản.
- Khi bấm **Đăng xuất**, ứng dụng xóa `saved_user` rồi quay về trang chính.

## 7. Chạy và thử luồng

1. Mở thư mục `DataLesson` trong VS Code.
2. Chạy `index.html` bằng Live Server. Nếu Live Server đang phục vụ thư mục cha `Github`, đường dẫn có thể là `/DataLesson/`.
3. Bấm **Đăng nhập** trên navbar.
4. Đăng nhập bằng tài khoản demo `admin` / `123`.
5. Kiểm tra tên user xuất hiện trên navbar, bấm tên để mở dashboard, rồi thử đăng xuất.
6. Mở lại trang login và thử bấm **Đăng ký**. Trang đích chưa tồn tại cho tới khi register được xây dựng.

Do React, Babel và Tailwind đang được tải từ CDN, máy cần có kết nối Internet để tải các thư viện này.

## 8. Lưu ý bảo mật

Đây chỉ là luồng minh họa phía trình duyệt: tài khoản được kiểm tra bằng giá trị viết trực tiếp trong JavaScript và trạng thái đăng nhập nằm trong `localStorage`. Cách này không xác thực người dùng an toàn và không phù hợp cho website thật. Dự án thực tế cần xác thực qua backend, không lưu mật khẩu hoặc xem `localStorage` là bằng chứng đăng nhập đáng tin cậy.
