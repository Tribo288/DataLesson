const Navbar = window.DataLessonNavbar;

function DashboardApp() {
  const [profile, setProfile] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const auth = window.DataLessonAuth;

    if (!auth) {
      setError("Chưa khởi tạo được kết nối Supabase.");
      setIsLoading(false);
      return;
    }

    auth.getCurrentProfile()
      .then((currentProfile) => {
        if (!currentProfile) {
          window.location.replace("../login/");
          return;
        }
        setProfile(currentProfile);
      })
      .catch((loadError) => setError(loadError.message))
      .finally(() => setIsLoading(false));
  }, []);

  const handleLogout = async () => {
    try {
      await window.DataLessonAuth.signOut();
      window.location.replace("../index.html");
    } catch (logoutError) {
      setError(logoutError.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar rootPath="../" showDefaultLinks={false} />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <section className="rounded-2xl bg-white p-8 shadow">
          <h1 className="text-3xl font-bold text-[#263e5e]">Trang cá nhân</h1>
          {isLoading ? (
            <p className="mt-4 text-gray-600">Đang tải thông tin...</p>
          ) : profile ? (
            <dl className="mt-6 space-y-3 text-gray-700">
              <div>
                <dt className="font-semibold">Tên tài khoản</dt>
                <dd>{profile.username}</dd>
              </div>
              <div>
                <dt className="font-semibold">Email</dt>
                <dd>{profile.email}</dd>
              </div>
            </dl>
          ) : null}
          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}
          {profile && (
            <button
              type="button"
              onClick={handleLogout}
              className="mt-8 rounded-lg bg-[#4b809c] px-5 py-3 font-semibold text-white hover:bg-[#3d6f89]"
            >
              Đăng xuất
            </button>
          )}
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<DashboardApp />);