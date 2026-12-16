const { useState } = React;

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem("saved_user") || "";
  });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "123") {
      localStorage.setItem("saved_user", username);
      window.location.href = "../index.html";
    } else {
      setError("Sai tài khoản hoặc mật khẩu! (Dùng: admin / 123)");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("saved_user");
    setCurrentUser("");
    setUsername("");
    setPassword("");
  };

  if (currentUser) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-md text-center w-80">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Xin chào, <span className="text-blue-600">{currentUser}</span>!
        </h2>
        <a
          href="../index.html"
          className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition mb-3"
        >
          Về trang chủ
        </a>
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition"
        >
          Đăng xuất
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-md w-80">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Đăng nhập
      </h2>

      {error && (
        <p className="text-red-500 text-xs bg-red-50 p-2 rounded mb-4">
          {error}
        </p>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Username</label>
          <input
            type="text"
            placeholder="Nhập: admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Password</label>
          <input
            type="password"
            placeholder="Nhập: 123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Đăng nhập
        </button>
      </form>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);