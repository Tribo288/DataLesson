(() => {
  const STORAGE_KEY = 'datalesson_prototype_v1';
  const ER_KEY = 'datalesson_er_v1';
  const SQL_KEY = 'datalesson_sql_v1';

  const iconPaths = {
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 4.5V22M8 6h8M8 10h6"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8z"/><path d="m2 12 10 5 10-5M2 16l10 5 10-5"/>',
    chart: '<path d="M4 3v18h17"/><path d="m7 15 4-5 4 3 5-7"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1A1.7 1.7 0 0 0 8.5 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H3v-4h.1A1.7 1.7 0 0 0 4.6 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1V3h4v.1A1.7 1.7 0 0 0 15.5 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.14.37.36.7.66.96.3.26.68.39 1.07.4H21v4h-.1a1.7 1.7 0 0 0-1.5.64z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    play: '<path d="m8 5 11 7-11 7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    alert: '<path d="M10.3 3.9 2.5 17.2A1.8 1.8 0 0 0 4.1 20h15.8a1.8 1.8 0 0 0 1.6-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 10v7M14 10v7"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',
    filter: '<path d="M4 5h16M7 12h10M10 19h4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M7 3v6h8V3M7 21v-8h10v8"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    cursor: '<path d="m4 3 7 18 2-8 8-2z"/>',
    square: '<rect x="4" y="4" width="16" height="16" rx="2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/>',
    sparkle: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-1 .8-1.8 1.1-1.8 2.8M12 17h.01"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1 9 4.5-2 4.5 2-1-9"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9H3z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
    refresh: '<path d="M20 7h-5V2M4 17h5v5"/><path d="M20 7a9 9 0 0 0-15-2M4 17a9 9 0 0 0 15 2"/>',
    external: '<path d="M15 3h6v6M10 14 21 3"/><path d="M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l2 2M14 9l2 2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
  };

  const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.database}</svg>`;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const roleLabels = { guest: 'Khách', student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị viên' };
  const roleIcons = { student: 'book', teacher: 'users', admin: 'shield' };

  function defaultData() {
    return {
      role: 'guest',
      theme: 'light',
      enrolled: [1, 2],
      users: [
        { id: 1, name: 'Nguyễn Minh Anh', email: 'minhanh@datalesson.vn', role: 'student', status: 'active', joined: '2026-09-02' },
        { id: 2, name: 'Trần Quốc Bảo', email: 'quocbao@datalesson.vn', role: 'student', status: 'active', joined: '2026-09-04' },
        { id: 3, name: 'Lê Thu Hà', email: 'thuha@datalesson.vn', role: 'student', status: 'locked', joined: '2026-09-06' },
        { id: 4, name: 'Phạm Đức Nam', email: 'ducnam@datalesson.vn', role: 'student', status: 'active', joined: '2026-09-07' },
        { id: 5, name: 'TS. Nguyễn Văn Hùng', email: 'hung.nv@datalesson.vn', role: 'teacher', status: 'active', joined: '2026-08-20' },
        { id: 6, name: 'ThS. Phạm Thị Lan', email: 'lan.pt@datalesson.vn', role: 'teacher', status: 'active', joined: '2026-08-22' },
        { id: 7, name: 'Hoàng Gia Bảo', email: 'giabao@datalesson.vn', role: 'admin', status: 'active', joined: '2026-08-15' }
      ],
      courses: [
        { id: 1, title: 'Mô hình ER và chuyển đổi sang lược đồ quan hệ', category: 'Thiết kế CSDL', level: 'Cơ bản', lessons: 8, students: 126, duration: '4 giờ 30 phút', progress: 62, status: 'published', color: 'mint', description: 'Học cách đọc phát biểu nghiệp vụ, xác định thực thể, thuộc tính và ràng buộc quan hệ trước khi chuyển thành bảng.' },
        { id: 2, title: 'SQL Playground: Truy vấn dữ liệu từ cơ bản', category: 'SQL', level: 'Cơ bản', lessons: 12, students: 184, duration: '6 giờ', progress: 35, status: 'published', color: 'blue', description: 'Thực hành SELECT, WHERE, JOIN và GROUP BY trên bộ dữ liệu quản lý sinh viên giả lập.' },
        { id: 3, title: 'Chuẩn hóa CSDL: 1NF đến BCNF', category: 'Chuẩn hóa', level: 'Trung bình', lessons: 10, students: 98, duration: '5 giờ', progress: 0, status: 'published', color: 'amber', description: 'Nhận diện phụ thuộc hàm, loại bỏ dư thừa và từng bước đưa lược đồ về dạng chuẩn.' },
        { id: 4, title: 'Đồ án thiết kế CSDL Quản lý thư viện', category: 'Đồ án', level: 'Nâng cao', lessons: 6, students: 54, duration: '3 giờ 30 phút', progress: 0, status: 'draft', color: 'violet', description: 'Một đề đồ án hoàn chỉnh từ phân tích yêu cầu, vẽ ER, chuẩn hóa đến viết truy vấn báo cáo.' },
        { id: 5, title: 'Phụ thuộc hàm và tìm khóa liên kết', category: 'Chuẩn hóa', level: 'Trung bình', lessons: 7, students: 77, duration: '3 giờ 20 phút', progress: 0, status: 'published', color: 'blue', description: 'Xác định tập thuộc tính khóa từ phụ thuộc hàm và kiểm tra khóa ứng viên.' }
      ],
      assignments: [
        { id: 1, title: 'Bài tập 1: Vẽ ER cho hệ thống quản lý thư viện', courseId: 1, type: 'ER Diagram', due: '2026-12-05', status: 'submitted', score: null, submissions: 32 },
        { id: 2, title: 'Bài tập 2: Truy vấn dữ liệu sinh viên', courseId: 2, type: 'SQL', due: '2026-12-08', status: 'pending', score: null, submissions: 18 },
        { id: 3, title: 'Bài tập 3: Chuẩn hóa lược đồ bán hàng', courseId: 3, type: 'Chuẩn hóa', due: '2026-12-12', status: 'todo', score: null, submissions: 0 },
        { id: 4, title: 'Kiểm tra giữa kỳ', courseId: 1, type: 'Lý thuyết', due: '2026-11-30', status: 'graded', score: 8.5, submissions: 41 }
      ],
      lessons: [
        { id: 1, courseId: 1, title: 'Nhận diện thực thể và thuộc tính', duration: '18 phút', status: 'completed' },
        { id: 2, courseId: 1, title: 'Các loại quan hệ và bản số', duration: '24 phút', status: 'completed' },
        { id: 3, courseId: 1, title: 'Thực hành vẽ ER trên trình biên tập', duration: '32 phút', status: 'current' },
        { id: 4, courseId: 1, title: 'Chuyển ER thành lược đồ quan hệ', duration: '26 phút', status: 'locked' },
        { id: 5, courseId: 2, title: 'Làm quen với bảng và kiểu dữ liệu', duration: '16 phút', status: 'completed' },
        { id: 6, courseId: 2, title: 'Truy vấn SELECT đầu tiên', duration: '22 phút', status: 'current' }
      ],
      savedQueries: [
        { id: 1, name: 'Sinh viên có điểm cao', sql: 'SELECT id, name, class, gpa FROM students WHERE gpa >= 3.2 ORDER BY gpa DESC;' },
        { id: 2, name: 'Danh sách khóa học', sql: 'SELECT * FROM courses ORDER BY id ASC;' }
      ],
      settings: { email: true, deadlines: true, publicProfile: false, autoSave: true },
      notificationsRead: false
    };
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved ? { ...defaultData(), ...saved } : defaultData();
    } catch {
      return defaultData();
    }
  }

  let state = loadState();
  let filters = { course: '', category: 'Tất cả', users: '', userRole: 'Tất cả', assignment: 'all' };
  let selectedEntity = 'sinh_vien';
  let dragging = null;
  let sqlResult = null;
  let lastSql = '';
  let relations = [{ from: 'sinh_vien', to: 'dang_ky' }, { from: 'mon_hoc', to: 'dang_ky' }];

  const sqlData = {
    students: [
      { id: 1, name: 'Nguyễn Minh Anh', class: 'CNTT01', gpa: 3.6 },
      { id: 2, name: 'Trần Quốc Bảo', class: 'CNTT01', gpa: 3.2 },
      { id: 3, name: 'Lê Thu Hà', class: 'CNTT02', gpa: 3.8 },
      { id: 4, name: 'Phạm Đức Nam', class: 'CNTT02', gpa: 2.9 },
      { id: 5, name: 'Hoàng Gia Bảo', class: 'CNTT03', gpa: 3.5 }
    ],
    courses: [
      { id: 1, title: 'Cơ sở dữ liệu', credits: 3 },
      { id: 2, title: 'Cấu trúc dữ liệu', credits: 3 },
      { id: 3, title: 'Lập trình Web', credits: 4 }
    ],
    enrollments: [
      { id: 1, student_id: 1, course_id: 1, semester: '2026-1' },
      { id: 2, student_id: 2, course_id: 1, semester: '2026-1' },
      { id: 3, student_id: 3, course_id: 2, semester: '2026-1' },
      { id: 4, student_id: 5, course_id: 3, semester: '2026-2' }
    ]
  };

  function loadEr() {
    try {
      const saved = JSON.parse(localStorage.getItem(ER_KEY));
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    return [
      { id: 'sinh_vien', name: 'SINH_VIEN', x: 55, y: 65, fields: [['id', 'INT', 'PK'], ['ho_ten', 'VARCHAR(100)', ''], ['email', 'VARCHAR(100)', ''], ['lop', 'VARCHAR(20)', '']] },
      { id: 'mon_hoc', name: 'MON_HOC', x: 560, y: 55, fields: [['id', 'INT', 'PK'], ['ten_mon', 'VARCHAR(100)', ''], ['so_tin_chi', 'INT', '']] },
      { id: 'dang_ky', name: 'DANG_KY', x: 315, y: 300, fields: [['id', 'INT', 'PK'], ['sinh_vien_id', 'INT', 'FK'], ['mon_hoc_id', 'INT', 'FK'], ['hoc_ky', 'VARCHAR(10)', '']] }
    ];
  }

  let erEntities = loadEr();

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function currentRoute() {
    return location.hash.slice(1) || 'home';
  }

  function navigate(path) {
    if (location.hash.slice(1) === path) render();
    else location.hash = path;
    document.body.classList.remove('sidebar-open', 'mobile-menu-open');
  }

  function initials(name) {
    return String(name || '').split(' ').filter(Boolean).slice(-2).map(word => word[0]).join('').toUpperCase();
  }

  function avatar(name, color = '') {
    return `<span class="avatar ${color}">${esc(initials(name))}</span>`;
  }

  function toast(message, type = 'success') {
    const node = document.createElement('div');
    node.className = `toast ${type}`;
    node.innerHTML = `<span class="toast-icon">${icon(type === 'error' ? 'alert' : 'checkCircle')}</span><span>${esc(message)}</span>`;
    document.getElementById('toast-region').appendChild(node);
    setTimeout(() => {
      node.classList.add('removing');
      setTimeout(() => node.remove(), 220);
    }, 3000);
  }

  function openModal(content, wide = false) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `<div class="modal-backdrop" data-action="backdrop"><div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${content}</div></div>`;
    document.body.style.overflow = 'hidden';
    setTimeout(() => root.querySelector('input:not([type="hidden"]), textarea, select')?.focus(), 60);
  }

  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
    document.body.style.overflow = '';
  }

  function modalShell(title, body, footer = '', wide = false) {
    return `<div class="modal-head"><h3>${esc(title)}</h3><button class="modal-close" data-action="close-modal" aria-label="Đóng">${icon('close')}</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-footer">${footer}</div>` : ''}`;
  }

  function confirmDialog(title, message, action, data = '') {
    openModal(modalShell(title, `<p class="muted" style="margin:0;line-height:1.8">${esc(message)}</p>`, `<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-danger" data-action="${esc(action)}" ${data}>Xác nhận</button>`));
  }

  function badge(status) {
    const map = {
      published: ['Đã xuất bản', 'green'], draft: ['Bản nháp', 'gray'], active: ['Hoạt động', 'green'], locked: ['Đã khóa', 'red'],
      submitted: ['Đã nộp', 'blue'], pending: ['Chờ chấm', 'amber'], todo: ['Chưa nộp', 'gray'], graded: ['Đã chấm', 'green'],
      completed: ['Hoàn thành', 'green'], current: ['Đang học', 'blue'], lockedLesson: ['Chưa mở', 'gray'], approved: ['Đã duyệt', 'green'], rejected: ['Từ chối', 'red']
    };
    const item = map[status] || [status, 'gray'];
    return `<span class="status status-${item[1]}">${esc(item[0])}</span>`;
  }

  function formatDate(value) {
    if (!value) return '—';
    const date = new Date(`${value}T00:00:00`);
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function deadlineDate(value) {
    const date = new Date(`${value}T00:00:00`);
    return { day: date.getDate(), month: date.toLocaleDateString('vi-VN', { month: 'short' }).replace('.', '') };
  }

  function logo() {
    return `<a href="#home" class="logo" aria-label="DataLesson"><span class="logo-mark">${icon('database')}</span><span>DataLesson<span class="logo-dot">.</span></span></a>`;
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === 'dark' ? 'dark' : 'light';
    document.documentElement.style.colorScheme = state.theme === 'dark' ? 'dark' : 'light';
  }

  function themeToggle(publicMode = false) {
    const dark = state.theme === 'dark';
    const label = dark ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối';
    if (publicMode) return `<button class="public-theme-toggle" data-action="toggle-theme" aria-label="${label}">${icon(dark ? 'sun' : 'moon', 'icon-sm')}<span>${dark ? 'Chế độ sáng' : 'Chế độ tối'}</span></button>`;
    return `<button class="btn-icon" data-action="toggle-theme" aria-label="${label}" title="${label}">${icon(dark ? 'sun' : 'moon')}</button>`;
  }

  function courseCard(course) {
    const courseIcon = course.category === 'SQL' ? 'terminal' : course.category === 'Chuẩn hóa' ? 'layers' : 'database';
    return `<article class="course-card">
      <div class="course-cover ${esc(course.color || 'mint')}"><div class="course-cover-icon">${icon(courseIcon)}</div><span class="course-cover-code">${course.category === 'SQL' ? 'SELECT' : course.category === 'Chuẩn hóa' ? '1NF' : 'ER'}</span></div>
      <div class="course-body"><div class="tag-row"><span class="tag tag-green">${esc(course.category)}</span><span class="tag">${esc(course.level)}</span></div>
      <h3>${esc(course.title)}</h3><p>${esc(course.description)}</p>
      <div class="course-meta"><span>${icon('book', 'icon-sm')}${course.lessons} bài học</span><span>${icon('clock', 'icon-sm')}${esc(course.duration)}</span></div></div>
    </article>`;
  }

  function clickableCourseCard(course) {
    return `<article class="course-card" data-action="course-detail" data-id="${course.id}" tabindex="0" role="button" aria-label="Mở khóa học ${esc(course.title)}">${courseCard(course).replace(/^<article[^>]*>|<\/article>$/g, '')}</article>`;
  }

  function filteredCourses() {
    const query = filters.course.trim().toLowerCase();
    return state.courses.filter(course => (filters.category === 'Tất cả' || course.category === filters.category) && (!query || `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query)));
  }

  function publicHeader() {
    const route = currentRoute();
    return `<header class="public-header"><div class="public-header-inner">
      <button class="icon-btn mobile-menu-btn" data-action="mobile-menu" aria-label="Mở menu">${icon('menu')}</button>${logo()}
      <nav class="public-nav"><a href="#home" class="${route === 'home' ? 'active' : ''}">Trang chủ</a><a href="#courses" class="${route === 'courses' ? 'active' : ''}">Khóa học</a><a href="#tools" class="${route === 'tools' ? 'active' : ''}">Công cụ thực hành</a><button data-action="about">Về DataLesson</button></nav>
      <div class="public-auth">${themeToggle(true)}<button class="btn btn-secondary" data-action="login">Đăng nhập</button><button class="btn btn-primary" data-action="login">Dùng thử miễn phí ${icon('arrow', 'icon-sm')}</button></div>
    </div></header>`;
  }

  function renderPublic() {
    const route = currentRoute();
    let content = '';
    if (route === 'courses') content = catalogPage();
    else if (route.startsWith('course/')) content = courseDetailPage(Number(route.split('/')[1]));
    else if (route === 'tools') content = toolsPage();
    else content = homePage();
    document.getElementById('app').innerHTML = `${publicHeader()}<main class="public-main">${content}</main>${publicFooter()}`;
  }

  function homePage() {
    return `<section class="hero"><div class="container hero-grid">
      <div><span class="eyebrow">Học liệu CSDL tương tác</span><h1>Hiểu cơ sở dữ liệu.<br>Làm được <span class="accent">ngay từ đầu.</span></h1>
      <p class="hero-copy">Biến lý thuyết ER, chuẩn hóa và SQL thành trải nghiệm trực quan. Vẽ sơ đồ, chạy truy vấn và nhận phản hồi trong một môi trường thực hành an toàn.</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#courses">Khám phá khóa học ${icon('arrow', 'icon-sm')}</a><button class="btn btn-secondary" data-action="login">${icon('play', 'icon-sm')} Trải nghiệm ngay</button></div>
      <div class="hero-proof"><div class="avatar-stack">${avatar('Minh Anh')}${avatar('Quốc Bảo', 'blue')}${avatar('Thu Hà', 'amber')}${avatar('Đức Nam', 'violet')}</div><span>Hơn <strong>500 sinh viên</strong> đang thực hành cùng DataLesson</span></div></div>
      <div class="hero-visual"><div class="hero-card hero-editor"><div class="editor-top"><div class="window-dots"><i></i><i></i><i></i></div><span class="editor-label">SQL Playground</span>${icon('terminal', 'icon-sm')}</div>
      <div class="code-window"><span class="code-comment">-- Khám phá dữ liệu của bạn</span><br><span class="code-keyword">SELECT</span> name, class, gpa<br><span class="code-keyword">FROM</span> students<br><span class="code-keyword">WHERE</span> gpa <span class="code-keyword">&gt;=</span> <span class="code-number">3.2</span><br><span class="code-keyword">ORDER BY</span> gpa <span class="code-keyword">DESC</span>;</div>
      <div class="result-mini"><div class="result-mini-row"><span>NAME</span><span>CLASS</span><span>GPA</span></div><div class="result-mini-row"><span>Lê Thu Hà</span><span>CNTT02</span><span>3.8</span></div><div class="result-mini-row"><span>Nguyễn Minh Anh</span><span>CNTT01</span><span>3.6</span></div></div></div>
      <div class="hero-card hero-er"><div class="mini-er-title">ER Studio · Quan hệ thực thể</div><div class="mini-er-diagram"><span class="mini-entity one">SINH_VIEN</span><span class="mini-entity two">MON_HOC</span><span class="mini-entity three">DANG_KY</span><i class="mini-line"></i><i class="mini-line second"></i></div></div>
      <div class="hero-badge"><span class="hero-badge-icon">${icon('checkCircle')}</span><span><strong>100% thực hành</strong>Không cần cài đặt CSDL</span></div></div>
    </div></section>
    <div class="trust-strip"><div class="container trust-inner"><div class="trust-item">${icon('shield')}Môi trường an toàn</div><div class="trust-item">${icon('grid')}Dữ liệu mô phỏng sẵn có</div><div class="trust-item">${icon('users')}Phù hợp lớp học</div><div class="trust-item">${icon('refresh')}Tiến độ được lưu tự động</div></div></div>
    <section class="section"><div class="container"><div class="section-heading"><div><span class="section-kicker">Học bằng cách làm</span><h2>Ba công cụ, một hành trình rõ ràng</h2><p>Thiết kế mô hình, kiểm tra truy vấn và hoàn thiện từng dạng bài tập Cơ sở dữ liệu.</p></div><a class="btn-link" href="#tools">Xem tất cả công cụ ${icon('arrow', 'icon-sm')}</a></div>
      <div class="feature-grid"><article class="feature-card"><div class="feature-icon">${icon('database')}</div><h3>ER Studio trực quan</h3><p>Kéo thả thực thể, thêm thuộc tính và kiểm tra khóa trước khi chuyển thành lược đồ quan hệ.</p><button class="btn-link" data-action="open-er">Mở ER Studio ${icon('arrow', 'icon-sm')}</button></article>
      <article class="feature-card"><div class="feature-icon">${icon('terminal')}</div><h3>SQL Playground</h3><p>Viết câu truy vấn, xem kết quả theo bảng và nhận gợi ý lỗi cú pháp ngay trên trình duyệt.</p><button class="btn-link" data-action="open-sql">Chạy thử SQL ${icon('arrow', 'icon-sm')}</button></article>
      <article class="feature-card"><div class="feature-icon">${icon('layers')}</div><h3>Bài tập chuẩn hóa</h3><p>Từng bước nhận diện phụ thuộc hàm, loại bỏ dư thừa và kiểm tra dạng chuẩn 1NF–BCNF.</p><a class="btn-link" href="#courses">Khám phá bài học ${icon('arrow', 'icon-sm')}</a></article></div>
    </div></section>
    <section class="section section-soft"><div class="container"><div class="section-heading"><div><span class="section-kicker">Học liệu được tuyển chọn</span><h2>Bắt đầu từ nền tảng</h2><p>Nội dung gọn, có ví dụ và luôn gắn với một bài thực hành cụ thể.</p></div><a class="btn btn-secondary" href="#courses">Xem tất cả khóa học ${icon('arrow', 'icon-sm')}</a></div>
      <div class="course-grid">${state.courses.filter(course => course.status === 'published').slice(0, 3).map(clickableCourseCard).join('')}</div></div></section>
    <section class="section"><div class="container"><div class="section-heading"><div><span class="section-kicker">Hành trình học tập</span><h2>Từ phát biểu nghiệp vụ đến truy vấn</h2></div></div><div class="workflow"><div class="workflow-step"><div class="workflow-number"></div><h3>Tiếp nhận bài toán</h3><p>Đọc yêu cầu, xác định dữ liệu và các ràng buộc quan trọng.</p></div><div class="workflow-step"><div class="workflow-number"></div><h3>Thiết kế mô hình</h3><p>Vẽ ER, chọn khóa và chuyển đổi thành các bảng quan hệ.</p></div><div class="workflow-step"><div class="workflow-number"></div><h3>Thực hành SQL</h3><p>Khởi tạo dữ liệu mẫu, viết truy vấn và quan sát kết quả.</p></div><div class="workflow-step"><div class="workflow-number"></div><h3>Nhận phản hồi</h3><p>Nộp bài, xem điểm và cải thiện từ góp ý của giảng viên.</p></div></div></div></section>
    <section class="section" style="padding-top:0"><div class="container"><div class="cta-box"><div><h2>Sẵn sàng bắt đầu bài học đầu tiên?</h2><p>Tạo tài khoản demo và khám phá toàn bộ hành trình học Cơ sở dữ liệu.</p></div><button class="btn" data-action="login">Bắt đầu miễn phí ${icon('arrow', 'icon-sm')}</button></div></div></section>`;
  }

  function publicFooter() {
    return `<footer class="public-footer"><div class="container"><div class="footer-grid"><div class="footer-about">${logo()}<p>Nền tảng hỗ trợ giảng dạy và học tập Cơ sở dữ liệu bằng trải nghiệm tương tác, trực quan và an toàn.</p></div><div class="footer-col"><h4>Khám phá</h4><a href="#courses">Khóa học</a><a href="#tools">Công cụ thực hành</a><button data-action="about">Về DataLesson</button></div><div class="footer-col"><h4>Dành cho</h4><button data-action="login" data-role="student">Sinh viên</button><button data-action="login" data-role="teacher">Giảng viên</button><button data-action="login" data-role="admin">Quản trị viên</button></div><div class="footer-col"><h4>Hỗ trợ</h4><button data-action="help">Hướng dẫn sử dụng</button><button data-action="help">Câu hỏi thường gặp</button><button data-action="help">Liên hệ</button></div></div><div class="footer-bottom"><span>© 2026 DataLesson. Nguyên mẫu Frontend phục vụ môn Cơ sở dữ liệu.</span><span>Thiết kế cho việc học thật, không chỉ đọc lý thuyết.</span></div></div></footer>`;
  }

  function catalogPage() {
    return `<section class="section"><div class="container"><div class="section-heading"><div><span class="section-kicker">Thư viện học liệu</span><h1 style="font-size:38px;margin:8px 0 10px;letter-spacing:-1.3px">Khám phá khóa học</h1><p>Tìm nội dung phù hợp với mục tiêu thiết kế, chuẩn hóa hoặc truy vấn dữ liệu của bạn.</p></div><button class="btn btn-secondary" data-action="login">${icon('user')} Đăng nhập để lưu tiến độ</button></div>
      <div class="filter-bar"><div class="search-field">${icon('search')}<input id="course-search" data-filter="course" value="${esc(filters.course)}" placeholder="Tìm khóa học, chủ đề..."></div><div class="chips">${['Tất cả', 'Thiết kế CSDL', 'SQL', 'Chuẩn hóa', 'Đồ án'].map(category => `<button class="chip ${filters.category === category ? 'active' : ''}" data-action="course-category" data-value="${category}">${category}</button>`).join('')}</div></div>
      <div id="course-results" class="course-grid">${filteredCourses().map(clickableCourseCard).join('') || emptyCourses()}</div></div></section>`;
  }

  function emptyCourses() {
    return `<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">${icon('search')}</div><h3>Chưa tìm thấy khóa học</h3><p>Thử từ khóa khác hoặc chọn một chủ đề khác.</p></div>`;
  }

  function courseDetailPage(id) {
    const course = state.courses.find(item => item.id === id);
    if (!course) return `<section class="section"><div class="container">${emptyState('Không tìm thấy khóa học', 'Nội dung này có thể đã được gỡ bỏ.', 'book')}</div></section>`;
    const lessons = state.lessons.filter(lesson => lesson.courseId === id);
    const enrolled = state.enrolled.includes(id);
    return `<section class="section"><div class="container"><div class="breadcrumb"><a href="#courses">Khóa học</a><span>/</span><span class="current">${esc(course.category)}</span></div>
      <div class="course-detail-grid"><div><div class="detail-cover ${course.color}"><span class="tag tag-green">${esc(course.category)}</span><h2>${esc(course.title)}</h2><p>${esc(course.description)}</p></div>
      <div class="panel"><div class="panel-head"><div><h3>Nội dung khóa học</h3><p>${lessons.length || course.lessons} bài học · học theo tiến độ của bạn</p></div><button class="btn btn-sm btn-secondary" data-action="download-curriculum">${icon('download', 'icon-sm')} Tải đề cương</button></div><div class="panel-body">${lessons.map((lesson, index) => `<div class="lesson-row"><span class="lesson-status ${lesson.status === 'completed' ? 'done' : lesson.status === 'current' ? 'current' : ''}">${lesson.status === 'completed' ? icon('check', 'icon-sm') : lesson.status === 'current' ? icon('play', 'icon-sm') : icon('lock', 'icon-sm')}</span><div class="lesson-info"><strong>${index + 1}. ${esc(lesson.title)}</strong><span>${icon('clock', 'icon-sm')} ${esc(lesson.duration)} · ${lesson.status === 'completed' ? 'Đã hoàn thành' : lesson.status === 'current' ? 'Bài học tiếp theo' : 'Chưa mở'}</span></div><button class="btn btn-sm ${lesson.status === 'current' ? 'btn-primary' : 'btn-ghost'}" data-action="start-lesson" data-id="${lesson.id}" ${lesson.status === 'locked' ? 'disabled' : ''}>${lesson.status === 'completed' ? 'Xem lại' : lesson.status === 'current' ? 'Tiếp tục' : 'Đã khóa'}</button></div>`).join('') || `<div class="empty-state"><h3>Đang cập nhật bài học</h3><p>Giảng viên sẽ bổ sung nội dung trong thời gian tới.</p></div>`}</div></div></div>
      <aside class="stack gap-4"><div class="panel"><div class="panel-body"><div class="info-list"><div class="info-row"><span>Học viên</span><strong>${course.students} người</strong></div><div class="info-row"><span>Thời lượng</span><strong>${esc(course.duration)}</strong></div><div class="info-row"><span>Trình độ</span><strong>${esc(course.level)}</strong></div><div class="info-row"><span>Giảng viên</span><strong>TS. Nguyễn Văn Hùng</strong></div></div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="text-xs muted">Tiến độ của bạn</span><strong class="text-xs">${course.progress}%</strong></div><div class="progress-line"><span style="width:${course.progress}%"></span></div><button class="btn ${enrolled ? 'btn-secondary' : 'btn-primary'}" style="width:100%;margin-top:18px" data-action="${enrolled ? 'continue-course' : 'enroll'}" data-id="${course.id}">${enrolled ? 'Tiếp tục học' : 'Ghi danh khóa học'}</button></div></div>
      <div class="panel"><div class="panel-body"><h3 style="font-size:13px;margin:0 0 15px">Bạn sẽ học được gì?</h3><div class="stack gap-3 text-xs muted">${['Phân tích yêu cầu và xác định thực thể', 'Thiết kế ER với đúng bản số', 'Chuyển đổi sang lược đồ quan hệ', 'Thực hành với dữ liệu mẫu'].map(item => `<span class="row gap-2">${icon('checkCircle', 'icon-sm')} ${item}</span>`).join('')}</div></div></div></aside></div></div></section>`;
  }

  function toolsPage() {
    return `<section class="section"><div class="container"><div class="section-heading"><div><span class="section-kicker">Công cụ thực hành</span><h1 style="font-size:38px;margin:8px 0 10px;letter-spacing:-1.3px">Học liệu không chỉ để đọc</h1><p>Mở công cụ, thử thao tác và kiểm tra ngay kết quả trên dữ liệu mô phỏng.</p></div></div><div class="feature-grid"><article class="feature-card"><div class="feature-icon">${icon('database')}</div><h3>ER Studio</h3><p>Kéo thả thực thể, chỉnh thuộc tính, tạo quan hệ và kiểm tra lược đồ.</p><button class="btn btn-primary" data-action="open-er">Mở công cụ ${icon('arrow', 'icon-sm')}</button></article><article class="feature-card"><div class="feature-icon">${icon('terminal')}</div><h3>SQL Playground</h3><p>Chạy SELECT trên ba bảng dữ liệu mẫu với kiểm tra cú pháp cơ bản.</p><button class="btn btn-primary" data-action="open-sql">Mở công cụ ${icon('arrow', 'icon-sm')}</button></article><article class="feature-card"><div class="feature-icon">${icon('layers')}</div><h3>Bài tập chuẩn hóa</h3><p>Làm quen quy trình chuẩn hóa với hướng dẫn từng bước.</p><button class="btn btn-primary" data-action="open-normalization">Xem bài tập ${icon('arrow', 'icon-sm')}</button></article></div></div></section>`;
  }

  function emptyState(title, message, iconName = 'search') {
    return `<div class="empty-state"><div class="empty-icon">${icon(iconName)}</div><h3>${esc(title)}</h3><p>${esc(message)}</p></div>`;
  }

  const navs = {
    student: [
      { label: 'HỌC TẬP', items: [['dashboard', 'home', 'Tổng quan'], ['my-courses', 'book', 'Khóa học của tôi'], ['assignments', 'file', 'Bài tập', 3], ['progress', 'chart', 'Tiến độ']] },
      { label: 'CÔNG CỤ', items: [['er-studio', 'database', 'ER Studio'], ['sql-playground', 'terminal', 'SQL Playground'], ['courses', 'grid', 'Thư viện học liệu']] }
    ],
    teacher: [
      { label: 'GIẢNG DẠY', items: [['dashboard', 'home', 'Tổng quan'], ['teacher-courses', 'book', 'Quản lý học liệu'], ['teacher-lessons', 'layers', 'Bài giảng'], ['teacher-assignments', 'file', 'Bài tập'], ['grading', 'checkCircle', 'Chấm điểm', 18]] },
      { label: 'CÔNG CỤ', items: [['er-studio', 'database', 'ER Studio'], ['sql-playground', 'terminal', 'SQL Playground']] }
    ],
    admin: [
      { label: 'QUẢN TRỊ', items: [['dashboard', 'home', 'Tổng quan'], ['users', 'users', 'Người dùng'], ['content', 'folder', 'Nội dung'], ['settings', 'settings', 'Cài đặt hệ thống']] }
    ]
  };

  function sidebar(route) {
    const user = state.role === 'student' ? state.users[0] : state.role === 'teacher' ? state.users[4] : state.users[6];
    return `<aside class="sidebar"><button class="icon-btn mobile-sidebar-close" data-action="close-sidebar" aria-label="Đóng menu">${icon('close')}</button><a href="#dashboard" class="logo"><span class="logo-mark">${icon('database')}</span><span>DataLesson<span class="logo-dot">.</span></span></a>
      <nav>${navs[state.role].map(group => `<div class="sidebar-label">${group.label}</div><div class="sidebar-nav">${group.items.map(item => `<a href="#${item[0]}" class="nav-item ${route === item[0] || (route.startsWith('course/') && item[0] === 'my-courses') ? 'active' : ''}">${icon(item[1])}<span>${item[2]}</span>${item[3] ? `<span class="nav-count">${item[3]}</span>` : ''}</a>`).join('')}</div>`).join('')}</nav>
      <div class="sidebar-spacer"></div><div class="sidebar-promo"><div class="promo-icon">${icon('sparkle')}</div><strong>AI trợ lý học tập</strong><p>Khám phá các ý tưởng hỗ trợ sinh SQL, chuẩn hóa schema và rà soát ER.</p><button class="btn btn-sm btn-secondary" style="width:100%" data-action="ai-ideas">Xem ý tưởng AI ${icon('arrow', 'icon-sm')}</button></div>
      <div class="sidebar-user">${avatar(user.name, state.role === 'admin' ? 'dark' : '')}<div class="sidebar-user-info"><strong>${esc(user.name)}</strong><span>${roleLabels[state.role]}</span></div><button class="icon-btn small" data-action="logout" aria-label="Đăng xuất">${icon('logout', 'icon-sm')}</button></div></aside>`;
  }

  function topbar() {
    const user = state.role === 'student' ? state.users[0] : state.role === 'teacher' ? state.users[4] : state.users[6];
    return `<header class="topbar"><button class="icon-btn mobile-menu-btn" data-action="toggle-sidebar" aria-label="Mở menu">${icon('menu')}</button>
      <form class="topbar-search" data-form="global-search">${icon('search')}<input name="query" placeholder="Tìm khóa học, bài tập..."><kbd>⌘ K</kbd></form>
      <div class="topbar-actions">${themeToggle()}<button class="role-switch" data-action="switch-role">${roleLabels[state.role]} · Đổi vai trò</button>
      <div class="notification-wrap"><button class="btn-icon" data-action="notifications" aria-label="Thông báo">${icon('bell')}${!state.notificationsRead ? '<span class="notification-dot"></span>' : ''}</button><div id="notification-dropdown" class="dropdown hidden">${notificationsDropdown()}</div></div>
      <div class="profile-wrap"><button class="profile-trigger" data-action="profile">${avatar(user.name, state.role === 'admin' ? 'dark' : '')}<div><strong>${esc(user.name)}</strong><span>${user.email}</span></div>${icon('chevron', 'icon-sm')}</button></div></div></header>`;
  }

  function notificationsDropdown() {
    return `<div class="dropdown-head"><span>Thông báo</span><button class="btn-link text-xs" data-action="read-notifications">Đánh dấu đã đọc</button></div>
      <div class="dropdown-item"><span class="activity-icon">${icon('calendar', 'icon-sm')}</span><div><strong>Bài kiểm tra sắp đến hạn</strong><p>Hoàn thành trước 30/11/2026.</p><time>15 phút trước</time></div></div>
      <div class="dropdown-item"><span class="activity-icon" style="background:var(--blue-soft);color:var(--blue)">${icon('checkCircle', 'icon-sm')}</span><div><strong>Bài tập ER đã được nộp</strong><p>Giảng viên sẽ phản hồi trong 24 giờ.</p><time>2 giờ trước</time></div></div>
      <div class="dropdown-item"><span class="activity-icon" style="background:var(--amber-soft);color:var(--amber)">${icon('sparkle', 'icon-sm')}</span><div><strong>Gợi ý học tập mới</strong><p>Bạn nên ôn phụ thuộc hàm trước bài 3.</p><time>Hôm qua</time></div></div>`;
  }

  function renderApp() {
    const route = currentRoute();
    document.getElementById('app').innerHTML = `<div class="app-shell">${sidebar(route)}<div class="mobile-overlay" data-action="close-sidebar"></div><div class="app-main">${topbar()}<main class="page" id="main-content">${appRoute(route)}</main></div></div>`;
    if (route === 'er-studio') requestAnimationFrame(updateErLines);
  }

  function appRoute(route) {
    if (route === 'dashboard') return state.role === 'student' ? studentDashboard() : state.role === 'teacher' ? teacherDashboard() : adminDashboard();
    if (route === 'my-courses') return myCoursesPage();
    if (route === 'assignments' || route === 'exercises') return assignmentsPage();
    if (route === 'progress') return progressPage();
    if (route === 'courses') return appCatalogPage();
    if (route.startsWith('course/')) return courseDetailPage(Number(route.split('/')[1]));
    if (route === 'er-studio') return erStudioPage();
    if (route === 'sql-playground') return sqlPlaygroundPage();
    if (route === 'teacher-courses') return teacherCoursesPage();
    if (route === 'teacher-lessons') return teacherLessonsPage();
    if (route === 'teacher-assignments') return teacherAssignmentsPage();
    if (route === 'grading') return gradingPage();
    if (route === 'users') return usersPage();
    if (route === 'content') return contentPage();
    if (route === 'settings') return settingsPage();
    return appRoute('dashboard');
  }

  function studentDashboard() {
    const assignments = state.assignments.filter(item => item.status !== 'graded');
    return `<div class="page-header"><div><span class="text-xs muted">Thứ Sáu, 28 tháng 11</span><h1>Chào Minh Anh, tiếp tục nhé!</h1><p>Bạn đang có tiến độ tốt. Hoàn thành bài tiếp theo để giữ nhịp học.</p></div><div class="page-header-actions"><button class="btn btn-secondary" data-action="open-sql">${icon('terminal')} SQL Playground</button><button class="btn btn-primary" data-action="continue-course" data-id="1">Tiếp tục học ${icon('arrow', 'icon-sm')}</button></div></div>
      <div class="welcome-banner"><div><span class="eyebrow">Bài học tiếp theo</span><h2>Thực hành vẽ ER trên trình biên tập</h2><p>Khóa Mô hình ER · Bài 3 · 32 phút</p></div><button class="btn" data-action="open-er">${icon('play', 'icon-sm')} Bắt đầu bài học</button></div>
      <div class="stats-grid">${statCard('book', 'Khóa học đang học', '2', '+1 khóa học tháng này')}${statCard('checkCircle', 'Bài tập đã hoàn thành', '7 / 10', '3 bài đang chờ nộp')}${statCard('clock', 'Thời gian học tập', '12.5h', 'Tăng 18% so với tuần trước')}${statCard('award', 'Điểm trung bình', '8.4', 'Trên thang điểm 10')}</div>
      <div class="dashboard-grid"><div class="stack gap-4"><div class="panel"><div class="panel-head"><div><h3>Tiếp tục học tập</h3><p>Những khóa học bạn đang theo dõi</p></div><a class="btn-link text-xs" href="#my-courses">Xem tất cả ${icon('arrow', 'icon-sm')}</a></div><div class="panel-body">${state.courses.filter(course => state.enrolled.includes(course.id)).slice(0, 2).map(compactCourse).join('')}</div></div>
      <div class="panel"><div class="panel-head"><div><h3>Hoạt động gần đây</h3><p>Tiến độ học tập của bạn</p></div></div><div class="activity-list">${activityItem('checkCircle', 'Đã hoàn thành bài “Các loại quan hệ và bản số”', 'Khóa Mô hình ER và chuyển đổi', 'Hôm nay, 09:42')}${activityItem('terminal', 'Đã chạy 4 truy vấn SQL', 'SQL Playground · Bảng students', 'Hôm qua, 20:15')}${activityItem('file', 'Đã nộp bài tập ER Quản lý thư viện', 'Chờ giảng viên chấm điểm', '23/11/2026')}</div></div></div>
      <div class="stack gap-4"><div class="panel"><div class="panel-head"><h3>Sắp đến hạn</h3><span class="tag tag-amber">${assignments.length} bài</span></div><div class="panel-body">${assignments.slice(0, 3).map(deadlineItem).join('')}</div><div class="panel-footer"><a class="btn-link text-xs" href="#assignments">Xem tất cả bài tập ${icon('arrow', 'icon-sm')}</a></div></div>
      <div class="panel"><div class="panel-head"><h3>Thời gian học tuần này</h3><span class="text-xs muted">5.2 giờ</span></div><div class="panel-body"><div class="chart-bars">${[42, 68, 35, 82, 56, 92, 20].map((value, index) => `<div class="chart-col ${index === 5 ? 'active' : ''}"><i style="height:${value}%"></i><span>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][index]}</span></div>`).join('')}</div></div></div></div></div>`;
  }

  function statCard(iconName, label, value, note, positive = true) {
    return `<div class="stat-card"><div class="stat-icon">${icon(iconName)}</div><div class="stat-info"><span>${label}</span><strong>${esc(value)}</strong><small class="${positive ? 'positive' : ''}">${esc(note)}</small></div></div>`;
  }

  function compactCourse(course) {
    return `<div class="compact-course"><div class="compact-course-top"><div class="compact-course-icon">${icon(course.category === 'SQL' ? 'terminal' : 'database')}</div><div class="grow"><h3>${esc(course.title)}</h3><span class="sub">${esc(course.category)} · ${course.lessons} bài học</span></div></div><div class="row gap-3 text-xs muted"><span class="grow">${course.progress}% hoàn thành</span><span>${Math.round(course.lessons * course.progress / 100)}/${course.lessons} bài</span></div><div class="progress-line" style="margin-top:9px"><span style="width:${course.progress}%"></span></div><div class="compact-course-actions"><button class="btn btn-sm btn-primary grow" data-action="continue-course" data-id="${course.id}">${icon('play', 'icon-sm')} Tiếp tục</button><button class="btn btn-sm btn-secondary" data-action="course-detail" data-id="${course.id}">Chi tiết</button></div></div>`;
  }

  function activityItem(iconName, title, description, time) {
    return `<div class="activity-item"><div class="activity-icon">${icon(iconName, 'icon-sm')}</div><div><h4>${esc(title)}</h4><p>${esc(description)}</p><time>${esc(time)}</time></div></div>`;
  }

  function deadlineItem(assignment) {
    const date = deadlineDate(assignment.due);
    return `<div class="deadline-item"><div class="date-box"><strong>${date.day}</strong><span>${date.month}</span></div><div class="deadline-info"><strong>${esc(assignment.title)}</strong><span>${esc(assignment.type)} · ${formatDate(assignment.due)}</span></div><button class="icon-btn small" data-action="submit-assignment" data-id="${assignment.id}" aria-label="Mở bài tập">${icon('arrow', 'icon-sm')}</button></div>`;
  }

  function myCoursesPage() {
    const courses = state.courses.filter(course => state.enrolled.includes(course.id));
    return pageHeader('Khóa học của tôi', 'Theo dõi nội dung, tiến độ và bài học tiếp theo của bạn.', '<button class="btn btn-primary" data-action="browse-courses">' + icon('plus') + ' Khám phá khóa học</button>') + `<div class="list-grid">${courses.map(compactCourse).join('')}</div>`;
  }

  function assignmentsPage() {
    const tabs = [['all', 'Tất cả'], ['todo', 'Chưa nộp'], ['submitted', 'Đã nộp'], ['graded', 'Đã chấm']];
    const items = state.assignments.filter(item => filters.assignment === 'all' || item.status === filters.assignment || (filters.assignment === 'todo' && item.status === 'pending'));
    return pageHeader('Bài tập & kiểm tra', 'Hoàn thành bài thực hành, nộp bài và theo dõi kết quả chấm.', '<button class="btn btn-secondary" data-action="download-assignments">' + icon('download') + ' Tải danh sách</button>') + `<div class="tabs">${tabs.map(tab => `<button class="tab ${filters.assignment === tab[0] ? 'active' : ''}" data-action="assignment-tab" data-value="${tab[0]}">${tab[1]}<span class="tab-count">${tab[0] === 'all' ? state.assignments.length : state.assignments.filter(item => item.status === tab[0] || (tab[0] === 'todo' && item.status === 'pending')).length}</span></button>`).join('')}</div><div class="assignment-list">${items.map(assignmentItem).join('') || emptyState('Không có bài tập', 'Chọn một trạng thái khác để xem bài tập.', 'file')}</div>`;
  }

  function assignmentItem(assignment) {
    const course = state.courses.find(item => item.id === assignment.courseId);
    return `<article class="assignment-item"><div class="assignment-icon">${icon(assignment.type === 'SQL' ? 'terminal' : assignment.type === 'Chuẩn hóa' ? 'layers' : 'database')}</div><div class="assignment-content"><h3>${esc(assignment.title)}</h3><p><span>${icon('book', 'icon-sm')} ${esc(course?.title || 'Khóa học')}</span><span>${icon('calendar', 'icon-sm')} Hạn nộp: ${formatDate(assignment.due)}</span>${assignment.score !== null ? `<span>${icon('award', 'icon-sm')} ${assignment.score} điểm</span>` : ''}</p></div><div class="assignment-actions">${badge(assignment.status)}<button class="btn btn-sm ${assignment.status === 'todo' || assignment.status === 'pending' ? 'btn-primary' : 'btn-secondary'}" data-action="submit-assignment" data-id="${assignment.id}">${assignment.status === 'todo' || assignment.status === 'pending' ? 'Làm bài' : assignment.status === 'graded' ? 'Xem kết quả' : 'Xem bài đã nộp'}</button></div></article>`;
  }

  function progressPage() {
    return pageHeader('Tiến độ học tập', 'Theo dõi mức độ hoàn thành khóa học và năng lực theo từng chủ đề.', '<button class="btn btn-secondary" data-action="export-progress">' + icon('download') + ' Xuất báo cáo</button>') + `<div class="stats-grid">${statCard('award', 'Tổng thời gian học', '12.5 giờ', 'Trung bình 2.1 giờ/tuần')}${statCard('checkCircle', 'Bài học hoàn thành', '14', 'Trên tổng số 26 bài')}${statCard('file', 'Bài tập đã nộp', '7', 'Tỷ lệ nộp đúng hạn 86%')}${statCard('star', 'Chuỗi học tập', '6 ngày', 'Tiếp tục duy trì nhé!')}</div>
      <div class="progress-grid"><div class="stack gap-4"><div class="panel"><div class="panel-head"><h3>Tiến độ theo khóa học</h3><a class="btn-link text-xs" href="#my-courses">Quản lý khóa học ${icon('arrow', 'icon-sm')}</a></div><div class="panel-body">${state.courses.filter(course => state.enrolled.includes(course.id)).map(course => `<div class="progress-course"><div class="progress-course-head"><strong>${esc(course.title)}</strong><span>${course.progress}%</span></div><div class="progress-line"><span style="width:${course.progress}%"></span></div></div>`).join('')}</div></div>
      <div class="panel"><div class="panel-head"><h3>Hoạt động 7 ngày gần đây</h3><span class="text-xs muted">Tổng 5.2 giờ</span></div><div class="panel-body"><div class="chart-bars" style="height:220px">${[55, 80, 45, 95, 65, 100, 28].map((value, index) => `<div class="chart-col ${index === 5 ? 'active' : ''}"><i style="height:${value}%"></i><span>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][index]}</span></div>`).join('')}</div></div></div></div>
      <div class="stack gap-4"><div class="panel"><div class="panel-head"><h3>Mức độ thành thạo</h3></div><div class="panel-body">${skillRow('Mô hình ER', 78)}${skillRow('SQL cơ bản', 64)}${skillRow('Chuẩn hóa', 42)}${skillRow('Phụ thuộc hàm', 55)}</div></div><div class="panel"><div class="panel-head"><h3>Tỷ lệ hoàn thành</h3></div><div class="panel-body"><div class="donut-wrap"><div class="donut" style="position:relative"><div class="donut-label"><strong>76%</strong><span>Học liệu đã xem</span></div></div><div class="stack gap-3 text-xs muted"><span class="row gap-2">${icon('checkCircle', 'icon-sm')} 14 bài hoàn thành</span><span class="row gap-2">${icon('clock', 'icon-sm')} 5 bài đang học</span><span class="row gap-2">${icon('lock', 'icon-sm')} 7 bài chưa mở</span></div></div></div></div></div></div>`;
  }

  function skillRow(label, value) {
    return `<div class="skill-row"><span>${label}</span><div class="progress-line"><span style="width:${value}%"></span></div><span>${value}%</span></div>`;
  }

  function appCatalogPage() {
    return pageHeader('Thư viện học liệu', 'Khám phá khóa học và công cụ thực hành phù hợp với mục tiêu của bạn.', state.role === 'teacher' ? '<button class="btn btn-primary" data-action="add-course">' + icon('plus') + ' Tạo khóa học</button>' : '<button class="btn btn-secondary" data-action="my-courses">' + icon('book') + ' Khóa học của tôi</button>') + `<div class="filter-bar"><div class="search-field">${icon('search')}<input id="course-search" data-filter="course" value="${esc(filters.course)}" placeholder="Tìm khóa học, chủ đề..."></div><div class="chips">${['Tất cả', 'Thiết kế CSDL', 'SQL', 'Chuẩn hóa', 'Đồ án'].map(category => `<button class="chip ${filters.category === category ? 'active' : ''}" data-action="course-category" data-value="${category}">${category}</button>`).join('')}</div></div><div id="course-results" class="course-grid">${filteredCourses().filter(course => state.role === 'teacher' || course.status === 'published').map(clickableCourseCard).join('') || emptyCourses()}</div>`;
  }

  function pageHeader(title, description, actions = '') {
    return `<div class="page-header"><div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${actions ? `<div class="page-header-actions">${actions}</div>` : ''}</div>`;
  }

  function teacherDashboard() {
    return pageHeader('Tổng quan giảng dạy', 'Theo dõi học liệu, bài nộp và hoạt động của lớp học.', '<button class="btn btn-primary" data-action="add-course">' + icon('plus') + ' Tạo khóa học</button>') + `<div class="stats-grid">${statCard('book', 'Khóa học đang dạy', '3', '2 khóa đã xuất bản')}${statCard('users', 'Tổng sinh viên', '284', '+18 sinh viên tuần này')}${statCard('file', 'Bài tập chờ chấm', '18', 'Cần phản hồi trong 24 giờ', false)}${statCard('award', 'Điểm trung bình', '8.1', 'Tăng 0.4 so với học kỳ trước')}</div>
      <div class="dashboard-grid"><div class="stack gap-4"><div class="panel"><div class="panel-head"><div><h3>Học liệu của bạn</h3><p>Quản lý nội dung các khóa học đang giảng dạy</p></div><a class="btn-link text-xs" href="#teacher-courses">Quản lý ${icon('arrow', 'icon-sm')}</a></div><div class="panel-body">${state.courses.filter(course => course.status !== 'draft').slice(0, 2).map(compactCourse).join('')}</div></div>
      <div class="panel"><div class="panel-head"><h3>Bài nộp cần chấm</h3><a class="btn-link text-xs" href="#grading">Xem tất cả ${icon('arrow', 'icon-sm')}</a></div><div class="assignment-list" style="padding:16px 20px">${state.assignments.filter(item => item.status === 'submitted' || item.status === 'pending').slice(0, 3).map(item => `<div class="assignment-item" style="padding:14px 0;border:0;border-bottom:1px solid var(--line);border-radius:0"><div class="assignment-icon">${icon('file')}</div><div class="assignment-content"><h3>${esc(item.title)}</h3><p><span>${icon('users', 'icon-sm')} ${item.submissions} bài đã nộp</span><span>Hạn: ${formatDate(item.due)}</span></p></div><button class="btn btn-sm btn-primary" data-action="grade-assignment" data-id="${item.id}">Chấm bài</button></div>`).join('')}</div></div></div>
      <div class="stack gap-4"><div class="panel"><div class="panel-head"><h3>Lịch giảng dạy hôm nay</h3>${icon('calendar', 'icon-sm')}</div><div class="panel-body">${scheduleItem('08:00', 'Thiết kế CSDL', 'Nhóm CNTT01 · Phòng A203')}${scheduleItem('10:30', 'Thực hành SQL', 'Nhóm CNTT02 · Phòng Lab 2')}${scheduleItem('14:00', 'Hội thảo khoa', 'Trực tuyến · Google Meet')}</div></div><div class="panel"><div class="panel-head"><h3>Truy cập lớp học</h3><span class="text-xs muted">Tuần này</span></div><div class="panel-body"><div class="chart-bars">${[62, 84, 58, 93, 75, 45, 24].map((value, index) => `<div class="chart-col ${index === 3 ? 'active' : ''}"><i style="height:${value}%"></i><span>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][index]}</span></div>`).join('')}</div></div></div></div></div>`;
  }

  function scheduleItem(time, title, detail) {
    return `<div class="deadline-item"><div class="date-box"><strong style="font-size:11px">${time}</strong></div><div class="deadline-info"><strong>${title}</strong><span>${detail}</span></div><button class="icon-btn small" data-action="schedule-detail" aria-label="Xem lịch">${icon('more')}</button></div>`;
  }

  function teacherCoursesPage() {
    return pageHeader('Quản lý học liệu', 'Tạo, chỉnh sửa và xuất bản các khóa học Cơ sở dữ liệu.', '<button class="btn btn-primary" data-action="add-course">' + icon('plus') + ' Tạo khóa học</button>') + `<div class="stats-grid">${statCard('book', 'Tổng khóa học', String(state.courses.length), 'Tất cả học liệu')}${statCard('checkCircle', 'Đã xuất bản', String(state.courses.filter(item => item.status === 'published').length), 'Đang hiển thị với sinh viên')}${statCard('file', 'Bản nháp', String(state.courses.filter(item => item.status === 'draft').length), 'Cần hoàn thiện nội dung')}${statCard('users', 'Lượt ghi danh', '539', 'Tổng lượt đăng ký')}</div><div class="list-grid">${state.courses.map(course => `<article class="compact-course"><div class="tag-row"><span class="tag tag-green">${esc(course.category)}</span>${badge(course.status)}</div><h3>${esc(course.title)}</h3><span class="sub">${course.lessons} bài học · ${course.students} sinh viên</span><div class="course-meta"><span>${icon('clock', 'icon-sm')}${esc(course.duration)}</span><span>${icon('chart', 'icon-sm')}${course.progress}%</span></div><div class="compact-course-actions"><button class="btn btn-sm btn-primary grow" data-action="edit-course" data-id="${course.id}">${icon('edit', 'icon-sm')} Chỉnh sửa</button><button class="btn btn-sm btn-secondary" data-action="course-detail" data-id="${course.id}">Xem</button><button class="btn btn-sm btn-danger" data-action="delete-course" data-id="${course.id}">${icon('trash', 'icon-sm')}</button></div></article>`).join('')}</div>`;
  }

  function teacherLessonsPage() {
    return pageHeader('Quản lý bài giảng', 'Sắp xếp nội dung bài học trong từng khóa học.', '<button class="btn btn-primary" data-action="add-lesson">' + icon('plus') + ' Thêm bài giảng</button>') + `<div class="panel"><div class="panel-head"><div><h3>Danh sách bài giảng</h3><p>Kéo để sắp xếp hoặc chỉnh sửa trạng thái bài học</p></div><select class="filter-select" id="lesson-course-filter"><option value="all">Tất cả khóa học</option>${state.courses.map(course => `<option value="${course.id}">${esc(course.title)}</option>`).join('')}</select></div><div class="data-table-wrap"><table class="data-table"><thead><tr><th>STT</th><th>Bài giảng</th><th>Khóa học</th><th>Thời lượng</th><th>Trạng thái</th><th></th></tr></thead><tbody id="lesson-table-body">${lessonTableRows(state.lessons)}</tbody></table></div></div>`;
  }

  function lessonTableRows(lessons) {
    return lessons.map((lesson, index) => `<tr><td>${String(index + 1).padStart(2, '0')}</td><td><strong>${esc(lesson.title)}</strong></td><td class="muted">${esc(state.courses.find(course => course.id === lesson.courseId)?.title || '—')}</td><td>${esc(lesson.duration)}</td><td>${badge(lesson.status === 'locked' ? 'lockedLesson' : lesson.status)}</td><td><div class="table-actions"><button class="icon-btn small" data-action="edit-lesson" data-id="${lesson.id}">${icon('edit', 'icon-sm')}</button><button class="icon-btn small" data-action="delete-lesson" data-id="${lesson.id}">${icon('trash', 'icon-sm')}</button></div></td></tr>`).join('') || `<tr><td colspan="6">${emptyState('Chưa có bài giảng', 'Chọn khóa học khác hoặc thêm bài giảng mới.', 'layers')}</td></tr>`;
  }

  function teacherAssignmentsPage() {
    return pageHeader('Quản lý bài tập', 'Xây dựng đề bài, theo dõi lượt nộp và phân công chấm điểm.', '<button class="btn btn-primary" data-action="add-assignment">' + icon('plus') + ' Tạo bài tập</button>') + `<div class="filter-bar"><div class="search-field">${icon('search')}<input id="assignment-search" placeholder="Tìm bài tập..."></div><select class="filter-select" id="assignment-course-filter"><option value="all">Tất cả khóa học</option>${state.courses.map(course => `<option value="${course.id}">${esc(course.title)}</option>`).join('')}</select></div><div class="panel"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Bài tập</th><th>Loại</th><th>Hạn nộp</th><th>Lượt nộp</th><th>Trạng thái</th><th></th></tr></thead><tbody id="teacher-assignment-body">${teacherAssignmentRows(state.assignments)}</tbody></table></div></div>`;
  }

  function teacherAssignmentRows(assignments) {
    return assignments.map(item => `<tr><td><strong>${esc(item.title)}</strong><span class="text-xs muted" style="display:block;margin-top:3px">${esc(state.courses.find(course => course.id === item.courseId)?.title || '')}</span></td><td><span class="tag">${esc(item.type)}</span></td><td>${formatDate(item.due)}</td><td>${item.submissions} bài</td><td>${badge(item.status === 'todo' ? 'draft' : item.status)}</td><td><div class="table-actions"><button class="icon-btn small" data-action="grade-assignment" data-id="${item.id}">${icon('checkCircle', 'icon-sm')}</button><button class="icon-btn small" data-action="edit-assignment" data-id="${item.id}">${icon('edit', 'icon-sm')}</button><button class="icon-btn small" data-action="delete-assignment" data-id="${item.id}">${icon('trash', 'icon-sm')}</button></div></td></tr>`).join('') || `<tr><td colspan="6">${emptyState('Chưa có bài tập', 'Tạo bài tập đầu tiên cho khóa học.', 'file')}</td></tr>`;
  }

  function gradingPage() {
    const items = state.assignments.filter(item => item.status === 'submitted' || item.status === 'pending' || item.status === 'graded');
    return pageHeader('Chấm điểm & phản hồi', 'Xem bài làm, cho điểm và gửi nhận xét nhất quán cho sinh viên.', '<button class="btn btn-secondary" data-action="export-grades">' + icon('download') + ' Xuất bảng điểm</button>') + `<div class="tabs">${[['all', 'Tất cả bài nộp'], ['pending', 'Chờ chấm'], ['graded', 'Đã chấm']].map(tab => `<button class="tab ${filters.assignment === tab[0] || (filters.assignment === 'all' && tab[0] === 'all') ? 'active' : ''}" data-action="grading-tab" data-value="${tab[0]}">${tab[1]}<span class="tab-count">${tab[0] === 'all' ? items.length : items.filter(item => item.status === tab[0] || (tab[0] === 'pending' && item.status === 'submitted')).length}</span></button>`).join('')}</div><div class="assignment-list">${items.filter(item => filters.assignment === 'all' || item.status === filters.assignment || (filters.assignment === 'pending' && item.status === 'submitted')).map(item => `<article class="assignment-item"><div class="assignment-icon">${icon('user')}</div><div class="assignment-content"><h3>${esc(item.title)}</h3><p><span>Nguyễn Minh Anh · CNTT01</span><span>Nộp lúc ${formatDate(item.due)}</span></p></div><div class="assignment-actions">${item.score !== null ? `<span class="tag tag-green">${item.score} / 10</span>` : badge('pending')}<button class="btn btn-sm ${item.status === 'graded' ? 'btn-secondary' : 'btn-primary'}" data-action="grade-assignment" data-id="${item.id}">${item.status === 'graded' ? 'Xem lại' : 'Chấm bài'}</button></div></article>`).join('') || emptyState('Không có bài nộp', 'Chọn trạng thái khác để xem bài làm.', 'checkCircle')}</div>`;
  }

  function adminDashboard() {
    return pageHeader('Tổng quan hệ thống', 'Theo dõi người dùng, nội dung và tình trạng vận hành của DataLesson.', '<button class="btn btn-primary" data-action="add-user">' + icon('plus') + ' Thêm người dùng</button>') + `<div class="stats-grid">${statCard('users', 'Tổng người dùng', String(state.users.length), '+12 người trong tháng')}${statCard('book', 'Khóa học hoạt động', String(state.courses.filter(item => item.status === 'published').length), '1 nội dung chờ duyệt')}${statCard('chart', 'Phiên hoạt động hôm nay', '328', 'Tăng 8% so với hôm qua')}${statCard('shield', 'Tình trạng hệ thống', 'Ổn định', 'Thời gian phản hồi 126 ms')}</div>
      <div class="dashboard-grid"><div class="panel"><div class="panel-head"><div><h3>Người dùng mới</h3><p>Những tài khoản được thêm gần đây</p></div><a class="btn-link text-xs" href="#users">Quản lý ${icon('arrow', 'icon-sm')}</a></div><div class="data-table-wrap"><table class="data-table" style="min-width:620px"><thead><tr><th>Người dùng</th><th>Vai trò</th><th>Ngày tham gia</th><th>Trạng thái</th></tr></thead><tbody>${state.users.slice(-4).reverse().map(user => `<tr><td><div class="table-user">${avatar(user.name, user.role === 'admin' ? 'dark' : '')}<div><strong>${esc(user.name)}</strong><span>${esc(user.email)}</span></div></div></td><td>${roleLabels[user.role]}</td><td>${formatDate(user.joined)}</td><td>${badge(user.status)}</td></tr>`).join('')}</tbody></table></div></div>
      <div class="stack gap-4"><div class="panel"><div class="panel-head"><h3>Tình trạng dịch vụ</h3><span class="status status-green">Hoạt động</span></div><div class="panel-body"><div class="info-list"><div class="info-row"><span>Mock API</span><strong style="color:var(--primary)">Kết nối tốt</strong></div><div class="info-row"><span>LocalStorage</span><strong>Khả dụng</strong></div><div class="info-row"><span>Thời gian phản hồi</span><strong>126 ms</strong></div><div class="info-row"><span>Phiên bản</span><strong>Prototype 1.0</strong></div></div></div></div><div class="panel"><div class="panel-head"><h3>Phân bố vai trò</h3></div><div class="panel-body">${skillRow('Sinh viên', 80)}${skillRow('Giảng viên', 15)}${skillRow('Quản trị viên', 5)}</div></div></div></div>`;
  }

  function usersPage() {
    const items = state.users.filter(user => (filters.userRole === 'Tất cả' || user.role === filters.userRole) && (!filters.users || `${user.name} ${user.email}`.toLowerCase().includes(filters.users.toLowerCase())));
    return pageHeader('Quản lý người dùng', 'Thêm tài khoản, phân quyền và quản lý trạng thái hoạt động.', '<button class="btn btn-primary" data-action="add-user">' + icon('plus') + ' Thêm người dùng</button>') + `<div class="filter-bar"><div class="search-field">${icon('search')}<input id="user-search" data-filter="users" value="${esc(filters.users)}" placeholder="Tìm theo tên hoặc email..."></div><select class="filter-select" id="user-role-filter">${['Tất cả', 'student', 'teacher', 'admin'].map(role => `<option value="${role}" ${filters.userRole === role ? 'selected' : ''}>${role === 'Tất cả' ? 'Tất cả vai trò' : roleLabels[role]}</option>`).join('')}</select><button class="btn btn-secondary" data-action="export-users">${icon('download')} Xuất dữ liệu</button></div><div class="panel"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Người dùng</th><th>Vai trò</th><th>Ngày tham gia</th><th>Trạng thái</th><th></th></tr></thead><tbody id="user-table-body">${userTableRows(items)}</tbody></table></div></div>`;
  }

  function userTableRows(users) {
    return users.map(user => `<tr><td><div class="table-user">${avatar(user.name, user.role === 'admin' ? 'dark' : '')}<div><strong>${esc(user.name)}</strong><span>${esc(user.email)}</span></div></div></td><td><span class="tag">${roleLabels[user.role]}</span></td><td>${formatDate(user.joined)}</td><td><button class="status-button" data-action="toggle-user-status" data-id="${user.id}" title="Đổi trạng thái">${badge(user.status)}</button></td><td><div class="table-actions"><button class="icon-btn small" data-action="edit-user" data-id="${user.id}">${icon('edit', 'icon-sm')}</button><button class="icon-btn small" data-action="delete-user" data-id="${user.id}">${icon('trash', 'icon-sm')}</button></div></td></tr>`).join('') || `<tr><td colspan="5">${emptyState('Không tìm thấy người dùng', 'Thử thay đổi từ khóa hoặc bộ lọc vai trò.', 'users')}</td></tr>`;
  }

  function contentPage() {
    return pageHeader('Quản lý nội dung', 'Duyệt khóa học và kiểm soát nội dung học liệu được công bố.', '<button class="btn btn-secondary" data-action="export-content">' + icon('download') + ' Xuất danh mục</button>') + `<div class="tabs">${[['all', 'Tất cả nội dung'], ['published', 'Đã xuất bản'], ['draft', 'Bản nháp']].map(tab => `<button class="tab ${filters.assignment === tab[0] || (filters.assignment === 'all' && tab[0] === 'all') ? 'active' : ''}" data-action="content-tab" data-value="${tab[0]}">${tab[1]}</button>`).join('')}</div><div class="panel"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>Nội dung</th><th>Chủ đề</th><th>Tác giả</th><th>Cập nhật</th><th>Trạng thái</th><th></th></tr></thead><tbody>${state.courses.filter(course => filters.assignment === 'all' || course.status === filters.assignment).map(course => `<tr><td><div class="row gap-3"><div class="compact-course-icon">${icon(course.category === 'SQL' ? 'terminal' : 'database')}</div><div><strong>${esc(course.title)}</strong><span class="text-xs muted" style="display:block;margin-top:3px">${course.lessons} bài học · ${course.students} học viên</span></div></div></td><td><span class="tag">${esc(course.category)}</span></td><td>TS. Nguyễn Văn Hùng</td><td>28/11/2026</td><td>${badge(course.status)}</td><td><div class="table-actions"><button class="icon-btn small" data-action="preview-content" data-id="${course.id}">${icon('eye', 'icon-sm')}</button><button class="icon-btn small" data-action="toggle-content-status" data-id="${course.id}">${icon(course.status === 'published' ? 'lock' : 'check', 'icon-sm')}</button></div></td></tr>`).join('')}</tbody></table></div></div>`;
  }

  function settingsPage() {
    return pageHeader('Cài đặt hệ thống', 'Cấu hình thông báo, quyền riêng tư và hành vi mặc định của nền tảng.', '<button class="btn btn-primary" data-action="save-settings">' + icon('save') + ' Lưu thay đổi</button>') + `<div class="dashboard-grid equal"><div class="panel"><div class="panel-head"><div><h3>Thông báo</h3><p>Điều chỉnh cách hệ thống gửi cập nhật</p></div>${icon('bell')}</div><div class="settings-list">${settingRow('email', 'Thông báo qua email', 'Nhận thông báo về bài tập và phản hồi giảng viên.')}${settingRow('deadlines', 'Nhắc hạn nộp bài tập', 'Gửi nhắc nhở trước thời điểm đến hạn 24 giờ.')}${settingRow('publicProfile', 'Hiển thị hồ sơ công khai', 'Cho phép thành viên khác xem tên và vai trò của bạn.')}</div></div><div class="panel"><div class="panel-head"><div><h3>Học tập & dữ liệu</h3><p>Cấu hình trải nghiệm và lưu trữ cục bộ</p></div>${icon('settings')}</div><div class="settings-list">${settingRow('autoSave', 'Tự động lưu công việc', 'Lưu bản nháp ER, câu SQL và biểu mẫu trên trình duyệt.')}<div class="setting-row"><div class="setting-info"><strong>Ngôn ngữ giao diện</strong><p>Ngôn ngữ mặc định cho toàn bộ hệ thống.</p></div><select class="filter-select"><option>Tiếng Việt</option><option>English</option></select></div><div class="setting-row"><div class="setting-info"><strong>Múi giờ</strong><p>Được sử dụng để hiển thị hạn nộp và lịch học.</p></div><select class="filter-select"><option>GMT+7 (Việt Nam)</option><option>UTC</option></select></div></div></div><div class="panel" style="grid-column:1/-1"><div class="panel-head"><div><h3>Thông tin phiên bản</h3><p>Nguyên mẫu Frontend DataLesson</p></div></div><div class="panel-body"><div class="stats-grid" style="margin:0">${statCard('code', 'Phiên bản', '1.0.0', 'Prototype')}${statCard('database', 'Nguồn dữ liệu', 'Mock API', 'LocalStorage')}${statCard('shield', 'Vai trò hỗ trợ', '4', 'Khách · Sinh viên · Giảng viên · Quản trị viên')}</div></div></div></div>`;
  }

  function settingRow(key, title, description) {
    return `<div class="setting-row"><div class="setting-info"><strong>${esc(title)}</strong><p>${esc(description)}</p></div><button class="toggle ${state.settings[key] ? 'active' : ''}" data-action="toggle-setting" data-key="${key}" role="switch" aria-checked="${state.settings[key]}" aria-label="${esc(title)}"></button></div>`;
  }

  function erStudioPage() {
    return pageHeader('ER Studio', 'Kéo thả thực thể, chỉnh thuộc tính và kiểm tra lược đồ quan hệ.', '<button class="btn btn-secondary" data-action="reset-er">' + icon('reset') + ' Đặt lại</button><button class="btn btn-primary" data-action="save-er">' + icon('save') + ' Lưu sơ đồ</button>') + `<div class="studio"><div><div class="studio-toolbar"><button class="btn btn-sm btn-secondary" data-action="select-tool">${icon('cursor', 'icon-sm')} Chọn</button><button class="btn btn-sm btn-secondary" data-action="add-entity">${icon('square', 'icon-sm')} Thực thể</button><button class="btn btn-sm btn-secondary" data-action="add-relation">${icon('link', 'icon-sm')} Quan hệ</button><span class="tool-divider"></span><button class="btn btn-sm btn-ghost" data-action="delete-entity">${icon('trash', 'icon-sm')} Xóa</button><span class="tool-divider"></span><button class="btn btn-sm btn-ghost" data-action="validate-er">${icon('checkCircle', 'icon-sm')} Kiểm tra</button></div><div class="er-canvas-wrap"><svg id="er-canvas" class="er-canvas" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet">${relations.map(relation => `<path class="er-line" data-from="${relation.from}" data-to="${relation.to}"></path>`).join('')}${erEntities.map(entitySvg).join('')}</svg><div class="er-canvas-hint">${icon('cursor', 'icon-sm')} Kéo thả để di chuyển · Chọn thực thể để chỉnh thuộc tính</div></div></div><aside class="studio-side">${entityProperties()}<div class="panel"><div class="panel-head"><h3>Kiểm tra lược đồ</h3>${icon('shield', 'icon-sm')}</div><div class="panel-body"><div id="er-validation" class="validation-box"><h4>${icon('info', 'icon-sm')} Sẵn sàng kiểm tra</h4><p>Nhấn “Kiểm tra” để rà soát khóa chính, thuộc tính và quan hệ của sơ đồ.</p></div><button class="btn btn-secondary" style="width:100%;margin-top:12px" data-action="validate-er">${icon('checkCircle')} Kiểm tra ngay</button></div></div></aside></div>`;
  }

  function entitySvg(entity) {
    const width = 164;
    const height = 34 + entity.fields.length * 22 + 10;
    return `<g class="er-entity ${selectedEntity === entity.id ? 'selected' : ''}" data-action="select-entity" data-entity="${entity.id}" transform="translate(${entity.x},${entity.y})"><rect width="${width}" height="${height}" rx="10"/><rect class="entity-head" width="${width}" height="30" rx="9"/><text x="12" y="20">${esc(entity.name)}</text>${entity.fields.map((field, index) => `<g transform="translate(12,${49 + index * 22})"><text class="entity-sub ${field[2] === 'PK' ? 'key-label' : ''}">${field[2] || '·'}</text><text x="20">${esc(field[0])}</text><text class="entity-sub" x="112">${esc(field[1])}</text></g>`).join('')}</g>`;
  }

  function entityProperties() {
    const entity = erEntities.find(item => item.id === selectedEntity) || erEntities[0];
    if (!entity) return `<div class="panel"><div class="panel-body">${emptyState('Chưa có thực thể', 'Thêm thực thể để bắt đầu thiết kế.', 'square')}</div></div>`;
    return `<div class="panel"><div class="panel-head"><h3>Thuộc tính thực thể</h3>${icon('edit', 'icon-sm')}</div><div class="panel-body"><div class="form-group"><label for="entity-name">Tên thực thể</label><input id="entity-name" value="${esc(entity.name)}" data-er-name="${entity.id}"></div><div class="form-group"><label>Danh sách thuộc tính</label>${entity.fields.map((field, index) => `<div class="attribute-row"><span class="attribute-key">${field[2] === 'PK' ? icon('key', 'icon-sm') : field[2] === 'FK' ? icon('link', 'icon-sm') : '·'}</span><strong>${esc(field[0])}</strong><span class="tag">${esc(field[1])}</span></div>`).join('')}</div><button class="btn btn-secondary" style="width:100%" data-action="add-attribute" data-id="${entity.id}">${icon('plus', 'icon-sm')} Thêm thuộc tính</button></div></div>`;
  }

  function updateErLines() {
    const svg = document.getElementById('er-canvas');
    if (!svg) return;
    relations.forEach(relation => {
      const path = svg.querySelector(`[data-from="${relation.from}"][data-to="${relation.to}"]`);
      const from = erEntities.find(entity => entity.id === relation.from);
      const to = erEntities.find(entity => entity.id === relation.to);
      if (path && from && to) {
        const x1 = from.x + 164;
        const y1 = from.y + 55;
        const x2 = to.x;
        const y2 = to.y + 55;
        const middle = (x1 + x2) / 2;
        path.setAttribute('d', `M ${x1} ${y1} C ${middle} ${y1}, ${middle} ${y2}, ${x2} ${y2}`);
      } else if (path) path.setAttribute('d', '');
    });
  }

  function sqlPlaygroundPage() {
    const query = localStorage.getItem(SQL_KEY) || 'SELECT id, name, class, gpa\nFROM students\nWHERE gpa >= 3.2\nORDER BY gpa DESC;';
    lastSql = query;
    if (!sqlResult) sqlResult = runSql(query);
    return pageHeader('SQL Playground', 'Viết và chạy thử truy vấn trên dữ liệu giả lập ngay trong trình duyệt.', '<button class="btn btn-secondary" data-action="save-query">' + icon('save') + ' Lưu truy vấn</button><button class="btn btn-primary" data-action="run-sql">' + icon('play') + ' Chạy truy vấn</button>') + `<div class="sql-layout"><div><div class="sql-editor"><div class="sql-editor-bar"><div class="window-dots"><i></i><i></i><i></i></div><span>query.sql</span><span class="grow"></span><span>SQLite · Mock dataset</span></div><textarea id="sql-input" spellcheck="false" aria-label="Soạn thảo câu SQL">${esc(query)}</textarea><div class="sql-actions"><button class="btn btn-sm btn-primary" data-action="run-sql">${icon('play', 'icon-sm')} Chạy</button><button class="btn btn-sm btn-secondary" data-action="format-sql">${icon('code', 'icon-sm')} Định dạng</button><button class="btn btn-sm btn-secondary" data-action="clear-sql">${icon('trash', 'icon-sm')} Xóa</button><select class="filter-select" id="query-sample" style="margin-left:auto;background:#24473e;color:#c5ded5;border-color:rgba(255,255,255,.12)"><option value="">Tải câu mẫu</option><option value="SELECT * FROM students ORDER BY gpa DESC;">Sinh viên theo điểm</option><option value="SELECT * FROM courses;">Danh sách môn học</option><option value="SELECT COUNT(*) AS total FROM enrollments;">Đếm lượt đăng ký</option></select></div></div><div class="panel sql-output"><div class="output-head"><strong>Kết quả truy vấn</strong><span id="sql-status">${sqlResult.error ? 'Có lỗi cú pháp' : `${sqlResult.rows.length} dòng · ${sqlResult.duration || 12} ms`}</span></div><div id="sql-result">${sqlResult.error ? `<div class="sql-error">${esc(sqlResult.error)}</div>` : sqlResultTable(sqlResult)}</div></div></div>
      <aside class="stack gap-4"><div class="panel"><div class="panel-head"><div><h3>Lược đồ dữ liệu</h3><p>3 bảng · 12 trường dữ liệu</p></div>${icon('database', 'icon-sm')}</div>${schemaTable('students', [['id', 'INTEGER · PK'], ['name', 'TEXT'], ['class', 'TEXT'], ['gpa', 'REAL']])}${schemaTable('courses', [['id', 'INTEGER · PK'], ['title', 'TEXT'], ['credits', 'INTEGER']])}${schemaTable('enrollments', [['id', 'INTEGER · PK'], ['student_id', 'INTEGER · FK'], ['course_id', 'INTEGER · FK'], ['semester', 'TEXT']])}</div><div class="panel"><div class="panel-head"><h3>Truy vấn đã lưu</h3><span class="tag tag-green">${state.savedQueries.length}</span></div>${state.savedQueries.slice(0, 4).map(item => `<div class="saved-query"><strong>${esc(item.name)}</strong><code>${esc(item.sql)}</code><button class="btn-link text-xs" style="margin-top:7px" data-action="load-query" data-id="${item.id}">Mở truy vấn ${icon('arrow', 'icon-sm')}</button></div>`).join('') || `<div class="panel-body text-xs muted">Chưa có truy vấn nào được lưu.</div>`}</div></aside></div>`;
  }

  function schemaTable(name, fields) {
    return `<div class="schema-table"><div class="schema-table-head">${icon('grid', 'icon-sm')}${name}</div><div class="schema-fields">${fields.map(field => `<div class="schema-field"><span>${field[0]}</span><span>${field[1]}</span></div>`).join('')}</div></div>`;
  }

  function runSql(input) {
    const started = performance.now();
    const raw = input.trim().replace(/;$/, '').replace(/\s+/g, ' ').trim();
    const match = raw.match(/^select\s+(.+?)\s+from\s+(students|courses|enrollments)(?:\s+where\s+(.+?))?(?:\s+order\s+by\s+(\w+)(?:\s+(asc|desc))?)?$/i);
    if (!match) return { error: 'Lỗi cú pháp: nguyên mẫu hỗ trợ câu SELECT đơn giản từ bảng students, courses hoặc enrollments.' };
    const [, selectPart, table, wherePart, orderPart, direction] = match;
    const rows = [...sqlData[table]];
    const columns = selectPart.toLowerCase() === 'count(*)' ? ['count'] : selectPart === '*' ? Object.keys(rows[0]) : selectPart.split(',').map(column => column.trim());
    if (selectPart.toLowerCase() === 'count(*)') return { columns, rows: [{ count: rows.length }], duration: Math.max(4, Math.round(performance.now() - started)) };
    const validColumns = Object.keys(rows[0]);
    if (columns.some(column => !validColumns.includes(column))) return { error: `Cột không tồn tại trong bảng ${table}. Các cột hợp lệ: ${validColumns.join(', ')}.` };
    let result = rows;
    if (wherePart) {
      const condition = wherePart.match(/^(\w+)\s*(>=|<=|!=|=|>|<|like)\s*(.+)$/i);
      if (!condition || !validColumns.includes(condition[1])) return { error: 'Điều kiện WHERE không hợp lệ. Hãy dùng dạng: cot >= gia_tri.' };
      const [, column, operator, rawValue] = condition;
      let value = rawValue.replace(/^'|'$/g, '');
      if (/^\d+(\.\d+)?$/.test(value)) value = Number(value);
      result = result.filter(row => {
        if (operator === '>=') return row[column] >= value;
        if (operator === '<=') return row[column] <= value;
        if (operator === '>') return row[column] > value;
        if (operator === '<') return row[column] < value;
        if (operator === '!=') return row[column] != value;
        if (operator === 'like') return String(row[column]).toLowerCase().includes(String(value).replace(/%/g, '').toLowerCase());
        return row[column] == value;
      });
    }
    if (orderPart) {
      if (!validColumns.includes(orderPart)) return { error: `Không thể sắp xếp theo cột “${orderPart}” vì cột không tồn tại.` };
      result.sort((a, b) => {
        const compared = typeof a[orderPart] === 'number' ? a[orderPart] - b[orderPart] : String(a[orderPart]).localeCompare(String(b[orderPart]));
        return direction?.toLowerCase() === 'desc' ? -compared : compared;
      });
    }
    const projected = result.map(row => Object.fromEntries(columns.map(column => [column, row[column]])));
    return { columns, rows: projected, duration: Math.max(4, Math.round(performance.now() - started)) };
  }

  function sqlResultTable(result) {
    if (!result.rows.length) return `<div class="sql-error" style="color:var(--ink-soft)">Truy vấn thành công nhưng không trả về dòng dữ liệu nào.</div>`;
    return `<div class="sql-result"><table><thead><tr>${result.columns.map(column => `<th>${esc(column)}</th>`).join('')}</tr></thead><tbody>${result.rows.map(row => `<tr>${result.columns.map(column => `<td>${row[column] === null || row[column] === undefined ? 'NULL' : esc(row[column])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function refreshSqlResult() {
    const output = runSql(lastSql);
    sqlResult = output;
    document.getElementById('sql-result').innerHTML = output.error ? `<div class="sql-error">${esc(output.error)}</div>` : sqlResultTable(output);
    document.getElementById('sql-status').textContent = output.error ? 'Có lỗi cú pháp' : `${output.rows.length} dòng · ${output.duration} ms`;
    localStorage.setItem(SQL_KEY, lastSql);
  }

  function openRoleModal(initialRole) {
    const body = `<p class="muted text-xs" style="margin:0 0 18px;line-height:1.7">Chọn vai trò để khám phá giao diện demo. Không cần mật khẩu; dữ liệu được lưu trên trình duyệt của bạn.</p><div class="role-options">${['student', 'teacher', 'admin'].map(role => `<button class="role-option" data-action="choose-role" data-role="${role}"><div class="role-option-icon">${icon(roleIcons[role])}</div><strong>${roleLabels[role]}</strong><span>${role === 'student' ? 'Học khóa học, làm bài và theo dõi tiến độ.' : role === 'teacher' ? 'Quản lý học liệu, bài tập và chấm điểm.' : 'Quản lý người dùng, nội dung và hệ thống.'}</span></button>`).join('')}</div>${initialRole ? `<input type="hidden" value="${initialRole}">` : ''}`;
    openModal(modalShell('Chào mừng đến với DataLesson', body, '<button class="btn btn-secondary" data-action="close-modal">Tiếp tục với tư cách khách</button>'));
  }

  function courseForm(id) {
    const course = state.courses.find(item => item.id === id);
    const body = `<form id="course-form" data-form="save-course"><input type="hidden" name="id" value="${course?.id || ''}"><div class="form-group"><label for="course-title">Tên khóa học *</label><input id="course-title" name="title" required value="${esc(course?.title || '')}" placeholder="Ví dụ: Thiết kế CSDL nâng cao"></div><div class="form-row"><div class="form-group"><label for="course-category">Chủ đề</label><select id="course-category" name="category">${['Thiết kế CSDL', 'SQL', 'Chuẩn hóa', 'Đồ án'].map(category => `<option ${course?.category === category ? 'selected' : ''}>${category}</option>`).join('')}</select></div><div class="form-group"><label for="course-level">Trình độ</label><select id="course-level" name="level">${['Cơ bản', 'Trung bình', 'Nâng cao'].map(level => `<option ${course?.level === level ? 'selected' : ''}>${level}</option>`).join('')}</select></div></div><div class="form-row"><div class="form-group"><label for="course-lessons">Số bài học</label><input id="course-lessons" name="lessons" type="number" min="1" value="${course?.lessons || 6}" required></div><div class="form-group"><label for="course-duration">Thời lượng</label><input id="course-duration" name="duration" value="${esc(course?.duration || '3 giờ')}" required></div></div><div class="form-group"><label for="course-description">Mô tả ngắn</label><textarea id="course-description" name="description" placeholder="Mục tiêu và nội dung chính của khóa học...">${esc(course?.description || '')}</textarea></div><div class="form-group"><label for="course-status">Trạng thái</label><select id="course-status" name="status"><option value="draft" ${course?.status === 'draft' ? 'selected' : ''}>Bản nháp</option><option value="published" ${course?.status === 'published' ? 'selected' : ''}>Xuất bản</option></select></div></form>`;
    openModal(modalShell(course ? 'Chỉnh sửa khóa học' : 'Tạo khóa học', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="course-form">' + icon('save', 'icon-sm') + ' Lưu khóa học</button>'));
  }

  function assignmentForm(id) {
    const assignment = state.assignments.find(item => item.id === id);
    const body = `<form id="assignment-form" data-form="save-assignment"><input type="hidden" name="id" value="${assignment?.id || ''}"><div class="form-group"><label for="assignment-title">Tên bài tập *</label><input id="assignment-title" name="title" required value="${esc(assignment?.title || '')}" placeholder="Nhập tên bài tập"></div><div class="form-row"><div class="form-group"><label for="assignment-course">Khóa học</label><select id="assignment-course" name="courseId">${state.courses.map(course => `<option value="${course.id}" ${assignment?.courseId === course.id ? 'selected' : ''}>${esc(course.title)}</option>`).join('')}</select></div><div class="form-group"><label for="assignment-type">Loại bài tập</label><select id="assignment-type" name="type">${['ER Diagram', 'SQL', 'Chuẩn hóa', 'Lý thuyết'].map(type => `<option ${assignment?.type === type ? 'selected' : ''}>${type}</option>`).join('')}</select></div></div><div class="form-group"><label for="assignment-due">Hạn nộp</label><input id="assignment-due" name="due" type="date" required value="${assignment?.due || '2026-12-15'}"></div><div class="form-group"><label for="assignment-instructions">Hướng dẫn làm bài</label><textarea id="assignment-instructions" name="instructions" placeholder="Mô tả yêu cầu, tiêu chí đánh giá...">${esc(assignment?.instructions || 'Hoàn thành bài thực hành theo nội dung khóa học và nộp trước hạn.')}</textarea></div></form>`;
    openModal(modalShell(assignment ? 'Chỉnh sửa bài tập' : 'Tạo bài tập', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="assignment-form">' + icon('save', 'icon-sm') + ' Lưu bài tập</button>'));
  }

  function userForm(id) {
    const user = state.users.find(item => item.id === id);
    const body = `<form id="user-form" data-form="save-user"><input type="hidden" name="id" value="${user?.id || ''}"><div class="form-group"><label for="user-name">Họ và tên *</label><input id="user-name" name="name" required value="${esc(user?.name || '')}" placeholder="Nhập họ tên"></div><div class="form-group"><label for="user-email">Email *</label><input id="user-email" name="email" type="email" required value="${esc(user?.email || '')}" placeholder="ten@datalesson.vn"></div><div class="form-row"><div class="form-group"><label for="user-role">Vai trò</label><select id="user-role" name="role">${['student', 'teacher', 'admin'].map(role => `<option value="${role}" ${user?.role === role ? 'selected' : ''}>${roleLabels[role]}</option>`).join('')}</select></div><div class="form-group"><label for="user-status">Trạng thái</label><select id="user-status" name="status"><option value="active" ${user?.status === 'active' ? 'selected' : ''}>Hoạt động</option><option value="locked" ${user?.status === 'locked' ? 'selected' : ''}>Khóa tài khoản</option></select></div></div></form>`;
    openModal(modalShell(user ? 'Chỉnh sửa người dùng' : 'Thêm người dùng', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="user-form">' + icon('save', 'icon-sm') + ' Lưu người dùng</button>'));
  }

  function lessonForm(id) {
    const lesson = state.lessons.find(item => item.id === id);
    const body = `<form id="lesson-form" data-form="save-lesson"><input type="hidden" name="id" value="${lesson?.id || ''}"><div class="form-group"><label for="lesson-title">Tên bài giảng *</label><input id="lesson-title" name="title" required value="${esc(lesson?.title || '')}" placeholder="Nhập tên bài giảng"></div><div class="form-row"><div class="form-group"><label for="lesson-course">Khóa học</label><select id="lesson-course" name="courseId">${state.courses.map(course => `<option value="${course.id}" ${lesson?.courseId === course.id ? 'selected' : ''}>${esc(course.title)}</option>`).join('')}</select></div><div class="form-group"><label for="lesson-duration">Thời lượng</label><input id="lesson-duration" name="duration" value="${esc(lesson?.duration || '20 phút')}" required></div></div><div class="form-group"><label for="lesson-status">Trạng thái</label><select id="lesson-status" name="status"><option value="published" ${lesson?.status === 'published' ? 'selected' : ''}>Đã xuất bản</option><option value="draft" ${lesson?.status === 'draft' ? 'selected' : ''}>Bản nháp</option></select></div></form>`;
    openModal(modalShell(lesson ? 'Chỉnh sửa bài giảng' : 'Thêm bài giảng', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="lesson-form">' + icon('save', 'icon-sm') + ' Lưu bài giảng</button>'));
  }

  function submissionModal(id) {
    const assignment = state.assignments.find(item => item.id === id);
    if (!assignment) return;
    const canSubmit = ['todo', 'pending'].includes(assignment.status);
    const body = `<div class="detail-list"><div class="detail-list-row"><span>Khóa học</span><strong>${esc(state.courses.find(course => course.id === assignment.courseId)?.title || '—')}</strong></div><div class="detail-list-row"><span>Loại bài</span><strong>${esc(assignment.type)}</strong></div><div class="detail-list-row"><span>Hạn nộp</span><strong>${formatDate(assignment.due)}</strong></div></div><div class="submission-box"><strong class="text-xs">Yêu cầu</strong><p class="text-xs muted">Hoàn thành bài thực hành theo nội dung khóa học. Ghi rõ cách bạn xác định thực thể, khóa và các ràng buộc quan hệ.</p></div>${canSubmit ? `<form id="submission-form" data-form="save-submission"><input type="hidden" name="id" value="${id}"><div class="form-group"><label for="submission-answer">Mô tả / mã nguồn / câu trả lời *</label><textarea id="submission-answer" name="answer" required placeholder="Nhập lời giải hoặc mô tả cách thực hiện..."></textarea></div><button class="upload-zone" type="button" data-action="attach-file" style="width:100%;border:1px dashed #b9cec4;border-radius:10px;background:#f8fbf9;padding:20px;color:var(--ink-soft);display:flex;align-items:center;justify-content:center;gap:9px">${icon('upload')} Chọn tệp đính kèm (demo)</button><input id="submission-file" type="file" class="hidden" data-submission-file></form>` : `<div class="submission-box"><div class="row" style="justify-content:space-between"><strong class="text-xs">Bài làm đã nộp</strong>${badge(assignment.status)}</div><pre>SINH_VIEN(id PK, ho_ten, email)\nMON_HOC(id PK, ten_mon, so_tin_chi)\nDANG_KY(sinh_vien_id FK, mon_hoc_id FK, hoc_ky)</pre></div>${assignment.score !== null ? `<div class="grade-preview"><span>Điểm của bạn</span><strong style="font-size:20px">${assignment.score} / 10</strong></div>` : ''}`}`;
    openModal(modalShell(assignment.title, body, canSubmit ? '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="submission-form">' + icon('send', 'icon-sm') + ' Nộp bài</button>' : '<button class="btn btn-secondary" data-action="close-modal">Đóng</button>'), true);
  }

  function gradeModal(id) {
    const assignment = state.assignments.find(item => item.id === id);
    if (!assignment) return;
    const body = `<div class="row gap-3" style="margin-bottom:18px">${avatar('Nguyễn Minh Anh')}<div><strong class="text-sm">Nguyễn Minh Anh</strong><div class="text-xs muted">CNTT01 · minhanh@datalesson.vn</div></div><span class="grow"></span>${badge(assignment.status)}</div><div class="submission-box"><strong class="text-xs">Bài làm của sinh viên</strong><pre>SINH_VIEN(id PK, ho_ten, email)\nMON_HOC(id PK, ten_mon, so_tin_chi)\nDANG_KY(sinh_vien_id FK, mon_hoc_id FK, hoc_ky)\n\n-- Đã xác định khóa ngoại cho bảng trung gian.</pre><button class="btn-link text-xs" data-action="download-submission">${icon('download', 'icon-sm')} Tải bài làm</button></div><form id="grade-form" data-form="save-grade"><input type="hidden" name="id" value="${id}"><div class="form-row"><div class="form-group"><label for="grade-score">Điểm (0–10)</label><input class="score-input" id="grade-score" name="score" type="number" min="0" max="10" step="0.5" required value="${assignment.score ?? ''}" placeholder="8.5"></div><div class="form-group"><label for="grade-result">Kết quả</label><select id="grade-result" name="result"><option value="passed">Đạt</option><option value="review">Cần cải thiện</option></select></div></div><div class="form-group"><label for="grade-feedback">Nhận xét</label><textarea id="grade-feedback" name="feedback" placeholder="Nhập phản hồi cụ thể cho sinh viên...">${esc(assignment.feedback || '')}</textarea></div></form>`;
    openModal(modalShell('Chấm bài & phản hồi', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="grade-form">' + icon('checkCircle', 'icon-sm') + ' Lưu điểm</button>'), true);
  }

  function saveQueryModal() {
    const body = `<form id="query-form" data-form="save-query"><div class="form-group"><label for="query-name">Tên truy vấn</label><input id="query-name" name="name" required placeholder="Ví dụ: Sinh viên có GPA cao"></div><div class="form-group"><label>Câu truy vấn</label><textarea name="sql" required>${esc(lastSql)}</textarea></div></form>`;
    openModal(modalShell('Lưu truy vấn', body, '<button class="btn btn-secondary" data-action="close-modal">Hủy</button><button class="btn btn-primary" type="submit" form="query-form">' + icon('save', 'icon-sm') + ' Lưu truy vấn</button>'));
  }

  function aiIdeasModal() {
    const ideas = [
      ['terminal', 'Sinh câu SQL từ mô tả', 'Người học nhập yêu cầu bằng tiếng Việt, hệ thống gợi ý câu SELECT và giải thích từng mệnh đề.'],
      ['layers', 'Gợi ý chuẩn hóa schema', 'Phân tích tập thuộc tính và phụ thuộc hàm, đề xuất cách tách bảng và kiểm tra dạng chuẩn.'],
      ['database', 'Rà soát ER diagram', 'Nhận diện thực thể thiếu khóa, quan hệ mơ hồ và cảnh báo bản số chưa phù hợp với nghiệp vụ.']
    ];
    const body = `<p class="text-xs muted" style="margin:0 0 18px;line-height:1.7">Ba ý tưởng AI mô phỏng trong phạm vi Frontend. Đây là phần tùy chọn, chưa gọi mô hình AI thật.</p><div class="stack gap-3">${ideas.map((idea, index) => `<div class="panel"><div class="panel-body"><div class="row gap-3" style="align-items:flex-start"><div class="feature-icon" style="width:38px;height:38px;margin:0;flex:0 0 auto">${icon(idea[0])}</div><div><strong class="text-sm">0${index + 1}. ${idea[1]}</strong><p class="text-xs muted" style="margin:6px 0 0;line-height:1.7">${idea[2]}</p></div></div></div></div>`).join('')}</div>`;
    openModal(modalShell('AI trợ lý học tập — Ý tưởng mở rộng', body, '<button class="btn btn-primary" data-action="close-modal">Đã hiểu</button>'));
  }

  function aboutModal() {
    openModal(modalShell('Về DataLesson', `<div class="stack gap-4"><div class="feature-icon">${icon('database')}</div><p class="muted" style="margin:0;line-height:1.8">DataLesson là nguyên mẫu Frontend hỗ trợ giảng dạy và học tập môn Cơ sở dữ liệu. Sản phẩm hướng đến bốn vai trò: Khách, Sinh viên, Giảng viên và Quản trị viên.</p><div class="detail-list"><div class="detail-list-row"><span>Công nghệ</span><strong>HTML, CSS, JavaScript thuần</strong></div><div class="detail-list-row"><span>Dữ liệu</span><strong>Mock API + LocalStorage</strong></div><div class="detail-list-row"><span>Phạm vi</span><strong>Khung giao diện và tương tác demo</strong></div><div class="detail-list-row"><span>Môn học</span><strong>ER, chuẩn hóa, SQL</strong></div></div></div>`, '<button class="btn btn-primary" data-action="close-modal">Đóng</button>'));
  }

  function helpModal() {
    openModal(modalShell('Hướng dẫn nhanh', `<div class="stack gap-4">${[['1', 'Chọn vai trò demo', 'Nhấn “Dùng thử miễn phí” và chọn Sinh viên, Giảng viên hoặc Quản trị viên.'], ['2', 'Khám phá các màn hình', 'Dùng sidebar để chuyển giữa tổng quan, học liệu, bài tập, người dùng và công cụ.'], ['3', 'Thử tương tác', 'Tạo khóa học, thêm bài tập, nộp bài, chấm điểm, kéo thả ER hoặc chạy SQL.'], ['4', 'Dữ liệu được lưu', 'Thay đổi được lưu trong LocalStorage của trình duyệt, không gửi lên máy chủ.']].map(item => `<div class="row gap-3" style="align-items:flex-start"><span class="workflow-number" style="width:34px;height:34px;font-size:11px;margin:0;flex:0 0 auto">${item[0]}</span><div><strong class="text-sm">${item[1]}</strong><p class="text-xs muted" style="margin:4px 0 0">${item[2]}</p></div></div>`).join('')}</div>`, '<button class="btn btn-primary" data-action="close-modal">Bắt đầu sử dụng</button>'));
  }

  function exportCsv(filename, rows, headers) {
    const content = [headers, ...rows].map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    toast('Đã xuất tệp CSV thành công.');
  }

  function refreshFilteredCourses() {
    const container = document.getElementById('course-results');
    if (!container) return;
    container.innerHTML = filteredCourses().filter(course => state.role === 'teacher' || course.status === 'published').map(clickableCourseCard).join('') || emptyCourses();
  }

  function refreshUsers() {
    const container = document.getElementById('user-table-body');
    if (!container) return;
    const items = state.users.filter(user => (filters.userRole === 'Tất cả' || user.role === filters.userRole) && (!filters.users || `${user.name} ${user.email}`.toLowerCase().includes(filters.users.toLowerCase())));
    container.innerHTML = userTableRows(items);
  }

  function render() {
    applyTheme();
    if (state.role === 'guest') renderPublic();
    else renderApp();
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = Number(target.dataset.id);
    if (action === 'backdrop' && event.target === target) closeModal();
    else if (action === 'close-modal') closeModal();
    else if (action === 'mobile-menu') document.body.classList.toggle('mobile-menu-open');
    else if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
      render();
    }
    else if (action === 'login') openRoleModal(target.dataset.role);
    else if (action === 'choose-role') {
      state.role = target.dataset.role;
      saveState();
      closeModal();
      navigate('dashboard');
      toast(`Đã chuyển sang giao diện ${roleLabels[state.role].toLowerCase()}.`);
    }
    else if (action === 'switch-role') openRoleModal();
    else if (action === 'logout') {
      state.role = 'guest';
      saveState();
      navigate('home');
      toast('Bạn đã đăng xuất khỏi phiên demo.');
    }
    else if (action === 'course-detail') navigate(`course/${id}`);
    else if (action === 'course-category') {
      filters.category = target.dataset.value;
      if (state.role === 'guest') renderPublic(); else renderApp();
    }
    else if (action === 'browse-courses' || action === 'my-courses') navigate(action === 'browse-courses' ? 'courses' : 'my-courses');
    else if (action === 'continue-course') navigate(`course/${id}`);
    else if (action === 'enroll') {
      if (!state.enrolled.includes(id)) state.enrolled.push(id);
      const course = state.courses.find(item => item.id === id);
      course.students += 1;
      saveState();
      toast(`Đã ghi danh khóa “${course.title}”.`);
      render();
    }
    else if (action === 'start-lesson') {
      const lesson = state.lessons.find(item => item.id === id);
      if (lesson?.title.toLowerCase().includes('er')) navigate('er-studio');
      else {
        lesson.status = 'completed';
        saveState();
        toast('Đã đánh dấu bài học là hoàn thành.');
        render();
      }
    }
    else if (action === 'open-er') {
      if (state.role === 'guest') openRoleModal('student'); else navigate('er-studio');
    }
    else if (action === 'open-sql') {
      if (state.role === 'guest') openRoleModal('student'); else navigate('sql-playground');
    }
    else if (action === 'open-normalization') {
      if (state.role === 'guest') openRoleModal('student'); else navigate('assignments');
    }
    else if (action === 'download-curriculum' || action === 'download-assignments' || action === 'export-progress' || action === 'export-grades' || action === 'download-submission') toast('Tệp demo đã được chuẩn bị để tải xuống.');
    else if (action === 'assignment-tab' || action === 'grading-tab' || action === 'content-tab') {
      filters.assignment = target.dataset.value;
      renderApp();
    }
    else if (action === 'submit-assignment') submissionModal(id);
    else if (action === 'grade-assignment') gradeModal(id);
    else if (action === 'add-course' || action === 'edit-course') courseForm(action === 'edit-course' ? id : null);
    else if (action === 'delete-course') confirmDialog('Xóa khóa học?', 'Khóa học và các bài tập liên quan sẽ bị xóa khỏi dữ liệu demo.', 'confirm-delete-course', `data-id="${id}"`);
    else if (action === 'confirm-delete-course') {
      state.courses = state.courses.filter(course => course.id !== id);
      state.assignments = state.assignments.filter(item => item.courseId !== id);
      state.enrolled = state.enrolled.filter(courseId => courseId !== id);
      saveState(); closeModal(); render(); toast('Đã xóa khóa học.');
    }
    else if (action === 'add-assignment' || action === 'edit-assignment') assignmentForm(action === 'edit-assignment' ? id : null);
    else if (action === 'delete-assignment') confirmDialog('Xóa bài tập?', 'Bài tập sẽ bị xóa khỏi danh sách quản lý.', 'confirm-delete-assignment', `data-id="${id}"`);
    else if (action === 'confirm-delete-assignment') {
      state.assignments = state.assignments.filter(item => item.id !== id);
      saveState(); closeModal(); render(); toast('Đã xóa bài tập.');
    }
    else if (action === 'add-lesson' || action === 'edit-lesson') lessonForm(action === 'edit-lesson' ? id : null);
    else if (action === 'delete-lesson') confirmDialog('Xóa bài giảng?', 'Bài giảng sẽ bị gỡ khỏi khóa học.', 'confirm-delete-lesson', `data-id="${id}"`);
    else if (action === 'confirm-delete-lesson') {
      state.lessons = state.lessons.filter(item => item.id !== id);
      saveState(); closeModal(); render(); toast('Đã xóa bài giảng.');
    }
    else if (action === 'add-user' || action === 'edit-user') userForm(action === 'edit-user' ? id : null);
    else if (action === 'delete-user') confirmDialog('Xóa người dùng?', 'Tài khoản này sẽ bị xóa khỏi dữ liệu demo.', 'confirm-delete-user', `data-id="${id}"`);
    else if (action === 'confirm-delete-user') {
      const removed = state.users.find(user => user.id === id);
      state.users = state.users.filter(user => user.id !== id);
      const demoUserIds = { student: 1, teacher: 5, admin: 7 };
      if (removed?.id === demoUserIds[state.role]) state.role = 'guest';
      saveState(); closeModal();
      if (state.role === 'guest') navigate('home'); else renderApp();
      toast('Đã xóa người dùng.');
    }
    else if (action === 'toggle-user-status') {
      const user = state.users.find(item => item.id === id);
      user.status = user.status === 'active' ? 'locked' : 'active';
      saveState(); renderApp(); toast('Đã cập nhật trạng thái tài khoản.');
    }
    else if (action === 'toggle-content-status' || action === 'preview-content') {
      const course = state.courses.find(item => item.id === id);
      if (action === 'toggle-content-status') {
        course.status = course.status === 'published' ? 'draft' : 'published';
        saveState(); renderApp(); toast('Đã cập nhật trạng thái nội dung.');
      } else navigate(`course/${id}`);
    }
    else if (action === 'export-users') exportCsv('datalesson-users.csv', state.users.map(user => [user.name, user.email, roleLabels[user.role], user.status, user.joined]), ['Họ tên', 'Email', 'Vai trò', 'Trạng thái', 'Ngày tham gia']);
    else if (action === 'export-content') exportCsv('datalesson-content.csv', state.courses.map(course => [course.title, course.category, course.status, course.students]), ['Khóa học', 'Chủ đề', 'Trạng thái', 'Học viên']);
    else if (action === 'notifications') document.getElementById('notification-dropdown')?.classList.toggle('hidden');
    else if (action === 'read-notifications') {
      state.notificationsRead = true; saveState();
      document.getElementById('notification-dropdown')?.classList.add('hidden');
      renderApp(); toast('Đã đánh dấu tất cả thông báo là đã đọc.');
    }
    else if (action === 'profile') openModal(modalShell('Tài khoản demo', `<div class="row gap-3">${avatar(state.role === 'student' ? state.users[0].name : state.role === 'teacher' ? state.users[4].name : state.users[6].name, state.role === 'admin' ? 'dark' : '')}<div><strong>${esc(state.role === 'student' ? state.users[0].name : state.role === 'teacher' ? state.users[4].name : state.users[6].name)}</strong><div class="text-xs muted">${roleLabels[state.role]}</div></div></div><div class="detail-list" style="margin-top:20px"><div class="detail-list-row"><span>Email</span><strong>${esc(state.role === 'student' ? state.users[0].email : state.role === 'teacher' ? state.users[4].email : state.users[6].email)}</strong></div><div class="detail-list-row"><span>Loại tài khoản</span><strong>Demo Frontend</strong></div><div class="detail-list-row"><span>Dữ liệu</span><strong>LocalStorage trên trình duyệt</strong></div></div>`, '<button class="btn btn-secondary" data-action="switch-role">Đổi vai trò</button><button class="btn btn-primary" data-action="close-modal">Đóng</button>'));
    else if (action === 'toggle-sidebar' || action === 'close-sidebar') document.body.classList.toggle('sidebar-open');
    else if (action === 'toggle-setting') {
      const key = target.dataset.key;
      state.settings[key] = !state.settings[key];
      target.classList.toggle('active', state.settings[key]);
      target.setAttribute('aria-checked', state.settings[key]);
      saveState();
    }
    else if (action === 'save-settings') { saveState(); toast('Đã lưu cài đặt hệ thống.'); }
    else if (action === 'ai-ideas') aiIdeasModal();
    else if (action === 'about') aboutModal();
    else if (action === 'help') helpModal();
    else if (action === 'schedule-detail') toast('Chi tiết lịch giảng dạy sẽ được hiển thị trong phiên bản tiếp theo.');
    else if (action === 'attach-file') document.getElementById('submission-file')?.click();
    else if (action === 'select-tool') toast('Công cụ Chọn đang hoạt động. Hãy chọn một thực thể.');
    else if (action === 'select-entity') {
      selectedEntity = target.dataset.entity;
      document.querySelectorAll('.er-entity').forEach(entity => entity.classList.toggle('selected', entity.dataset.entity === selectedEntity));
      renderApp();
    }
    else if (action === 'add-entity') {
      const id = `thuc_the_${Date.now()}`;
      erEntities.push({ id, name: 'THUC_THE_MOI', x: 180 + (erEntities.length % 3) * 120, y: 120 + (erEntities.length % 2) * 100, fields: [['id', 'INT', 'PK'], ['ten', 'VARCHAR(100)', '']] });
      selectedEntity = id; localStorage.setItem(ER_KEY, JSON.stringify(erEntities)); renderApp(); toast('Đã thêm thực thể mới.');
    }
    else if (action === 'add-relation') {
      if (erEntities.length < 2) return toast('Cần ít nhất hai thực thể để tạo quan hệ.', 'error');
      const from = erEntities[0].id;
      const to = erEntities[erEntities.length - 1].id;
      if (!relations.some(item => item.from === from && item.to === to)) relations.push({ from, to });
      renderApp(); toast('Đã thêm quan hệ demo giữa hai thực thể.');
    }
    else if (action === 'delete-entity') {
      if (erEntities.length <= 1) return toast('Sơ đồ cần ít nhất một thực thể.', 'error');
      erEntities = erEntities.filter(entity => entity.id !== selectedEntity);
      relations = relations.filter(item => item.from !== selectedEntity && item.to !== selectedEntity);
      selectedEntity = erEntities[0].id;
      localStorage.setItem(ER_KEY, JSON.stringify(erEntities)); renderApp(); toast('Đã xóa thực thể.');
    }
    else if (action === 'add-attribute') {
      const entity = erEntities.find(item => item.id === id);
      entity.fields.push([`thuoc_tinh_${entity.fields.length + 1}`, 'VARCHAR(50)', '']);
      localStorage.setItem(ER_KEY, JSON.stringify(erEntities)); renderApp(); toast('Đã thêm thuộc tính mới.');
    }
    else if (action === 'validate-er') {
      const warnings = [];
      erEntities.forEach(entity => {
        if (!entity.fields.some(field => field[2] === 'PK')) warnings.push(`${entity.name} chưa có khóa chính.`);
        if (entity.fields.length < 2) warnings.push(`${entity.name} cần thêm thuộc tính mô tả.`);
      });
      const box = document.getElementById('er-validation');
      box.className = `validation-box ${warnings.length ? 'warning' : 'success'}`;
      box.innerHTML = warnings.length ? `<h4>${icon('alert', 'icon-sm')} Cần rà soát ${warnings.length} điểm</h4><p>${warnings.map(esc).join('<br>')}</p>` : `<h4>${icon('checkCircle', 'icon-sm')} Lược đồ hợp lệ cơ bản</h4><p>Mỗi thực thể đều có khóa chính và thuộc tính mô tả.</p>`;
    }
    else if (action === 'save-er') { localStorage.setItem(ER_KEY, JSON.stringify(erEntities)); toast('Đã lưu sơ đồ ER trên trình duyệt.'); }
    else if (action === 'reset-er') {
      localStorage.removeItem(ER_KEY);
      erEntities = loadEr(); selectedEntity = 'sinh_vien';
      relations = [{ from: 'sinh_vien', to: 'dang_ky' }, { from: 'mon_hoc', to: 'dang_ky' }];
      renderApp(); toast('Đã khôi phục sơ đồ ER mẫu.');
    }
    else if (action === 'run-sql') {
      lastSql = document.getElementById('sql-input')?.value || '';
      refreshSqlResult();
    }
    else if (action === 'clear-sql') {
      const input = document.getElementById('sql-input');
      if (input) { input.value = ''; lastSql = ''; localStorage.setItem(SQL_KEY, ''); }
      toast('Đã xóa nội dung trình soạn thảo.');
    }
    else if (action === 'format-sql') {
      const input = document.getElementById('sql-input');
      if (input) {
        const formatted = input.value.replace(/\s+/g, ' ').trim().replace(/\s+(from|where|order by)\s+/gi, '\n$1 ').replace(/\s*,\s*/g, ', ');
        input.value = formatted;
        lastSql = formatted; localStorage.setItem(SQL_KEY, formatted); toast('Đã định dạng câu truy vấn.');
      }
    }
    else if (action === 'save-query') {
      lastSql = document.getElementById('sql-input')?.value || '';
      saveQueryModal();
    }
    else if (action === 'load-query') {
      const query = state.savedQueries.find(item => item.id === id);
      const input = document.getElementById('sql-input');
      if (input) { input.value = query.sql; lastSql = query.sql; refreshSqlResult(); toast(`Đã mở truy vấn “${query.name}”.`); }
    }
  });

  document.addEventListener('submit', event => {
    const form = event.target.closest('[data-form]');
    if (!form) return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (form.dataset.form === 'save-course') {
      if (!data.title.trim()) return;
      const payload = { ...data, id: data.id ? Number(data.id) : Math.max(0, ...state.courses.map(item => item.id)) + 1, lessons: Number(data.lessons), progress: 0, students: 0, color: ['mint', 'blue', 'amber', 'violet'][state.courses.length % 4] };
      if (data.id) state.courses[state.courses.findIndex(item => item.id === Number(data.id))] = { ...state.courses.find(item => item.id === Number(data.id)), ...payload };
      else state.courses.unshift(payload);
      saveState(); closeModal(); renderApp(); toast(data.id ? 'Đã cập nhật khóa học.' : 'Đã tạo khóa học mới.');
    }
    if (form.dataset.form === 'save-assignment') {
      const payload = { ...data, id: data.id ? Number(data.id) : Math.max(0, ...state.assignments.map(item => item.id)) + 1, courseId: Number(data.courseId), submissions: 0, status: 'todo', score: null };
      if (data.id) state.assignments[state.assignments.findIndex(item => item.id === Number(data.id))] = { ...state.assignments.find(item => item.id === Number(data.id)), ...payload };
      else state.assignments.unshift(payload);
      saveState(); closeModal(); renderApp(); toast(data.id ? 'Đã cập nhật bài tập.' : 'Đã tạo bài tập mới.');
    }
    if (form.dataset.form === 'save-user') {
      const payload = { ...data, id: data.id ? Number(data.id) : Math.max(0, ...state.users.map(item => item.id)) + 1, joined: data.id ? state.users.find(item => item.id === Number(data.id)).joined : new Date().toISOString().slice(0, 10) };
      if (data.id) state.users[state.users.findIndex(item => item.id === Number(data.id))] = { ...state.users.find(item => item.id === Number(data.id)), ...payload };
      else state.users.unshift(payload);
      saveState(); closeModal(); renderApp(); toast(data.id ? 'Đã cập nhật người dùng.' : 'Đã thêm người dùng.');
    }
    if (form.dataset.form === 'save-lesson') {
      const payload = { ...data, id: data.id ? Number(data.id) : Math.max(0, ...state.lessons.map(item => item.id)) + 1, courseId: Number(data.courseId) };
      if (data.id) state.lessons[state.lessons.findIndex(item => item.id === Number(data.id))] = { ...state.lessons.find(item => item.id === Number(data.id)), ...payload };
      else state.lessons.unshift(payload);
      saveState(); closeModal(); renderApp(); toast(data.id ? 'Đã cập nhật bài giảng.' : 'Đã thêm bài giảng.');
    }
    if (form.dataset.form === 'save-submission') {
      const assignment = state.assignments.find(item => item.id === Number(data.id));
      assignment.status = 'submitted'; assignment.submissions += 1; assignment.answer = data.answer;
      saveState(); closeModal(); renderApp(); toast('Đã nộp bài thành công. Giảng viên sẽ chấm điểm.');
    }
    if (form.dataset.form === 'save-grade') {
      const assignment = state.assignments.find(item => item.id === Number(data.id));
      assignment.status = 'graded'; assignment.score = Number(data.score); assignment.feedback = data.feedback; assignment.result = data.result;
      saveState(); closeModal(); renderApp(); toast('Đã lưu điểm và phản hồi cho sinh viên.');
    }
    if (form.dataset.form === 'save-query') {
      state.savedQueries.unshift({ id: Date.now(), name: data.name.trim(), sql: data.sql.trim() });
      saveState(); closeModal(); renderApp(); toast('Đã lưu truy vấn.');
    }
    if (form.dataset.form === 'global-search') {
      const query = data.query.trim().toLowerCase();
      if (!query) return;
      const courses = state.courses.filter(course => `${course.title} ${course.category}`.toLowerCase().includes(query));
      const assignments = state.assignments.filter(item => item.title.toLowerCase().includes(query));
      const users = state.users.filter(user => `${user.name} ${user.email}`.toLowerCase().includes(query));
      const rows = [...courses.map(item => `<button class="dropdown-item" style="width:100%;text-align:left" data-action="course-detail" data-id="${item.id}"><span class="activity-icon">${icon('book', 'icon-sm')}</span><div><strong>${esc(item.title)}</strong><p>Khóa học · ${esc(item.category)}</p></div></button>`), ...assignments.map(item => `<button class="dropdown-item" style="width:100%;text-align:left" data-action="submit-assignment" data-id="${item.id}"><span class="activity-icon" style="background:var(--blue-soft);color:var(--blue)">${icon('file', 'icon-sm')}</span><div><strong>${esc(item.title)}</strong><p>Bài tập · ${esc(item.type)}</p></div></button>`), ...users.map(item => `<button class="dropdown-item" style="width:100%;text-align:left" data-action="search-user-result" data-id="${item.id}"><span class="activity-icon">${icon('user', 'icon-sm')}</span><div><strong>${esc(item.name)}</strong><p>${roleLabels[item.role]} · ${esc(item.email)}</p></div></button>`)];
      openModal(modalShell(`Kết quả tìm kiếm “${data.query}”`, `<div class="stack">${rows.slice(0, 8).join('') || emptyState('Không có kết quả', 'Thử một từ khóa ngắn hơn.', 'search')}</div>`), true);
    }
  });

  document.addEventListener('input', event => {
    if (event.target.dataset.filter === 'course') {
      filters.course = event.target.value;
      refreshFilteredCourses();
    }
    if (event.target.dataset.filter === 'users') {
      filters.users = event.target.value;
      refreshUsers();
    }
    if (event.target.dataset.erName) {
      const entity = erEntities.find(item => item.id === event.target.dataset.erName);
      entity.name = event.target.value.toUpperCase().replace(/\s+/g, '_') || 'THUC_THE';
      event.target.value = entity.name;
      const text = document.querySelector(`[data-entity="${entity.id}"] text`);
      if (text) text.textContent = entity.name;
      localStorage.setItem(ER_KEY, JSON.stringify(erEntities));
    }
    if (event.target.id === 'assignment-search') {
      const query = event.target.value.toLowerCase();
      const items = state.assignments.filter(item => item.title.toLowerCase().includes(query));
      document.getElementById('teacher-assignment-body').innerHTML = teacherAssignmentRows(items);
    }
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'user-role-filter') {
      filters.userRole = event.target.value;
      refreshUsers();
    }
    if (event.target.id === 'lesson-course-filter') {
      const value = event.target.value;
      const items = value === 'all' ? state.lessons : state.lessons.filter(item => item.courseId === Number(value));
      document.getElementById('lesson-table-body').innerHTML = lessonTableRows(items);
    }
    if (event.target.id === 'assignment-course-filter') {
      const value = event.target.value;
      const items = value === 'all' ? state.assignments : state.assignments.filter(item => item.courseId === Number(value));
      document.getElementById('teacher-assignment-body').innerHTML = teacherAssignmentRows(items);
    }
    if (event.target.id === 'query-sample' && event.target.value) {
      const input = document.getElementById('sql-input');
      input.value = event.target.value;
      lastSql = event.target.value;
      refreshSqlResult();
      event.target.value = '';
      toast('Đã tải câu truy vấn mẫu.');
    }
  });

  document.addEventListener('pointerdown', event => {
    const target = event.target.closest('.er-entity');
    if (!target) return;
    const entity = erEntities.find(item => item.id === target.dataset.entity);
    selectedEntity = entity.id;
    dragging = { id: entity.id, node: target, x: entity.x, y: entity.y };
    target.setPointerCapture?.(event.pointerId);
  });

  document.addEventListener('pointermove', event => {
    if (!dragging) return;
    const svg = document.getElementById('er-canvas');
    const point = svg.createSVGPoint();
    point.x = event.clientX; point.y = event.clientY;
    const local = point.matrixTransform(svg.getScreenCTM().inverse());
    const entity = erEntities.find(item => item.id === dragging.id);
    entity.x = Math.max(0, Math.min(636, local.x - 82));
    entity.y = Math.max(0, Math.min(350, local.y - 28));
    dragging.node.setAttribute('transform', `translate(${entity.x},${entity.y})`);
    updateErLines();
  });

  document.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = null;
    localStorage.setItem(ER_KEY, JSON.stringify(erEntities));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeModal();
      document.body.classList.remove('sidebar-open', 'mobile-menu-open');
      document.getElementById('notification-dropdown')?.classList.add('hidden');
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      document.querySelector('.topbar-search input')?.focus();
    }
    if (event.key === 'Enter' && event.target.matches('.course-card[role="button"]')) navigate(`course/${event.target.dataset.id}`);
  });

  window.addEventListener('hashchange', render);
  render();
})();
