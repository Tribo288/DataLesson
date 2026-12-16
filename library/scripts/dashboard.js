const username = localStorage.getItem("saved_user");

if (!username) {
  window.location.replace("../login/index.html");
} else {
  function Dashboard() {
    const handleLogout = () => {
      localStorage.removeItem("saved_user");
      window.location.href = "../index.html";
    };

    return (
      <div className="min-h-screen bg-gray-100">
        <header className="bg-white shadow-sm">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <a href="../index.html" className="text-xl font-bold text-blue-600">
              DataLesson
            </a>
            <button
              onClick={handleLogout}
              className="font-medium text-red-600 hover:text-red-700"
            >
              Đăng xuất
            </button>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-10">
          <section className="rounded-xl bg-white p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-800">
              Xin chào, <span className="text-blue-600">{username}</span>!
            </h1>
            <p className="mt-2 text-gray-600">
              Chào mừng bạn đến với trang chủ cá nhân.
            </p>
          </section>
        </main>
      </div>
    );
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<Dashboard />);
}