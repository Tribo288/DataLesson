const Navbar = window.DataLessonNavbar;
const LessonMap = window.DataLessonLessonContent;
const PracticeWorkspace = window.DataLessonPracticeContent;

const studentAssignments = [
  {
    id: "erd-library",
    title: "Thiết kế CSDL thư viện",
    course: "Mô hình ER",
    due: "05/01/2027",
    status: "Đang làm",
    progress: 65,
  },
  {
    id: "sql-joins",
    title: "Truy vấn JOIN và GROUP BY",
    course: "SQL cơ bản",
    due: "08/01/2027",
    status: "Chưa bắt đầu",
    progress: 0,
  },
  {
    id: "normalization",
    title: "Chuẩn hóa dữ liệu đến 3NF",
    course: "Thiết kế cơ sở dữ liệu",
    due: "Đã nộp",
    status: "Đã nộp",
    progress: 100,
  },
];

const studentModules = [
  { name: "Tổng quan cơ sở dữ liệu", progress: 100, score: "9.0" },
  { name: "Mô hình thực thể - liên kết", progress: 72, score: "8.5" },
  { name: "Ngôn ngữ truy vấn SQL", progress: 48, score: "7.8" },
  { name: "Chuẩn hóa dữ liệu", progress: 25, score: "Đang học" },
];

const studentAttendance = [
  { date: "Thứ Hai, 28/12", lesson: "Mô hình ER nâng cao", status: "Có mặt" },
  { date: "Thứ Sáu, 25/12", lesson: "Truy vấn SQL", status: "Có mặt" },
  { date: "Thứ Hai, 21/12", lesson: "Chuẩn hóa dữ liệu", status: "Có mặt" },
  { date: "Thứ Sáu, 18/12", lesson: "Thực hành nhóm", status: "Vắng có phép" },
  { date: "Thứ Hai, 14/12", lesson: "Thiết kế cơ sở dữ liệu", status: "Có mặt" },
];

function DashboardIcon({ name }) {
  const paths = {
    overview: (
      <>
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="5" rx="1.5" />
        <rect x="13" y="10" width="8" height="11" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
      </>
    ),
    progress: (
      <>
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 4-4 3 2 5-6" />
      </>
    ),
    attendance: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M7 3v4m10-4v4M3 10h18m-13 5 2 2 4-4" />
      </>
    ),
    lesson: (
      <>
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8m-8 4h8" />
      </>
    ),
    assignments: (
      <>
        <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M14 3v5h5m-9 5 1.5 1.5L15 11" />
      </>
    ),
    practice: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" />
      </>
    ),
    account: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] || paths.overview}
    </svg>
  );
}

function getStudentChatUrl() {
  const value = document
    .querySelector('meta[name="datalesson-chat-url"]')
    ?.getAttribute("content")
    ?.trim();
  if (!value) return "";

  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch (_error) {
    return "";
  }
}

function StudentChatWidget({ url }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const frameRef = React.useRef(null);

  React.useEffect(() => {
    const chatOrigin = new URL(url).origin;
    const handleMessage = (event) => {
      if (
        event.origin !== chatOrigin ||
        event.source !== frameRef.current?.contentWindow ||
        event.data?.type !== "datalesson-chat-widget" ||
        typeof event.data.open !== "boolean"
      ) {
        return;
      }
      setIsOpen(event.data.open);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [url]);

  return (
    <iframe
      ref={frameRef}
      className="student-chat-launcher"
      data-open={isOpen ? "true" : "false"}
      src={url}
      title="Mèo giáo sư - Chat AI"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

function StudentMetricCard({ label, value, detail, accent }) {
  return (
    <article className="student-dashboard-card rounded-2xl border p-5 shadow-sm">
      <p className="student-dashboard-muted text-sm font-medium">{label}</p>
      <p className={`mt-3 text-3xl font-bold ${accent || "text-slate-900"}`}>
        {value}
      </p>
      <p className="student-dashboard-muted mt-2 text-sm">{detail}</p>
    </article>
  );
}

function StudentOverview({ profile, onNavigate }) {
  const name = profile.username || "bạn";

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-600 p-6 text-white shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-100">
          Tổng quan học tập
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Chào {name}, tiếp tục hành trình nhé!
            </h2>
            <p className="mt-2 text-sm text-emerald-50">
              Lớp {profile.class?.trim() || "chưa cập nhật"} · Cùng học tốt hơn mỗi ngày.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate("lesson")}
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Mở bài giảng
            </button>
            <button
              type="button"
              onClick={() => onNavigate("practice")}
              className="rounded-xl border border-white/50 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Vào thực hành
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StudentMetricCard
          label="Điểm bài tập"
          value={profile.diembt ?? 0}
          detail="Theo hồ sơ học tập"
        />
        <StudentMetricCard
          label="Điểm bài giảng"
          value={profile.diembg?.trim() || "—"}
          detail="Theo hồ sơ học tập"
          accent="text-emerald-700"
        />
        <StudentMetricCard
          label="Chuỗi học tập"
          value={`${profile.chuoi ?? 0} ngày`}
          detail="Số ngày học liên tiếp"
          accent="text-amber-600"
        />
        <StudentMetricCard
          label="Chuyên cần"
          value="90%"
          detail="Dữ liệu mô phỏng"
          accent="text-blue-700"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="student-dashboard-card rounded-2xl border p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Tiến độ học tập</h3>
              <p className="student-dashboard-muted mt-1 text-sm">
                Lộ trình mẫu của học phần Cơ sở dữ liệu
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("progress")}
              className="text-sm font-semibold text-emerald-700 hover:underline"
            >
              Xem chi tiết
            </button>
          </div>
          <div className="mt-5 space-y-4">
            {studentModules.slice(0, 3).map((module) => (
              <div key={module.name}>
                <div className="mb-2 flex justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-700">{module.name}</span>
                  <span className="text-slate-500">{module.progress}%</span>
                </div>
                <div className="student-dashboard-progress h-2 overflow-hidden rounded-full">
                  <span
                    className="block h-full rounded-full transition-all"
                    style={{ width: `${module.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="student-dashboard-card rounded-2xl border p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Bài tập sắp tới</h3>
              <p className="student-dashboard-muted mt-1 text-sm">Bài cần hoàn thành</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("assignments")}
              className="text-sm font-semibold text-emerald-700 hover:underline"
            >
              Tất cả
            </button>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {studentAssignments.slice(0, 2).map((assignment) => (
              <div key={assignment.id} className="py-3 first:pt-0 last:pb-0">
                <p className="font-semibold text-slate-800">{assignment.title}</p>
                <p className="student-dashboard-muted mt-1 text-sm">
                  {assignment.course} · Hạn {assignment.due}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <p className="student-dashboard-muted text-xs">
        Tiến độ, chuyên cần và bài tập hiển thị ở đây là dữ liệu mô phỏng; điểm và chuỗi học tập lấy từ hồ sơ tài khoản.
      </p>
    </div>
  );
}

function StudentProgressPage({ profile }) {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-slate-500">Học tập</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">Điểm số & tiến độ</h2>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        <StudentMetricCard label="Điểm bài tập" value={profile.diembt ?? 0} detail="Điểm trên hồ sơ" />
        <StudentMetricCard label="Điểm bài giảng" value={profile.diembg?.trim() || "—"} detail="Điểm trên hồ sơ" />
        <StudentMetricCard label="Chuỗi học tập" value={`${profile.chuoi ?? 0} ngày`} detail="Theo hồ sơ tài khoản" />
      </div>
      <section className="student-dashboard-card rounded-2xl border p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Các chủ đề trong học phần</h3>
            <p className="student-dashboard-muted mt-1 text-sm">Tiến độ mô phỏng để xem trước dashboard.</p>
          </div>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            Dữ liệu mô phỏng
          </span>
        </div>
        <div className="mt-6 space-y-5">
          {studentModules.map((module) => (
            <div key={module.name}>
              <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-800">{module.name}</span>
                <span className="text-slate-600">
                  {module.progress}% · Điểm {module.score}
                </span>
              </div>
              <div className="student-dashboard-progress h-2.5 overflow-hidden rounded-full">
                <span className="block h-full rounded-full" style={{ width: `${module.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StudentAttendancePage() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-slate-500">Học tập</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">Điểm danh</h2>
      </header>
      <div className="grid gap-4 sm:grid-cols-3">
        <StudentMetricCard label="Buổi đã học" value="19 / 21" detail="Trong học kỳ này" />
        <StudentMetricCard label="Tỷ lệ chuyên cần" value="90%" detail="Dữ liệu mô phỏng" accent="text-emerald-700" />
        <StudentMetricCard label="Vắng có phép" value="2 buổi" detail="Không ảnh hưởng điểm chuyên cần" accent="text-amber-600" />
      </div>
      <section className="student-dashboard-card overflow-hidden rounded-2xl border shadow-sm">
        <div className="border-b border-slate-200 px-6 py-5">
          <h3 className="font-bold text-slate-900">Lịch sử gần đây</h3>
          <p className="student-dashboard-muted mt-1 text-sm">Các buổi học minh họa.</p>
        </div>
        <div className="divide-y divide-slate-100">
          {studentAttendance.map((record) => (
            <div key={`${record.date}-${record.lesson}`} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
              <div>
                <p className="font-semibold text-slate-800">{record.lesson}</p>
                <p className="student-dashboard-muted mt-1 text-sm">{record.date}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                record.status === "Có mặt"
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-800"
              }`}>
                {record.status}
              </span>
            </div>
          ))}
        </div>
      </section>
      <p className="student-dashboard-muted text-xs">Dữ liệu điểm danh là nội dung mô phỏng, chưa kết nối hệ thống lớp học.</p>
    </div>
  );
}

function StudentAssignmentsPage({ onPractice }) {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-slate-500">Học tập</p>
        <h2 className="mt-1 text-2xl font-bold text-slate-900">Bài tập của tôi</h2>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        {studentAssignments.map((assignment) => (
          <article key={assignment.id} className="student-dashboard-card rounded-2xl border p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-emerald-700">{assignment.course}</p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{assignment.title}</h3>
              </div>
              <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                assignment.status === "Đã nộp"
                  ? "bg-emerald-50 text-emerald-700"
                  : assignment.status === "Đang làm"
                    ? "bg-blue-50 text-blue-700"
                    : "bg-amber-50 text-amber-800"
              }`}>
                {assignment.status}
              </span>
            </div>
            <p className="student-dashboard-muted mt-4 text-sm">
              {assignment.status === "Đã nộp" ? "Trạng thái bài tập" : `Hạn nộp: ${assignment.due}`}
            </p>
            <div className="student-dashboard-progress mt-4 h-2 overflow-hidden rounded-full">
              <span className="block h-full rounded-full" style={{ width: `${assignment.progress}%` }} />
            </div>
            <button
              type="button"
              onClick={onPractice}
              className="mt-5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {assignment.status === "Đã nộp" ? "Mở khu thực hành" : "Tiếp tục làm"}
            </button>
          </article>
        ))}
      </div>
      <p className="student-dashboard-muted text-xs">Danh sách bài tập hiện là dữ liệu mô phỏng. Nút thực hành mở công cụ ER trong library.</p>
    </div>
  );
}

function StudentAccountPage({ profile }) {
  const profileFields = [
    ["Họ và tên", profile.username],
    ["Email", profile.email],
    ["Vai trò", profile.role],
    ["Lớp", profile.class],
    ["Điểm bài tập", profile.diembt ?? 0],
    ["Điểm bài giảng", profile.diembg],
    ["Chuỗi học tập", profile.chuoi ?? 0],
  ];

  return (
    <section className="student-dashboard-card rounded-2xl border p-6 shadow-sm sm:p-8">
      <p className="text-sm font-medium text-slate-500">Cá nhân</p>
      <h2 className="mt-1 text-2xl font-bold text-slate-900">Thông tin tài khoản</h2>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {profileFields.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <dt className="text-sm font-medium text-slate-500">{label}</dt>
            <dd className="mt-2 break-words text-lg font-semibold text-slate-900">
              {String(value ?? "").trim() || "Chưa cập nhật"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function DashboardApp() {
  const [profile, setProfile] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const requestedSection = new URLSearchParams(window.location.search).get("view");
  const validSections = ["overview", "progress", "attendance", "lesson", "assignments", "practice", "account"];
  const [activeSection, setActiveSection] = React.useState(
    validSections.includes(requestedSection) ? requestedSection : "overview"
  );
  const chatUrl = getStudentChatUrl();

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
          window.location.replace("../../login/");
          return;
        }
        const role = String(currentProfile.role || "")
          .trim()
          .toLocaleLowerCase("vi")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        if (["gv", "teacher", "giang vien", "giao vien", "instructor"].includes(role)) {
          window.location.replace("../teacher/");
          return;
        }
        if (!["hs", "student", "hoc sinh"].includes(role)) {
          setError(`Vai trò "${currentProfile.role || "chưa xác định"}" chưa có dashboard sinh viên.`);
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
      window.location.replace("../../index.html");
    } catch (logoutError) {
      setError(logoutError.message);
    }
  };

  const navGroups = [
    {
      label: "Dashboard",
      items: [
        {
          id: "overview",
          label: "Tổng quan",
          icon: "overview",
          section: "overview",
        },
        {
          id: "progress",
          label: "Điểm số",
          icon: "progress",
          section: "progress",
        },
        {
          id: "attendance",
          label: "Điểm danh",
          icon: "attendance",
          section: "attendance",
        },
      ],
    },
    {
      label: "Học tập",
      items: [
        {
          id: "lesson",
          label: "Bài giảng",
          icon: "lesson",
          section: "lesson",
        },
        {
          id: "assignments",
          label: "Bài tập",
          icon: "assignments",
          section: "assignments",
        },
        {
          id: "practice",
          label: "Thực hành",
          icon: "practice",
          section: "practice",
        },
      ],
    },
    {
      label: "Cá nhân",
      items: [
        {
          id: "account",
          label: "Tài khoản",
          icon: "account",
          section: "account",
        },
      ],
    },
  ];
  const sectionTitles = {
    overview: "Tổng quan",
    progress: "Điểm số & tiến độ",
    attendance: "Điểm danh",
    lesson: "Bài giảng",
    assignments: "Bài tập",
    practice: "Thực hành",
    account: "Tài khoản",
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar rootPath="../" showDefaultLinks={false} />
      <main className="mx-auto min-h-[calc(100vh-3.25rem)] max-w-[1600px] px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">DataLesson</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-800">
              {sectionTitles[activeSection]}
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

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveSection(item.section)}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-base font-medium transition ${
                              isActive
                                ? "bg-blue-50 font-semibold text-blue-700"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            <span
                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                                isActive
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              <DashboardIcon name={item.icon} />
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
            ) : activeSection === "overview" && profile ? (
              <StudentOverview
                profile={profile}
                onNavigate={setActiveSection}
              />
            ) : activeSection === "progress" && profile ? (
              <StudentProgressPage profile={profile} />
            ) : activeSection === "attendance" ? (
              <StudentAttendancePage />
            ) : activeSection === "assignments" ? (
              <StudentAssignmentsPage onPractice={() => setActiveSection("practice")} />
            ) : activeSection === "account" && profile ? (
              <StudentAccountPage profile={profile} />
            ) : (
              <p role="alert" className="rounded-xl bg-white p-6 text-red-600">
                Không tìm thấy trang học tập được yêu cầu.
              </p>
            )}
          </section>

          <aside className="hidden w-56 shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:block">
            <h2 className="font-bold text-slate-800">Mục tiêu tuần</h2>
            <p className="mt-2 text-sm text-slate-500">Hoàn thành 3 trên 5 buổi học</p>
            <div className="student-dashboard-progress mt-4 h-2 overflow-hidden rounded-full">
              <span className="block h-full rounded-full" style={{ width: "60%" }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">Dữ liệu mô phỏng</p>
            <div className="mt-6 rounded-xl bg-emerald-50 p-4">
              <p className="text-sm font-semibold text-emerald-900">Gợi ý học tập</p>
              <p className="mt-2 text-sm leading-6 text-emerald-800">
                Ôn lại mô hình ER trước khi bắt đầu bài tập thiết kế CSDL.
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("lesson")}
                className="mt-3 text-sm font-bold text-emerald-800 hover:underline"
              >
                Xem bài giảng
              </button>
            </div>
          </aside>
        </div>
      </main>
      {profile && !error && !chatUrl && (
        <p
          role="alert"
          className="mx-auto mb-6 max-w-4xl rounded-xl border border-red-200 bg-white p-4 text-sm text-red-600"
        >
          Chưa cấu hình URL hợp lệ cho Chat AI. Hãy kiểm tra thẻ meta datalesson-chat-url.
        </p>
      )}
      {profile && !error && chatUrl && <StudentChatWidget url={chatUrl} />}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<DashboardApp />);