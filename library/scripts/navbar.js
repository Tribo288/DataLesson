const { useState } = React;

// --- COMPONENT NAVBAR ---
function Navbar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const currentUser = localStorage.getItem("saved_user");

  const navItems = [
    { id: "home", label: "Trang chủ" },
    { id: "about", label: "Giới thiệu" },
    { id: "services", label: "Dịch vụ" },
    { id: "contact", label: "Liên hệ" },
  ];

  const accountLink = (
    <a
      href={currentUser ? "dashboard/index.html" : "login/index.html"}
      className="font-medium text-blue-600 hover:text-blue-700"
    >
      {currentUser || "Đăng nhập"}
    </a>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveTab("home")}
            className="text-xl font-bold text-blue-600 cursor-pointer"
          >
            DataLesson
          </div>

          {/* Desktop */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`font-medium transition ${
                  activeTab === item.id
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {item.label}
              </button>
            ))}
            {accountLink}
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600 focus:outline-none text-2xl"
            >
              {isOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* Menu thả xuống trên Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t px-4 pt-2 pb-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`block w-full text-left py-2 px-3 rounded ${
                activeTab === item.id
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={currentUser ? "dashboard/index.html" : "login/index.html"}
            className="block w-full text-left py-2 px-3 rounded text-blue-600 hover:bg-gray-100"
          >
            {currentUser || "Đăng nhập"}
          </a>
        </div>
      )}
    </nav>
  );
}

// --- COMPONENT CHÍNH ---
function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [count, setCount] = useState(0);

  return (
    <div>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-4xl mx-auto p-6 mt-6">
        {activeTab === "home" && (
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <h1 className="text-2xl font-bold text-blue-600 mb-4">
              Trang chủ
            </h1>
            <p className="text-gray-600 mb-6">
              Bạn đã bấm nút này <span className="font-bold text-black">{count}</span> lần.
            </p>
            <button 
              onClick={() => setCount(count + 1)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition"
            >
              Tăng số lượng
            </button>
          </div>
        )}

        {activeTab === "about" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Giới thiệu</h1>
            <p className="text-gray-600">Nội dung trang giới thiệu.</p>
          </div>
        )}

        {activeTab === "services" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Dịch vụ</h1>
            <p className="text-gray-600">Danh sách các dịch vụ của chúng tôi.</p>
          </div>
        )}

        {activeTab === "contact" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Liên hệ</h1>
            <p className="text-gray-600">Thông tin liên hệ với đội ngũ hỗ trợ.</p>
          </div>
        )}
        
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);