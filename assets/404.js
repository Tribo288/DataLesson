const catQuotes = [
  'Meo~ Trang này trốn mất tiêu rồi!',
  'Ơ kìa, mình cũng đang tìm giúp bạn nè...',
  'Database ngủ quên mất rồi, chờ tí nhé!',
  'Lỗi 404 nhưng độ dễ thương là 100%!',
  'Thử bấm nút Về Trang Chủ đi bạn ơi~',
  'Đường link này hình như đi mua trà sữa rồi!'
];

let lastQuoteIndex = -1;
let speechTimer = null;
let toastTimer = null;

// Báo nhắc nếu chưa bỏ ảnh vào /assets/meo-404.png
const catImg = document.getElementById('catImage');
const imgFallback = document.getElementById('imgFallback');

function showFallback() {
  if (catImg) catImg.classList.add('hidden');
  if (imgFallback) imgFallback.classList.remove('hidden');
}

if (catImg) {
  catImg.addEventListener('error', showFallback);
  if (catImg.complete && catImg.naturalWidth === 0) {
    showFallback();
  }
}

function pokeCat() {
  const stage = document.getElementById('stickerStage');
  const speech = document.getElementById('catSpeech');

  stage.classList.remove('animate-pop');
  void stage.offsetWidth;
  stage.classList.add('animate-pop');

  let idx;
  do {
    idx = Math.floor(Math.random() * catQuotes.length);
  } while (idx === lastQuoteIndex);
  lastQuoteIndex = idx;

  speech.textContent = catQuotes[idx];
  speech.classList.remove('opacity-0', 'translate-y-2', 'pointer-events-none');

  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => {
    speech.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
  }, 3200);
}

function showToast(text, icon = '✨') {
  const toast = document.getElementById('toast');
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastText').textContent = text;

  toast.classList.remove('opacity-0', 'translate-y-12', 'pointer-events-none');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-12', 'pointer-events-none');
  }, 2800);
}

function handleSearch(e) {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim();
  if (!q) {
    showToast('Nhập từ khóa để chú mèo đi tìm giúp nha!', '🐾');
    document.getElementById('searchInput').focus();
    return;
  }
  // Thay dòng dưới bằng đường dẫn tìm kiếm thật của DataLesson nếu có
  showToast(`Đang tìm thử "${q}" (bản demo)...`, '🔍');
}

function goBack() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    showToast('Không có trang trước đó để quay lại!', '↩️');
  }
}

// Dark mode (đổi key 'theme-404' nếu muốn đồng bộ với ./library/scripts/darkmode.js)
function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  document.getElementById('themeIcon').textContent = dark ? '☀️' : '🌙';
}

function toggleTheme() {
  const isDark = !document.documentElement.classList.contains('dark');
  applyTheme(isDark);
  try {
    localStorage.setItem('theme-404', isDark ? 'dark' : 'light');
  } catch (_) {}
  showToast(isDark ? 'Đã bật chế độ tối dịu mắt!' : 'Đã bật chế độ sáng pastel!', isDark ? '🌙' : '☀️');
}

try {
  if (localStorage.getItem('theme-404') === 'dark') applyTheme(true);
} catch (_) {}
// Bấm Escape để xóa ô tìm kiếm và ẩn bóng thoại / toast
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const searchInput = document.getElementById('searchInput');
  const speech = document.getElementById('catSpeech');
  const toast = document.getElementById('toast');

  if (searchInput) {
    searchInput.value = '';
    searchInput.blur();
  }
  if (speech) {
    clearTimeout(speechTimer);
    speech.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
  }
  if (toast) {
    clearTimeout(toastTimer);
    toast.classList.add('opacity-0', 'translate-y-12', 'pointer-events-none');
  }
});
const pathEl = document.getElementById('currentPath');
if (pathEl) {
  pathEl.textContent = window.location.pathname;
}