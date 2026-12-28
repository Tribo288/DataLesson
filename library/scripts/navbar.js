const ThemeToggle = window.DataLessonThemeToggle;

const Navbar = ({
  rootPath = "./",
  showDefaultLinks = true,
  children, // Chỗ trống để từng trang tự nhét nút bên phải vào
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo - trang nào cũng giống nhau */}
        <a href={rootPath} className="text-xl font-bold app-primary-text">
          DataLesson
        </a>

        <div className="flex items-center gap-3">
          <div className="md:hidden">
            <ThemeToggle />
          </div>
          <button
            className="md:hidden px-3 py-1 border rounded text-gray-600 focus:outline-none focus:ring-2 app-focus-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "Đóng" : "Menu"}
          </button>
        </div>

        {/* Menu máy tính */}
        <div className="hidden md:flex items-center gap-6">
          {showDefaultLinks && (
            <>
              <a href={`${rootPath}#home`} className="text-gray-600 app-primary-text-hover">Trang chủ</a>
              <a href={`${rootPath}#about`} className="text-gray-600 app-primary-text-hover">Giới thiệu</a>
            </>
          )}

          {/* Chỗ này mỗi trang sẽ tự render khác nhau */}
          {children}
          <ThemeToggle />
        </div>
      </div>

      {/* Menu điện thoại */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-3">
          {showDefaultLinks && (
            <>
              <a href={`${rootPath}#home`} className="text-gray-700">Trang chủ</a>
              <a href={`${rootPath}#about`} className="text-gray-700">Giới thiệu</a>
            </>
          )}
          {children}
        </div>
      )}
    </nav>
  );
};

window.DataLessonNavbar = Navbar;
