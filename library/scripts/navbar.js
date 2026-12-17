const Navbar = ({
  rootPath = "./",      // Trang chủ truyền "./", trang con (login/dashboard) truyền "../"
  currentPage = "home", // "home" | "login" | "dashboard"
  user = null,          // Tên user (string) hoặc null nếu chưa đăng nhập
  activeTab = "home",   // Tab đang mở ở trang chủ
  onTabChange = null,   // Hàm đổi tab từ home.js truyền vào
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  // Xử lý bấm link: nếu đang ở trang chủ thì đổi tab mượt không reload trang
  const handleNavClick = (tab, e) => {
    if (currentPage === "home" && onTabChange) {
      e.preventDefault();
      onTabChange(tab);
      setIsOpen(false);
    }
  };

  // Xác định nút tài khoản bên phải dựa trên props
  const accountLink = user
    ? { label: user, href: `${rootPath}dashboard/` }
    : currentPage === "login"
      ? { label: "Đăng ký", href: `${rootPath}register/` }
      : { label: "Đăng nhập", href: `${rootPath}login/` };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href={rootPath} className="text-xl font-bold text-blue-600">
          DataLesson
        </a>

        {/* Nút mở menu trên điện thoại */}
        <button
          className="md:hidden px-3 py-1 border rounded text-gray-600 hover:bg-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "Đóng" : "Menu"}
        </button>

        {/* Danh sách điều hướng (màn hình lớn) */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href={`${rootPath}#home`}
            onClick={(e) => handleNavClick("home", e)}
            className={
              currentPage === "home" && activeTab === "home"
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-blue-600"
            }
          >
            Trang chủ
          </a>
          <a
            href={`${rootPath}#about`}
            onClick={(e) => handleNavClick("about", e)}
            className={
              currentPage === "home" && activeTab === "about"
                ? "text-blue-600 font-semibold"
                : "text-gray-600 hover:text-blue-600"
            }
          >
            Giới thiệu
          </a>
          <a
            href={accountLink.href}
            className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            {accountLink.label}
          </a>
        </div>
      </div>

      {/* Menu xổ xuống trên điện thoại */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-3">
          <a
            href={`${rootPath}#home`}
            onClick={(e) => handleNavClick("home", e)}
            className="text-gray-700"
          >
            Trang chủ
          </a>
          <a
            href={`${rootPath}#about`}
            onClick={(e) => handleNavClick("about", e)}
            className="text-gray-700"
          >
            Giới thiệu
          </a>
          <a
            href={accountLink.href}
            className="bg-blue-600 text-white text-center py-2 rounded-lg"
          >
            {accountLink.label}
          </a>
        </div>
      )}
    </nav>
  );
};

// Gắn vào window để các trang khác (home.js, login.js, dashboard.js) gọi dùng chung
window.DataLessonNavbar = Navbar;
