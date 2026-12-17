const Navbar = window.DataLessonNavbar;

function HomeApp() {
  const [activeTab, setActiveTab] = React.useState("home");

  // Bước 4 sẽ thay dòng này bằng DataLessonAuth.getUser()
  const user = null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        rootPath="./"
        currentPage="home"
        user={user}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="max-w-6xl w-full mx-auto px-4 py-10">
        {activeTab === "home" && (
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">
              Chào mừng đến với DataLesson
            </h1>
            <p className="text-gray-600">
              Đây là nội dung trang chủ nằm gọn trong home.js, tách biệt hoàn toàn với Navbar.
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
