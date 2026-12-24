const Navbar = window.DataLessonNavbar;

function HomeApp() {
  const [activeTab, setActiveTab] = React.useState("home");
  const [user, setUser] = React.useState(null);
  const [authLoading, setAuthLoading] = React.useState(true);
  const [authError, setAuthError] = React.useState("");

  React.useEffect(() => {
    let isMounted = true;
    const auth = window.DataLessonAuth;

    if (!auth) {
      setAuthError("Chưa khởi tạo được kết nối dịch vụ tài khoản.");
      setAuthLoading(false);
      return () => {
        isMounted = false;
      };
    }

    auth.getCurrentProfile()
      .then((profile) => {
        if (isMounted) setUser(profile);
      })
      .catch((error) => {
        if (isMounted) setAuthError(error.message);
      })
      .finally(() => {
        if (isMounted) setAuthLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await window.DataLessonAuth.signOut();
      setUser(null);
      setAuthError("");
    } catch (error) {
      setAuthError(error.message);
    }
  };

  const getLinkClass = (tab) =>
    activeTab === tab
      ? "text-blue-600 font-semibold"
      : "text-gray-600 hover:text-blue-600 transition";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar rootPath="./" showDefaultLinks={false}>
        {/* <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab("home");
          }}
          className={getLinkClass("home")}
        >
          Trang chủ
        </a>

        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab("about");
          }}
          className={getLinkClass("about")}
        >
          Giới thiệu
        </a> */}
        {authLoading ? (
          <span className="text-sm text-gray-500">Đang kiểm tra tài khoản...</span>
        ) : user ? (
          <div className="flex items-center gap-3">
            <a
              href="./dashboard/"
              className="flex items-center gap-2 text-lg gap-2 px-4 text-gray-700  hover:text-blue-600 transition"
            >
              <span>{user.username}</span>
            </a>

            <button
              onClick={handleLogout}
              className="flex items-center border border-gray gap-2 text-black text-lg px-4 font-medium py-1.5 rounded-lg hover:border-black transition text-sm"
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <a
            href="./login/"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Đăng nhập</span>
          </a>
        )}


      </Navbar>

      <main className="w-full mx-auto pt-0 pb-10">
        {authError && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {authError}
          </p>
        )}
        {activeTab === "home" && (
          <div className="w-full bg-white shadow-sm">
            <img
              src="./assets/banners/banner_desktop.webp"
              alt="DataLesson - Học cơ sở dữ liệu"
              className="block h-auto w-full"
            />
            <p className="mx-auto max-w-6xl px-8 py-6 text-gray-600">
              Đây là trang chủ dự án DataLesson. Bạn có thể đăng nhập hoặc đăng ký để truy cập các tính năng của dự án.
            </p>
          </div>
        )}

        {activeTab === "about" && (
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Giới thiệu dự án
            </h1>
            <p className="text-gray-600">
              Website demo sử dụng React qua CDN, Babel Standalone và Tailwind CSS.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<HomeApp />);
