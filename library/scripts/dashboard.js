const Navbar = window.DataLessonNavbar;
const LessonMap = window.DataLessonLessonContent;
const PracticeWorkspace = window.DataLessonPracticeContent;

function DashboardApp() {
  const [profile, setProfile] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [activeSection, setActiveSection] = React.useState(
    ["lesson", "practice"].includes(
      new URLSearchParams(window.location.search).get("view")
    )
      ? new URLSearchParams(window.location.search).get("view")
      : "account"
  );

  React.useEffect(() => {
    const auth = window.DataLessonAuth;

    if (!auth) {
      setError("Chưa khởi tạo được kết nối dịch vụ tài khoản.");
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

  const navGroups = [
    {
      label: "Dashboard",
      items: [
        {
          id: "account",
          label: "Tài khoản",
          shortLabel: "TK",
          section: "account",
        },
        {
          id: "practice",
          label: "Thực hành",
          shortLabel: "TH",
          section: "practice",
        },
      ],
    },
    {
      label: "Học sinh",
      items: [
        {
          id: "progress",
          label: "Điểm số",
          shortLabel: "Đ",
        },
        { id: "attendance", label: "Điểm danh", shortLabel: "DD" },
        {
          id: "lesson",
          label: "Bài giảng",
          shortLabel: "BG",
          section: "lesson",
        },
        { id: "assignments", label: "Bài tập", shortLabel: "BT" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar rootPath="../" showDefaultLinks={false} />
      <main className="mx-auto min-h-[calc(100vh-3.25rem)] max-w-[1600px] px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">DataLesson</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-800">
              Không gian học tập
            </h1>
          </div>
          {profile && (
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700">
                {profile.username}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Đăng xuất
              </button>
            </div>
          )}
        </header>

        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-start">
          <aside
            className={`w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-[width] duration-200 lg:sticky lg:top-20 ${
              isSidebarOpen ? "lg:w-64" : "lg:w-16"
            }`}
            aria-label="Điều hướng dashboard"
          >
            <div
              className={`flex items-center ${
                isSidebarOpen ? "justify-between" : "justify-center"
              }`}
            >
              {isSidebarOpen && (
                <span className="px-2 text-sm font-semibold text-slate-700">
                  Danh mục
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsSidebarOpen((open) => !open)}
                aria-label={
                  isSidebarOpen ? "Thu gọn menu bên trái" : "Mở menu bên trái"
                }
                aria-expanded={isSidebarOpen}
                className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
              >
                <span aria-hidden="true">{isSidebarOpen ? "‹" : "›"}</span>
              </button>
            </div>

            {isSidebarOpen && (
              <nav className="mt-4 space-y-5">
                {navGroups.map((group) => (
                  <section key={group.label}>
                    <h2 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {group.label}
                    </h2>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const isActive = item.section === activeSection;
                        const isAvailable = Boolean(item.section);

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={
                              isAvailable
                                ? () => setActiveSection(item.section)
                                : undefined
                            }
                            aria-current={isActive ? "page" : undefined}
                            aria-disabled={!isAvailable}
                            title={!isAvailable ? "Chưa triển khai" : undefined}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-base font-medium transition ${
                              isActive
                                ? "bg-blue-50 font-semibold text-blue-700"
                                : isAvailable
                                  ? "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                  : "cursor-default text-slate-400"
                            }`}
                          >
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-600">
                              {item.shortLabel}
                            </span>
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </nav>
            )}
          </aside>

          <section className="min-w-0 flex-1" aria-live="polite">
            {isLoading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600 shadow-sm">
                Đang tải thông tin...
              </div>
            ) : error ? (
              <p
                role="alert"
                className="rounded-2xl border border-red-200 bg-white p-6 text-sm text-red-600 shadow-sm"
              >
                {error}
              </p>
            ) : activeSection === "lesson" ? (
              LessonMap ? (
                <LessonMap />
              ) : (
                <p role="alert" className="rounded-xl bg-white p-6 text-red-600">
                  Không thể tải nội dung bài giảng.
                </p>
              )
            ) : activeSection === "practice" ? (
              PracticeWorkspace ? (
                <PracticeWorkspace />
              ) : (
                <p role="alert" className="rounded-xl bg-white p-6 text-red-600">
                  Không thể tải khu vực thực hành.
                </p>
              )
            ) : (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-medium text-slate-500">Dashboard</p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                  Quản lý tài khoản
                </h2>
                {profile && (
                  <dl className="mt-8 grid gap-4 text-slate-700 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Họ và tên
                      </dt>
                      <dd className="mt-2 text-xl font-semibold text-slate-900">
                        {profile.username || "Chưa cập nhật"}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Email
                      </dt>
                      <dd className="mt-2 break-all text-lg font-semibold text-slate-900">
                        {profile.email || "Chưa cập nhật"}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Loại tài khoản
                      </dt>
                      <dd className="mt-2 text-xl font-semibold text-slate-900">
                        {profile.role?.trim() || "Chưa cập nhật"}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Lớp
                      </dt>
                      <dd className="mt-2 text-xl font-semibold text-slate-900">
                        {profile.class?.trim() || "Chưa cập nhật"}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Điểm bài tập
                      </dt>
                      <dd className="mt-2 text-2xl font-bold text-slate-900">
                        {profile.diembt ?? 0}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Điểm bài giảng
                      </dt>
                      <dd className="mt-2 text-2xl font-bold text-slate-900">
                        {profile.diembg?.trim() || "Chưa cập nhật"}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <dt className="text-sm font-medium text-slate-500">
                        Chuỗi
                      </dt>
                      <dd className="mt-2 text-2xl font-bold text-slate-900">
                        {profile.chuoi ?? 0}
                      </dd>
                    </div>
                  </dl>
                )}
              </section>
            )}
          </section>

          <nav
            className="hidden min-h-[calc(100vh-11rem)] w-14 shrink-0 flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:flex"
            aria-label="Menu phụ bên phải"
          >
            {[1, 2, 3].map((item) => (
              <button
                key={item}
                type="button"
                disabled
                aria-label="Chức năng chưa triển khai"
                title="Chưa triển khai"
                className="h-9 w-9 rounded-xl border border-slate-200 bg-slate-50"
              />
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<DashboardApp />);