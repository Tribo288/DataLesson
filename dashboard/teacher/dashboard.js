const NAV_ITEMS = [
  { id: "overview", label: "Tổng quan", icon: "layout-dashboard" },
  { id: "classes", label: "Lớp học & sinh viên", icon: "users-round" },
  { id: "assignments", label: "Bài tập SQL / ERD", icon: "notebook-pen" },
  { id: "grading", label: "Chấm bài & Auto-Grader", icon: "list-checks", badge: "14" },
  { id: "insights", label: "Phân tích lỗi sai", icon: "chart-no-axes-combined" },
  { id: "ai", label: "Quản lý AI", icon: "bot" },
  { id: "documents", label: "Kho tài liệu RAG", icon: "database" },
  { id: "resources", label: "Tài liệu giảng dạy", icon: "library" },
  { id: "settings", label: "Cài đặt", icon: "settings-2" },
];
const ThemeToggle = window.DataLessonThemeToggle;
const AIManagement = window.TeacherAIManagement;
const TeacherDocuments = window.TeacherDocumentsManager;
const TeacherSections = window.TeacherDashboardSections;

const INITIAL_SUBMISSIONS = [
  { id: "1", name: "Nguyễn Minh Khôi", studentId: "2251162041", className: "K70-CSDL.1", assignment: "Truy vấn JOIN & GROUP BY", kind: "SQL", tests: 8, total: 10, submitted: "09:42 hôm nay", score: "8.0", status: "waiting", initials: "MK", color: "peach" },
  { id: "2", name: "Trần Ngọc Hà", studentId: "2251162078", className: "K70-CSDL.1", assignment: "Sơ đồ ERD — Quản lý thư viện", kind: "ERD", tests: 10, total: 10, submitted: "09:18 hôm nay", score: "9.5", status: "waiting", initials: "TH", color: "lavender" },
  { id: "3", name: "Lê Hoàng Nam", studentId: "2251162115", className: "K70-CSDL.2", assignment: "Chuẩn hóa dữ liệu đến 3NF", kind: "SQL", tests: 4, total: 10, submitted: "08:56 hôm nay", score: "4.0", status: "failed", initials: "HN", color: "mint" },
  { id: "4", name: "Phạm Thùy Linh", studentId: "2251162093", className: "K70-CSDL.1", assignment: "Truy vấn JOIN & GROUP BY", kind: "SQL", tests: 6, total: 10, submitted: "Hôm qua, 22:14", score: "6.0", status: "syntax", initials: "TL", color: "rose" },
  { id: "5", name: "Đỗ Gia Bảo", studentId: "2251162152", className: "K70-CSDL.2", assignment: "Transaction & khóa ngoại", kind: "SQL", tests: 9, total: 10, submitted: "Hôm qua, 20:31", score: "9.0", status: "waiting", initials: "GB", color: "blue" },
];

const AT_RISK_STUDENTS = [
  { name: "Vũ Đức Anh", studentId: "2251162036", reason: "Thiếu Lab 3", detail: "Vắng nộp 2 bài liên tiếp", score: "4.2", initials: "ĐA", color: "peach" },
  { name: "Lê Hoàng Nam", studentId: "2251162115", reason: "Sai chuẩn hóa 3NF", detail: "Điểm bài gần nhất dưới 5", score: "4.8", initials: "HN", color: "mint" },
  { name: "Bùi Khánh Vy", studentId: "2251162190", reason: "Vắng 3 buổi", detail: "Chuyên cần hiện tại 68%", score: "5.1", initials: "KV", color: "lavender" },
  { name: "Nguyễn Quốc Huy", studentId: "2251162071", reason: "Thiếu Lab 2 & 3", detail: "Chưa có bài nộp trong 14 ngày", score: "3.9", initials: "QH", color: "rose" },
  { name: "Phan Thảo My", studentId: "2251162186", reason: "Nhầm LEFT / INNER JOIN", detail: "Sai 4 câu truy vấn liên tiếp", score: "5.4", initials: "TM", color: "blue" },
];

const SECTION_COPY = {
  classes: ["Lớp học & sinh viên", "Theo dõi danh sách lớp, chuyên cần và tiến độ học tập của 128 sinh viên."],
  assignments: ["Bài tập SQL / ERD", "Quản lý đề bài Lab, sơ đồ ERD và lịch giao bài cho các lớp."],
  grading: ["Chấm bài & Auto-Grader", "14 bài nộp đang chờ được xem lại và phản hồi."],
  insights: ["Phân tích lỗi sai", "Khám phá những khái niệm CSDL mà sinh viên cần được hỗ trợ thêm."],
  ai: ["Quản lý AI", "Theo dõi cách sinh viên sử dụng AI và điều chỉnh kho giáo trình cho lớp học."],
  documents: ["Kho tài liệu RAG", "Tải lên và quản lý tài liệu dùng làm căn cứ cho trợ lý AI."],
  resources: ["Tài liệu giảng dạy", "Tổng hợp slide, schema mẫu và tài liệu thực hành SQL."],
  settings: ["Cài đặt", "Tùy chỉnh thông tin giảng viên và không gian lớp học."],
};

function Icon({ name, size = 18, className = "" }) {
  return <i data-lucide={name} data-size={size} className={className} aria-hidden="true" />;
}

function CatPaw({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <ellipse cx="16" cy="20.5" rx="8.1" ry="6.4" fill="currentColor" />
      <ellipse cx="7.7" cy="11.4" rx="3.1" ry="4.2" transform="rotate(-23 7.7 11.4)" fill="currentColor" />
      <ellipse cx="14.1" cy="7.7" rx="3.1" ry="4.2" transform="rotate(-5 14.1 7.7)" fill="currentColor" />
      <ellipse cx="21" cy="8.2" rx="3.1" ry="4.2" transform="rotate(9 21 8.2)" fill="currentColor" />
      <ellipse cx="26.1" cy="13" rx="3.1" ry="4.2" transform="rotate(25 26.1 13)" fill="currentColor" />
    </svg>
  );
}

function MascotWidget() {
  return (
    <img className="mascot-art" src="../../assets/mascot/mascot-wave.webp" alt="Mascot mèo cam của DataLesson" />
  );
}

function Sidebar({ activeSection, onNavigate, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <button className="sidebar-scrim" type="button" aria-label="Đóng menu" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`} aria-label="Điều hướng chính">
        <a className="brand" href="./" aria-label="DataLesson, tổng quan">
          <span className="brand-mark"><img src="../../assets/icons/favicon.ico" alt="" /></span>
          <span className="brand-copy"><strong>Data<span>Lesson</span></strong><small>Giảng viên CSDL</small></span>
          <button type="button" className="sidebar-close icon-button" aria-label="Đóng menu" onClick={(event) => { event.preventDefault(); onClose(); }}><Icon name="x" /></button>
        </a>
        <div className="workspace-label">KHÔNG GIAN GIẢNG DẠY</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button key={item.id} type="button" className={`nav-item ${activeSection === item.id ? "nav-item-active" : ""}`} onClick={() => { onNavigate(item.id); onClose(); }}>
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sandbox-card">
            <span className="sandbox-icon"><Icon name="terminal" size={17} /></span>
            <span className="sandbox-copy"><strong>SQL Sandbox</strong><small><i /> Đang hoạt động</small></span>
            <Icon name="arrow-up-right" size={15} className="sandbox-arrow" />
          </div>
          <div className="sidebar-user">
            <div className="avatar avatar-teacher">MA</div>
            <div className="sidebar-user-copy"><strong>Minh Anh</strong><small>Giảng viên</small></div>
            <button className="icon-button user-more" type="button" aria-label="Tùy chọn tài khoản"><Icon name="ellipsis" /></button>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({ query, onQueryChange, onCreateLab, onNotify }) {
  const [semester, setSemester] = React.useState("HK1 2026–2027");
  const [className, setClassName] = React.useState("CSDL-K70");
  return (
    <header className="topbar">
      <label className="search-box">
        <Icon name="search" size={18} />
        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder="Tìm sinh viên, bài tập, câu lệnh SQL..." aria-label="Tìm kiếm" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions">
        <div className="class-selectors">
          <label className="sr-only" htmlFor="semester-select">Học kỳ</label>
          <select id="semester-select" value={semester} onChange={(event) => setSemester(event.target.value)}>
            <option>HK1 2026–2027</option><option>HK2 2025–2026</option>
          </select>
          <span className="selector-dot">·</span>
          <label className="sr-only" htmlFor="class-select">Lớp học</label>
          <select id="class-select" value={className} onChange={(event) => setClassName(event.target.value)}>
            <option>CSDL-K70</option><option>CSDL-K69</option><option>CSDL-K68</option>
          </select>
        </div>
        <button className="create-button" type="button" onClick={onCreateLab} aria-label="Giao bài Lab mới"><Icon name="plus" size={17} /><span>Giao bài Lab mới</span></button>
        <button className="icon-button notification-button" type="button" onClick={onNotify} aria-label="Thông báo"><Icon name="bell" size={19} /><i /></button>
        <ThemeToggle />
        <div className="avatar avatar-teacher topbar-avatar" aria-label="Minh Anh">MA</div>
      </div>
    </header>
  );
}

function KpiCard({ icon, label, value, detail, trend, tone, progress }) {
  return (
    <article className="kpi-card">
      <div className={`kpi-icon kpi-icon-${tone}`}><Icon name={icon} size={19} /></div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-foot">
        {trend ? <span className="kpi-trend"><Icon name="arrow-up-right" size={14} />{trend}</span> : <span className="kpi-detail">{detail}</span>}
        {trend && <span className="kpi-detail">{detail}</span>}
        {progress && <span className="kpi-sparkline" aria-label="Xu hướng tăng"><svg viewBox="0 0 82 28" fill="none"><path d="M2 22 15 17l12 4 13-13 13 8 12-10 15 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M2 22 15 17l12 4 13-13 13 8 12-10 15 3v17H2Z" fill="currentColor" opacity=".1" /></svg></span>}
      </div>
    </article>
  );
}

function AnalyticsCharts() {
  const progressCanvas = React.useRef(null);
  const errorsCanvas = React.useRef(null);

  React.useEffect(() => {
    if (!window.Chart || !progressCanvas.current || !errorsCanvas.current) return undefined;
    const chartFont = { family: "Inter, sans-serif", size: 11 };
    const getChartTheme = () => {
      const styles = window.getComputedStyle(document.documentElement);
      return {
        text: styles.getPropertyValue("--td-chart-text").trim(),
        grid: styles.getPropertyValue("--td-chart-grid").trim(),
        tooltip: styles.getPropertyValue("--td-chart-tooltip").trim(),
        teal: styles.getPropertyValue("--td-teal").trim(),
        surface: styles.getPropertyValue("--td-surface").trim(),
      };
    };
    const chartTheme = getChartTheme();
    const progressChart = new window.Chart(progressCanvas.current, {
      type: "bar",
      data: {
        labels: ["ER", "Đại số QH", "SQL cơ bản", "JOIN / Subquery", "3NF / BCNF", "Transaction"],
        datasets: [
          { type: "bar", label: "Tỷ lệ nộp bài", data: [97, 91, 88, 76, 69, 62], backgroundColor: "#FED7AA", hoverBackgroundColor: "#FB923C", borderRadius: 5, maxBarThickness: 25, yAxisID: "y" },
          { type: "line", label: "Điểm trung bình", data: [8.4, 7.9, 7.6, 7.1, 6.8, 7.2], borderColor: chartTheme.teal, backgroundColor: chartTheme.teal, pointBackgroundColor: chartTheme.surface, pointBorderColor: chartTheme.teal, pointBorderWidth: 2, pointRadius: 4, pointHoverRadius: 6, borderWidth: 2.5, tension: 0.35, yAxisID: "y1" },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: { legend: { position: "bottom", labels: { usePointStyle: true, pointStyle: "circle", boxWidth: 7, boxHeight: 7, padding: 18, color: chartTheme.text, font: chartFont } }, tooltip: { backgroundColor: chartTheme.tooltip, padding: 11, titleFont: chartFont, bodyFont: chartFont, displayColors: true } },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { color: chartTheme.text, font: chartFont, maxRotation: 0, minRotation: 0 } },
          y: { min: 0, max: 100, ticks: { stepSize: 25, color: chartTheme.text, font: chartFont, callback: (value) => `${value}%` }, grid: { color: chartTheme.grid, drawBorder: false }, border: { display: false } },
          y1: { position: "right", min: 0, max: 10, ticks: { stepSize: 2, color: chartTheme.text, font: chartFont }, grid: { drawOnChartArea: false }, border: { display: false } },
        },
      },
    });
    const errorsChart = new window.Chart(errorsCanvas.current, {
      type: "bar",
      data: {
        labels: ["GROUP BY / HAVING", "LEFT vs INNER JOIN", "Khóa ngoại / toàn vẹn", "Chuẩn hóa 3NF"],
        datasets: [{ data: [68, 53, 41, 34], backgroundColor: ["#FB923C", "#FDBA74", "#FCD5B5", "#FFE8D5"], borderRadius: 5, borderSkipped: false, barThickness: 17 }],
      },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { backgroundColor: chartTheme.tooltip, padding: 10, titleFont: chartFont, bodyFont: chartFont, callbacks: { label: (context) => ` ${context.raw}% sinh viên mắc lỗi` } } },
        scales: {
          x: { min: 0, max: 100, ticks: { stepSize: 25, color: chartTheme.text, font: chartFont, callback: (value) => `${value}%` }, grid: { color: chartTheme.grid }, border: { display: false } },
          y: { grid: { display: false }, border: { display: false }, ticks: { color: chartTheme.text, font: { ...chartFont, size: 11 }, padding: 8 } },
        },
      },
    });
    const syncChartTheme = () => {
      const nextTheme = getChartTheme();
      progressChart.options.plugins.legend.labels.color = nextTheme.text;
      progressChart.options.plugins.tooltip.backgroundColor = nextTheme.tooltip;
      progressChart.options.scales.x.ticks.color = nextTheme.text;
      progressChart.options.scales.y.ticks.color = nextTheme.text;
      progressChart.options.scales.y.grid.color = nextTheme.grid;
      progressChart.options.scales.y1.ticks.color = nextTheme.text;
      progressChart.data.datasets[1].borderColor = nextTheme.teal;
      progressChart.data.datasets[1].backgroundColor = nextTheme.teal;
      progressChart.data.datasets[1].pointBorderColor = nextTheme.teal;
      progressChart.data.datasets[1].pointBackgroundColor = nextTheme.surface;
      errorsChart.options.plugins.tooltip.backgroundColor = nextTheme.tooltip;
      errorsChart.options.scales.x.ticks.color = nextTheme.text;
      errorsChart.options.scales.x.grid.color = nextTheme.grid;
      errorsChart.options.scales.y.ticks.color = nextTheme.text;
      progressChart.update("none");
      errorsChart.update("none");
    };
    window.addEventListener("datalesson-theme-change", syncChartTheme);
    return () => {
      window.removeEventListener("datalesson-theme-change", syncChartTheme);
      progressChart.destroy();
      errorsChart.destroy();
    };
  }, []);

  return (
    <section className="analytics-grid" aria-label="Phân tích học tập">
      <article className="panel chart-panel progress-panel">
        <div className="panel-heading">
          <div><h2>Tiến độ & điểm trung bình</h2><p>Tỷ lệ nộp bài và điểm theo từng chương</p></div>
          <button className="icon-button panel-more" type="button" aria-label="Thêm tùy chọn"><Icon name="ellipsis" /></button>
        </div>
        <div className="chart-canvas progress-canvas"><canvas ref={progressCanvas} aria-label="Biểu đồ tỷ lệ nộp bài và điểm trung bình theo chương" role="img" /></div>
      </article>
      <article className="panel chart-panel error-panel">
        <div className="panel-heading">
          <div><h2>Lỗi CSDL thường gặp</h2><p>Những nội dung cần ôn tập thêm</p></div>
          <span className="chart-period">Tuần này <Icon name="chevron-down" size={14} /></span>
        </div>
        <div className="chart-canvas error-canvas"><canvas ref={errorsCanvas} aria-label="Biểu đồ lỗi CSDL sinh viên thường gặp" role="img" /></div>
        <div className="error-chart-note"><span className="note-dot" />68% sinh viên còn nhầm <code>GROUP BY</code> và <code>HAVING</code></div>
      </article>
    </section>
  );
}

const FILTERS = [
  { id: "all", label: "Tất cả", count: null },
  { id: "waiting", label: "Chờ chấm", count: "3" },
  { id: "syntax", label: "Lỗi cú pháp", count: null },
  { id: "failed", label: "Chưa đạt", count: null },
];

function SubmissionTable({ submissions, filter, onFilterChange, onGrade }) {
  const visibleSubmissions = submissions.filter((submission) => filter === "all" || submission.status === filter);
  return (
    <section className="panel submissions-panel">
      <div className="panel-heading submissions-heading">
        <div><div className="title-with-count"><h2>Bài nộp cần chấm</h2><span className="total-count">14</span></div><p>Xem nhanh kết quả và phản hồi cho sinh viên</p></div>
        <button type="button" className="text-link" onClick={() => onFilterChange("all")}>Xem tất cả <Icon name="arrow-right" size={15} /></button>
      </div>
      <div className="filter-tabs" role="tablist" aria-label="Lọc bài nộp">
        {FILTERS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={filter === item.id} className={`filter-tab ${filter === item.id ? "filter-tab-active" : ""}`} onClick={() => onFilterChange(item.id)}>{item.label}{item.count && <span>{item.count}</span>}</button>)}
      </div>
      <div className="table-scroll">
        <table className="submission-table">
          <thead><tr><th>Sinh viên</th><th>Lớp</th><th>Bài tập</th><th>Auto-Grader</th><th>Thời gian nộp</th><th>Điểm dự kiến</th><th>Trạng thái</th><th><span className="sr-only">Thao tác</span></th></tr></thead>
          <tbody>
            {visibleSubmissions.map((submission) => {
              const status = {
                waiting: ["Chờ chấm", "status-waiting"],
                syntax: ["Lỗi cú pháp", "status-syntax"],
                failed: ["Chưa đạt", "status-failed"],
              }[submission.status];
              return (
                <tr key={submission.id}>
                  <td><div className="student-cell"><span className={`avatar avatar-${submission.color}`}>{submission.initials}</span><span><strong>{submission.name}</strong><small>{submission.studentId}</small></span></div></td>
                  <td className="class-cell">{submission.className}</td>
                  <td><span className={`assignment-badge badge-${submission.kind.toLowerCase()}`}>{submission.kind}</span><span className="assignment-name">{submission.assignment}</span></td>
                  <td><div className="grader-cell"><div className="grader-label"><span>{submission.tests}/{submission.total} test</span><small>{Math.round(submission.tests / submission.total * 100)}%</small></div><div className="progress-track"><span className={submission.tests < 6 ? "progress-low" : ""} style={{ width: `${submission.tests / submission.total * 100}%` }} /></div></div></td>
                  <td className="submitted-cell">{submission.submitted}</td>
                  <td><span className={`score-value ${Number(submission.score) < 5 ? "score-low" : ""}`}>{submission.score}<small>/10</small></span></td>
                  <td><span className={`status-pill ${status[1]}`}><i />{status[0]}</span></td>
                  <td><button className={`grade-button ${submission.status === "waiting" ? "grade-button-primary" : ""}`} type="button" onClick={() => onGrade(submission)}>{submission.status === "waiting" ? "Chấm bài" : "Xem bài"}</button></td>
                </tr>
              );
            })}
            {visibleSubmissions.length === 0 && <tr><td colSpan="8"><div className="empty-state"><CatPaw /><strong>Chưa tìm thấy bài nộp phù hợp</strong><span>Thử thay đổi từ khóa hoặc bộ lọc nhé.</span></div></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="table-footer"><span>Đang hiển thị <strong>{visibleSubmissions.length}</strong> / 14 bài nộp gần nhất</span><button type="button" onClick={() => onFilterChange("all")}>Mở sổ chấm bài <Icon name="arrow-right" size={14} /></button></div>
    </section>
  );
}

function AtRiskWidget({ reminded, onRemind }) {
  return (
    <section className="panel at-risk-panel">
      <div className="panel-heading at-risk-heading">
        <div><div className="title-with-count"><h2>Cần thêm một chút quan tâm</h2><span className="risk-count">5</span></div><p>Những bạn có thể cần thầy/cô hỗ trợ</p></div>
        <span className="risk-icon"><Icon name="heart-handshake" size={18} /></span>
      </div>
      <div className="risk-list">
        {AT_RISK_STUDENTS.map((student) => (
          <article className="risk-student" key={student.studentId}>
            <span className={`avatar avatar-${student.color}`}>{student.initials}</span>
            <div className="risk-student-copy"><div className="risk-student-name">{student.name}<span>{student.score}</span></div><small>{student.studentId} · {student.detail}</small><span className="risk-reason"><Icon name="alert-circle" size={12} />{student.reason}</span></div>
            <button type="button" className={`remind-button ${reminded.includes(student.studentId) ? "remind-done" : ""}`} onClick={() => onRemind(student.studentId)} aria-label={`Nhắc nhở ${student.name}`}>{reminded.includes(student.studentId) ? <><Icon name="check" size={14} /> Đã nhắc</> : <><Icon name="send" size={13} /> Nhắc nhở</>}</button>
          </article>
        ))}
      </div>
      <button type="button" className="support-link">Xem danh sách hỗ trợ <Icon name="arrow-right" size={15} /></button>
    </section>
  );
}

function QuickCreateModal({ onClose, onCreate }) {
  const [title, setTitle] = React.useState("");
  const [kind, setKind] = React.useState("SQL");
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="create-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Đóng"><Icon name="x" /></button>
        <span className="modal-icon"><Icon name="notebook-pen" size={21} /></span>
        <h2 id="modal-title">Giao bài Lab mới</h2>
        <p>Tạo bài tập mới cho lớp CSDL-K70.</p>
        <form onSubmit={(event) => { event.preventDefault(); if (title.trim()) onCreate(title.trim(), kind); }}>
          <label htmlFor="assignment-title">Tên bài tập</label>
          <input id="assignment-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="VD: Thực hành truy vấn JOIN" autoFocus required />
          <label htmlFor="assignment-kind">Loại bài</label>
          <select id="assignment-kind" value={kind} onChange={(event) => setKind(event.target.value)}><option>SQL</option><option>ERD</option></select>
          <div className="modal-actions"><button type="button" className="cancel-button" onClick={onClose}>Để sau</button><button type="submit" className="create-button"><Icon name="send" size={15} /> Tạo bài tập</button></div>
        </form>
      </section>
    </div>
  );
}

function GradeModal({ submission, onClose, onSave }) {
  const [feedback, setFeedback] = React.useState("");
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="create-modal grade-modal" role="dialog" aria-modal="true" aria-labelledby="grade-modal-title">
        <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Đóng"><Icon name="x" /></button>
        <span className="modal-icon modal-icon-teal"><Icon name="clipboard-check" size={21} /></span>
        <h2 id="grade-modal-title">{submission.status === "waiting" ? "Chấm bài nộp" : "Xem bài nộp"}</h2>
        <p>{submission.name} · {submission.assignment}</p>
        <div className="grade-summary"><span>Auto-Grader<strong>{submission.tests}/{submission.total} test đạt</strong></span><span>Điểm gợi ý<strong>{submission.score} / 10</strong></span></div>
        <label htmlFor="grade-feedback">Nhận xét cho sinh viên</label>
        <textarea id="grade-feedback" rows="3" value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="Ghi chú điểm tốt hoặc nội dung cần cải thiện..." />
        <div className="modal-actions"><button type="button" className="cancel-button" onClick={onClose}>Đóng</button><button type="button" className="create-button" onClick={() => onSave(submission.id)}><Icon name="check" size={15} /> Lưu nhận xét</button></div>
      </section>
    </div>
  );
}

function DashboardContent({ onCreateLab, query, filter, onFilterChange, submissions, onGrade, reminded, onRemind }) {
  const matchedSubmissions = submissions.filter((submission) => {
    const normalized = query.trim().toLocaleLowerCase("vi");
    if (!normalized) return true;
    return [submission.name, submission.studentId, submission.assignment, submission.className, submission.kind].some((value) => value.toLocaleLowerCase("vi").includes(normalized));
  });

  return (
    <>
      <section className="welcome-banner">
        <div className="welcome-copy">
          <span className="welcome-eyebrow"><span className="greeting-sun"><Icon name="sun" size={14} /></span> {new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date()).toLocaleUpperCase("vi")}</span>
          <h1>Chào buổi sáng, thầy/cô <span className="wave">✳</span></h1>
          <p>Có <strong>14 bài SQL</strong> đang chờ duyệt. Mình cùng bắt đầu ngày mới thật nhẹ nhàng nhé!</p>
          <button type="button" className="welcome-action" onClick={() => onFilterChange("waiting")}>Bắt đầu chấm bài <Icon name="arrow-right" size={16} /></button>
        </div>
        <div className="banner-decoration"><span className="banner-paw paw-one"><CatPaw /></span><span className="banner-paw paw-two"><CatPaw /></span><span className="banner-orbit" /><MascotWidget /></div>
        <div className="banner-bottom-mark"><CatPaw /></div>
      </section>

      <section className="kpi-grid" aria-label="Chỉ số học tập">
        <KpiCard icon="users-round" tone="orange" label="Tổng sinh viên" value="128" detail="92% chuyên cần" progress={false} />
        <KpiCard icon="clipboard-list" tone="amber" label="Bài Lab chờ chấm" value="14" detail="3 bài cần ưu tiên" />
        <KpiCard icon="chart-no-axes-column-increasing" tone="teal" label="Điểm TB giữa kỳ" value={<>{7.4}<small className="kpi-unit"> / 10</small></>} trend="+0.6" detail="so với tuần trước" />
        <KpiCard icon="trophy" tone="green" label="Dự kiến qua môn" value="86%" detail="↑ 4% so với HK trước" progress />
      </section>

      <AnalyticsCharts />
      <SubmissionTable submissions={matchedSubmissions} filter={filter} onFilterChange={onFilterChange} onGrade={onGrade} />
      <AtRiskWidget reminded={reminded} onRemind={onRemind} />
      <footer className="dashboard-footer"><span>DataLesson <CatPaw /> Làm việc vui, dạy học nhẹ nhàng.</span><span>Dữ liệu minh họa · Học kỳ 1 năm học 2026–2027</span></footer>
    </>
  );
}

function DashboardApp() {
  const [activeSection, setActiveSection] = React.useState("overview");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState("all");
  const [submissions, setSubmissions] = React.useState(INITIAL_SUBMISSIONS);
  const [reminded, setReminded] = React.useState([]);
  const [modal, setModal] = React.useState(null);
  const [toast, setToast] = React.useState("");

  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
  });

  React.useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const createLab = (title, kind) => {
    setModal(null);
    setToast(`Đã tạo bài ${kind}: ${title}`);
  };
  const saveGrade = (submissionId) => {
    setSubmissions((current) => current.map((item) => item.id === submissionId ? { ...item, status: "graded" } : item));
    setModal(null);
    setToast("Đã lưu nhận xét và cập nhật trạng thái bài nộp.");
  };
  const remindStudent = (studentId) => {
    setReminded((current) => current.includes(studentId) ? current : [...current, studentId]);
    setToast("Đã gửi lời nhắc đến sinh viên.");
  };
  const handleGrade = (submission) => setModal({ type: "grade", submission });

  return (
    <div className="dashboard-shell">
      <Sidebar activeSection={activeSection} onNavigate={setActiveSection} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="main-area">
        <Header query={query} onQueryChange={setQuery} onCreateLab={() => setModal({ type: "create" })} onNotify={() => setToast("Thầy/cô đã cập nhật đầy đủ thông báo mới nhất.")} />
        <div className="dashboard-content">
          {activeSection === "overview" ? (
            <DashboardContent onCreateLab={() => setModal({ type: "create" })} query={query} filter={filter} onFilterChange={setFilter} submissions={submissions.filter((item) => item.status !== "graded")} onGrade={handleGrade} reminded={reminded} onRemind={remindStudent} />
          ) : activeSection === "ai" && AIManagement ? (
            <AIManagement onManageDocuments={() => setActiveSection("documents")} />
          ) : activeSection === "documents" && TeacherDocuments ? (
            <TeacherDocuments />
          ) : TeacherSections[activeSection] ? (
            React.createElement(TeacherSections[activeSection], {
              onCreateLab: () => setModal({ type: "create" }),
              onGrade: handleGrade,
              onManageDocuments: () => setActiveSection("documents"),
              submissions,
            })
          ) : (
            <section className="section-placeholder panel">
              <span className="section-placeholder-icon"><Icon name={NAV_ITEMS.find((item) => item.id === activeSection)?.icon || "layout-dashboard"} size={25} /></span>
              <span className="section-kicker">DataLesson · CSDL-K70</span>
              <h1>{SECTION_COPY[activeSection]?.[0]}</h1>
              <p>{SECTION_COPY[activeSection]?.[1]}</p>
              <div className="placeholder-stats"><span><strong>{activeSection === "grading" ? "14" : "128"}</strong>{activeSection === "grading" ? "bài cần chấm" : "sinh viên đang theo học"}</span><span><strong>HK1</strong>2026–2027</span></div>
              <button type="button" className="create-button" onClick={() => setActiveSection("overview")}><Icon name="arrow-left" size={16} /> Trở về tổng quan</button>
              <CatPaw className="placeholder-paw" />
            </section>
          )}
        </div>
      </main>
      {modal?.type === "create" && <QuickCreateModal onClose={() => setModal(null)} onCreate={createLab} />}
      {modal?.type === "grade" && <GradeModal submission={modal.submission} onClose={() => setModal(null)} onSave={saveGrade} />}
      {toast && <div className="toast-message" role="status"><span><Icon name="check" size={16} /></span>{toast}</div>}
      <button className="mobile-menu-button icon-button" type="button" aria-label="Mở menu" onClick={() => setMobileOpen(true)}><Icon name="menu" /></button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<DashboardApp />);
