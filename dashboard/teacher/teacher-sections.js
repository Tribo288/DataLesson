(function () {
  const h = React.createElement;

  const classes = [
    { id: "CSDL-K70.1", students: 64, attendance: 94, progress: 82 },
    { id: "CSDL-K70.2", students: 64, attendance: 90, progress: 76 },
  ];
  const students = [
    { name: "Nguyễn Minh Khôi", id: "2251162041", className: "CSDL-K70.1", attendance: 92, score: "8,2", status: "Ổn định", tone: "good" },
    { name: "Trần Ngọc Hà", id: "2251162078", className: "CSDL-K70.1", attendance: 96, score: "9,1", status: "Tốt", tone: "good" },
    { name: "Lê Hoàng Nam", id: "2251162115", className: "CSDL-K70.2", attendance: 68, score: "4,8", status: "Cần hỗ trợ", tone: "risk" },
    { name: "Phạm Thùy Linh", id: "2251162093", className: "CSDL-K70.1", attendance: 82, score: "6,4", status: "Theo dõi", tone: "watch" },
    { name: "Đỗ Gia Bảo", id: "2251162152", className: "CSDL-K70.2", attendance: 90, score: "8,5", status: "Ổn định", tone: "good" },
    { name: "Bùi Khánh Vy", id: "2251162190", className: "CSDL-K70.2", attendance: 68, score: "5,1", status: "Cần hỗ trợ", tone: "risk" },
  ];
  const assignments = [
    { title: "Lab 04 · Chuẩn hóa dữ liệu", kind: "SQL", detail: "Phụ thuộc hàm và chuẩn 3NF", due: "05/01/2027", submitted: 91, total: 128, status: "Đang mở" },
    { title: "Lab 03 · JOIN & GROUP BY", kind: "SQL", detail: "Truy vấn nhiều bảng", due: "Đã đóng · 28/12/2026", submitted: 118, total: 128, status: "Đã đóng" },
    { title: "Bài tập ERD · Quản lý thư viện", kind: "ERD", detail: "Mô hình hóa thực thể và quan hệ", due: "07/01/2027", submitted: 74, total: 128, status: "Đang mở" },
    { title: "Lab 02 · Truy vấn cơ bản", kind: "SQL", detail: "SELECT, WHERE, ORDER BY", due: "Đã đóng · 20/12/2026", submitted: 124, total: 128, status: "Đã đóng" },
  ];
  const errorTopics = [
    { label: "GROUP BY và HAVING", value: 68, detail: "87 sinh viên cần ôn tập" },
    { label: "LEFT JOIN và INNER JOIN", value: 53, detail: "68 sinh viên cần ôn tập" },
    { label: "Khóa ngoại và toàn vẹn dữ liệu", value: 41, detail: "52 sinh viên cần ôn tập" },
    { label: "Chuẩn hóa đến 3NF", value: 34, detail: "44 sinh viên cần ôn tập" },
  ];
  const resources = [
    { title: "Slide · Mô hình quan hệ", kind: "SLIDE", detail: "18 trang · Cập nhật 12/12/2026", tone: "teal" },
    { title: "Schema mẫu · Quản lý thư viện", kind: "SQL", detail: "Tệp SQL · Dùng cho Lab 03", tone: "orange" },
    { title: "Hướng dẫn vẽ sơ đồ ERD", kind: "PDF", detail: "Tài liệu thực hành · 2,4 MB", tone: "violet" },
    { title: "Giáo trình Cơ sở dữ liệu", kind: "RAG", detail: "Kho tài liệu của trợ lý AI", tone: "green" },
  ];

  function Heading(props) {
    return h(
      "div",
      { className: "teacher-section-heading" },
      h(
        "div",
        null,
        h("span", { className: "teacher-section-kicker" }, props.kicker || "DASHBOARD GIẢNG VIÊN"),
        h("h1", null, props.title),
        h("p", null, props.description),
      ),
      props.action || null,
    );
  }

  function MetricGrid(props) {
    return h(
      "section",
      { className: "teacher-section-metrics", "aria-label": "Chỉ số tổng quan" },
      props.items.map(function (item) {
        return h(
          "article",
          { className: "teacher-section-metric panel", key: item.label },
          h("span", { className: `teacher-metric-icon tone-${item.tone || "teal"}` }, item.icon),
          h("small", null, item.label),
          h("strong", null, item.value),
          h("span", { className: "teacher-metric-detail" }, item.detail),
        );
      }),
    );
  }

  function ClassesSection() {
    const [classFilter, setClassFilter] = React.useState("all");
    const visibleStudents = students.filter(function (student) {
      return classFilter === "all" || student.className === classFilter;
    });

    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Lớp học & sinh viên",
        description: "Theo dõi sĩ số, chuyên cần và tình hình học tập của các lớp Cơ sở dữ liệu.",
        action: h("span", { className: "section-semester-badge" }, "HK1 · 2026–2027"),
      }),
      h(MetricGrid, {
        items: [
          { icon: "128", label: "Tổng sinh viên", value: "128", detail: "Trong 2 lớp đang phụ trách", tone: "orange" },
          { icon: "92%", label: "Chuyên cần trung bình", value: "92%", detail: "Tăng 3% so với tháng trước", tone: "teal" },
          { icon: "08", label: "Cần hỗ trợ", value: "8 sinh viên", detail: "Vắng học hoặc chậm tiến độ", tone: "rose" },
        ],
      }),
      h(
        "section",
        { className: "panel teacher-class-list", "aria-label": "Danh sách lớp học" },
        h(
          "div",
          { className: "teacher-section-panel-heading" },
          h(
            "div",
            null,
            h("h2", null, "Lớp đang giảng dạy"),
            h("p", null, "Tiến độ cập nhật theo dữ liệu mô phỏng"),
          ),
        ),
        h(
          "div",
          { className: "teacher-class-cards" },
          classes.map(function (item) {
            return h(
              "article",
              { className: "teacher-class-card", key: item.id },
              h(
                "div",
                { className: "teacher-class-card-heading" },
                h("strong", null, item.id),
                h("span", { className: "class-status-dot" }, "Đang học"),
              ),
              h("p", null, `${item.students} sinh viên · Cơ sở dữ liệu`),
              h(
                "div",
                { className: "teacher-class-card-stats" },
                h("span", null, h("strong", null, `${item.attendance}%`), " chuyên cần"),
                h("span", null, h("strong", null, `${item.progress}%`), " tiến độ bài tập"),
              ),
              h(
                "div",
                { className: "teacher-class-progress" },
                h("span", { style: { width: `${item.progress}%` } }),
              ),
            );
          }),
        ),
      ),
      h(
        "section",
        { className: "panel teacher-table-panel", "aria-labelledby": "class-students-title" },
        h(
          "div",
          { className: "teacher-section-panel-heading teacher-panel-heading-row" },
          h(
            "div",
            null,
            h("h2", { id: "class-students-title" }, "Sinh viên cần theo dõi"),
            h("p", null, "Một số hồ sơ mẫu trong lớp"),
          ),
          h(
            "select",
            {
              "aria-label": "Lọc theo lớp",
              value: classFilter,
              onChange: function (event) {
                setClassFilter(event.target.value);
              },
            },
            h("option", { value: "all" }, "Tất cả lớp"),
            classes.map(function (item) {
              return h("option", { key: item.id, value: item.id }, item.id);
            }),
          ),
        ),
        h(
          "div",
          { className: "teacher-table-scroll" },
          h(
            "table",
            { className: "teacher-data-table" },
            h(
              "thead",
              null,
              h(
                "tr",
                null,
                ["Sinh viên", "Lớp", "Chuyên cần", "Điểm gần nhất", "Tình hình"].map(function (label) {
                  return h("th", { key: label }, label);
                }),
              ),
            ),
            h(
              "tbody",
              null,
              visibleStudents.map(function (student) {
                return h(
                  "tr",
                  { key: student.id },
                  h(
                    "td",
                    null,
                    h("strong", null, student.name),
                    h("small", null, student.id),
                  ),
                  h("td", null, student.className),
                  h("td", null, `${student.attendance}%`),
                  h("td", null, student.score),
                  h(
                    "td",
                    null,
                    h("span", { className: `teacher-status status-${student.tone}` }, student.status),
                  ),
                );
              }),
            ),
          ),
        ),
      ),
    );
  }

  function AssignmentsSection(props) {
    const [filter, setFilter] = React.useState("all");
    const visibleAssignments = assignments.filter(function (item) {
      return filter === "all" || item.kind === filter;
    });
    const filters = [
      ["all", "Tất cả"],
      ["SQL", "SQL"],
      ["ERD", "ERD"],
    ];

    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Bài tập SQL / ERD",
        description: "Quản lý đề bài Lab, bài thực hành ERD và tiến độ nộp bài của các lớp.",
        action: h(
          "button",
          { className: "create-button", type: "button", onClick: props.onCreateLab },
          h("i", { "data-lucide": "plus", "data-size": 16, "aria-hidden": "true" }),
          h("span", null, "Giao bài Lab mới"),
        ),
      }),
      h(MetricGrid, {
        items: [
          { icon: "12", label: "Bài tập trong học kỳ", value: "12", detail: "9 SQL · 3 ERD", tone: "orange" },
          { icon: "03", label: "Đang mở", value: "3 bài", detail: "Hạn gần nhất: 05/01/2027", tone: "teal" },
          { icon: "91%", label: "Tỷ lệ nộp trung bình", value: "91%", detail: "Trên 128 sinh viên", tone: "green" },
        ],
      }),
      h(
        "section",
        { className: "panel teacher-table-panel" },
        h(
          "div",
          { className: "teacher-section-panel-heading teacher-panel-heading-row" },
          h(
            "div",
            null,
            h("h2", null, "Danh sách bài tập"),
            h("p", null, "Lọc theo loại bài để xem nhanh nội dung"),
          ),
          h(
            "div",
            { className: "teacher-section-filter", role: "group", "aria-label": "Lọc loại bài tập" },
            filters.map(function (item) {
              return h(
                "button",
                {
                  key: item[0],
                  type: "button",
                  className: filter === item[0] ? "teacher-section-filter-active" : "",
                  "aria-pressed": filter === item[0],
                  onClick: function () {
                    setFilter(item[0]);
                  },
                },
                item[1],
              );
            }),
          ),
        ),
        h(
          "div",
          { className: "teacher-assignment-list" },
          visibleAssignments.map(function (item) {
            return h(
              "article",
              { className: "teacher-assignment-card", key: item.title },
              h(
                "div",
                { className: "teacher-assignment-title" },
                h("span", { className: `teacher-kind-badge kind-${item.kind.toLowerCase()}` }, item.kind),
                h(
                  "div",
                  null,
                  h("strong", null, item.title),
                  h("small", null, item.detail),
                ),
              ),
              h(
                "div",
                { className: "teacher-assignment-meta" },
                h("span", null, "Hạn nộp"),
                h("strong", null, item.due),
              ),
              h(
                "div",
                { className: "teacher-assignment-progress" },
                h(
                  "div",
                  null,
                  h("span", null, "Đã nộp"),
                  h("strong", null, `${item.submitted}/${item.total}`),
                ),
                h(
                  "div",
                  { className: "teacher-class-progress" },
                  h("span", { style: { width: `${(item.submitted / item.total) * 100}%` } }),
                ),
              ),
              h("span", { className: `teacher-status ${item.status === "Đang mở" ? "status-good" : "status-neutral"}` }, item.status),
            );
          }),
        ),
      ),
    );
  }

  function GradingSection(props) {
    const [filter, setFilter] = React.useState("all");
    const submissions = props.submissions || [];
    const visibleSubmissions = submissions.filter(function (item) {
      return filter === "all" || item.status === filter;
    });
    const filters = [
      ["all", "Tất cả"],
      ["waiting", "Chờ chấm"],
      ["syntax", "Lỗi cú pháp"],
      ["failed", "Chưa đạt"],
    ];

    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Chấm bài & Auto-Grader",
        description: "Rà soát kết quả kiểm thử, phản hồi và ưu tiên các bài đang chờ chấm.",
        action: h("span", { className: "teacher-count-badge" }, "14 bài đang chờ"),
      }),
      h(MetricGrid, {
        items: [
          { icon: "14", label: "Chờ giảng viên xem", value: "14 bài", detail: "3 bài cần ưu tiên", tone: "orange" },
          { icon: "08", label: "Đạt kiểm thử", value: "8 bài", detail: "Đạt từ 7/10 test trở lên", tone: "green" },
          { icon: "03", label: "Cần xem lại", value: "3 bài", detail: "Lỗi cú pháp hoặc chưa đạt", tone: "rose" },
        ],
      }),
      h(
        "section",
        { className: "panel teacher-table-panel" },
        h(
          "div",
          { className: "teacher-section-panel-heading teacher-panel-heading-row" },
          h(
            "div",
            null,
            h("h2", null, "Bài nộp gần đây"),
            h("p", null, "Dữ liệu mô phỏng · Chọn một bài để mở phiếu chấm"),
          ),
          h(
            "div",
            { className: "teacher-section-filter", role: "group", "aria-label": "Lọc bài nộp" },
            filters.map(function (item) {
              return h(
                "button",
                {
                  key: item[0],
                  type: "button",
                  className: filter === item[0] ? "teacher-section-filter-active" : "",
                  "aria-pressed": filter === item[0],
                  onClick: function () {
                    setFilter(item[0]);
                  },
                },
                item[1],
              );
            }),
          ),
        ),
        h(
          "div",
          { className: "teacher-table-scroll" },
          h(
            "table",
            { className: "teacher-data-table" },
            h(
              "thead",
              null,
              h(
                "tr",
                null,
                ["Sinh viên", "Bài tập", "Auto-Grader", "Nộp lúc", "Điểm", "Trạng thái", ""].map(function (label, index) {
                  return h("th", { key: `${label}-${index}` }, label);
                }),
              ),
            ),
            h(
              "tbody",
              null,
              visibleSubmissions.map(function (item) {
                const statusLabels = {
                  waiting: ["Chờ chấm", "status-watch"],
                  syntax: ["Lỗi cú pháp", "status-risk"],
                  failed: ["Chưa đạt", "status-risk"],
                };
                const status = statusLabels[item.status];
                return h(
                  "tr",
                  { key: item.id },
                  h(
                    "td",
                    null,
                    h("strong", null, item.name),
                    h("small", null, item.studentId),
                  ),
                  h(
                    "td",
                    null,
                    h("span", { className: `teacher-kind-badge kind-${item.kind.toLowerCase()}` }, item.kind),
                    ` ${item.assignment}`,
                  ),
                  h("td", null, `${item.tests}/${item.total} test`),
                  h("td", null, item.submitted),
                  h("td", null, `${item.score}/10`),
                  h("td", null, status ? h("span", { className: `teacher-status ${status[1]}` }, status[0]) : "Đã chấm"),
                  h(
                    "td",
                    null,
                    h(
                      "button",
                      { className: "grade-button grade-button-primary", type: "button", onClick: function () { props.onGrade(item); } },
                      item.status === "waiting" ? "Chấm bài" : "Xem bài",
                    ),
                  ),
                );
              }),
            ),
          ),
        ),
      ),
    );
  }

  function InsightsSection() {
    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Phân tích lỗi sai",
        description: "Nhận diện chủ đề sinh viên thường vướng để điều chỉnh bài giảng và bài tập.",
        action: h("span", { className: "section-semester-badge" }, "30 ngày gần nhất"),
      }),
      h(MetricGrid, {
        items: [
          { icon: "68%", label: "Nhầm GROUP BY / HAVING", value: "68%", detail: "Chủ đề cần ưu tiên ôn tập", tone: "orange" },
          { icon: "53%", label: "Nhầm loại JOIN", value: "53%", detail: "LEFT JOIN và INNER JOIN", tone: "teal" },
          { icon: "41%", label: "Lỗi khóa ngoại", value: "41%", detail: "Trên các bài thực hành gần đây", tone: "rose" },
        ],
      }),
      h(
        "section",
        { className: "panel teacher-insights-panel" },
        h(
          "div",
          { className: "teacher-section-panel-heading" },
          h("h2", null, "Chủ đề cần hỗ trợ thêm"),
          h("p", null, "Tỷ lệ sinh viên mắc lỗi trong bài tập gần đây"),
        ),
        h(
          "div",
          { className: "teacher-error-list" },
          errorTopics.map(function (item) {
            return h(
              "article",
              { className: "teacher-error-item", key: item.label },
              h(
                "div",
                { className: "teacher-error-heading" },
                h("strong", null, item.label),
                h("span", null, `${item.value}%`),
              ),
              h(
                "div",
                { className: "teacher-error-track" },
                h("span", { style: { width: `${item.value}%` } }),
              ),
              h("small", null, item.detail),
            );
          }),
        ),
        h(
          "div",
          { className: "teacher-insight-callout" },
          h("strong", null, "Gợi ý: "),
          "Dành thêm một ví dụ từng bước về GROUP BY và HAVING trong buổi học tới.",
        ),
      ),
    );
  }

  function ResourcesSection() {
    const documentsMeta = document.querySelector('meta[name="datalesson-documents-url"]');
    const documentsUrl = documentsMeta && documentsMeta.content ? documentsMeta.content : "/documents";

    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Tài liệu giảng dạy",
        description: "Tập hợp slide, schema mẫu và tài liệu mà thầy/cô dùng trong học kỳ.",
        action: h(
          "a",
          { className: "create-button teacher-link-button", href: documentsUrl, target: "_blank", rel: "noreferrer" },
          h("i", { "data-lucide": "brain-circuit", "data-size": 16, "aria-hidden": "true" }),
          h("span", null, "Quản lý tài liệu RAG"),
        ),
      }),
      h(MetricGrid, {
        items: [
          { icon: "12", label: "Tài liệu giảng dạy", value: "12", detail: "Slide, schema và hướng dẫn", tone: "teal" },
          { icon: "04", label: "Trong kho RAG", value: "4 tài liệu", detail: "Được dùng làm căn cứ trả lời", tone: "green" },
          { icon: "02", label: "Cần cập nhật", value: "2 tài liệu", detail: "Lần cập nhật gần nhất trên 1 năm", tone: "orange" },
        ],
      }),
      h(
        "section",
        { className: "teacher-resource-grid", "aria-label": "Tài liệu mẫu" },
        resources.map(function (item) {
          return h(
            "article",
            { className: "panel teacher-resource-card", key: item.title },
            h("span", { className: `teacher-resource-kind tone-${item.tone}` }, item.kind),
            h("h2", null, item.title),
            h("p", null, item.detail),
            h("span", { className: "teacher-resource-link" }, "Tài liệu minh họa", h("i", { "data-lucide": "arrow-right", "data-size": 14, "aria-hidden": "true" })),
          );
        }),
      ),
      h(
        "p",
        { className: "teacher-demo-note" },
        "Danh sách tài liệu trên dashboard là dữ liệu minh họa; kho tài liệu RAG mở ở trang quản lý riêng.",
      ),
    );
  }

  function SettingsSection() {
    const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
    const [weeklyReportEnabled, setWeeklyReportEnabled] = React.useState(false);

    function preference(label, detail, enabled, onChange) {
      return h(
        "div",
        { className: "teacher-preference-row", key: label },
        h("span", null, h("strong", null, label), h("small", null, detail)),
        h(
          "button",
          {
            type: "button",
            className: `teacher-switch ${enabled ? "teacher-switch-on" : ""}`,
            role: "switch",
            "aria-checked": enabled,
            "aria-label": label,
            onClick: function () {
              onChange(!enabled);
            },
          },
          h("span"),
        ),
      );
    }

    return h(
      "div",
      { className: "teacher-section-page" },
      h(Heading, {
        title: "Cài đặt dashboard",
        description: "Tùy chỉnh thông báo và cách hiển thị thông tin giảng dạy.",
      }),
      h(
        "section",
        { className: "panel teacher-settings-panel" },
        h(
          "div",
          { className: "teacher-section-panel-heading" },
          h("h2", null, "Thông báo"),
          h("p", null, "Các tùy chọn này chỉ lưu trong phiên xem thử."),
        ),
        preference("Thông báo bài nộp mới", "Nhắc khi sinh viên gửi bài tập.", notificationsEnabled, setNotificationsEnabled),
        preference("Báo cáo tiến độ hàng tuần", "Tổng hợp tình hình lớp vào cuối tuần.", weeklyReportEnabled, setWeeklyReportEnabled),
      ),
      h(
        "section",
        { className: "panel teacher-settings-panel" },
        h(
          "div",
          { className: "teacher-section-panel-heading" },
          h("h2", null, "Không gian giảng dạy"),
          h("p", null, "Thông tin mẫu đang áp dụng cho dashboard."),
        ),
        h(
          "div",
          { className: "teacher-settings-summary" },
          h("span", null, h("small", null, "Học kỳ"), h("strong", null, "HK1 · 2026–2027")),
          h("span", null, h("small", null, "Môn học"), h("strong", null, "Cơ sở dữ liệu")),
          h("span", null, h("small", null, "Giảng viên"), h("strong", null, "Minh Anh")),
        ),
      ),
    );
  }

  window.TeacherDashboardSections = {
    classes: ClassesSection,
    assignments: AssignmentsSection,
    grading: GradingSection,
    insights: InsightsSection,
    resources: ResourcesSection,
    settings: SettingsSection,
  };
})();
