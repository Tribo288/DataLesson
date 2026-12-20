(() => {
  const preferenceKey = "datalesson-theme";
  const savedTheme = localStorage.getItem(preferenceKey);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    toggleButton.textContent = theme === "dark" ? "☀️" : "🌙";
    toggleButton.setAttribute(
      "aria-label",
      theme === "dark" ? "Bật giao diện sáng" : "Bật giao diện tối"
    );
    toggleButton.title =
      theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối";
  }

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "datalesson-theme-toggle";
  toggleButton.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem(preferenceKey, nextTheme);
    applyTheme(nextTheme);
  });

  const style = document.createElement("style");
  style.textContent = `
    html[data-theme="dark"] {
      color-scheme: dark;
    }

    html[data-theme="dark"] body {
      background-color: #0f172a !important;
      color: #e2e8f0;
    }

    html[data-theme="dark"] .bg-white {
      background-color: #1e293b !important;
    }

    html[data-theme="dark"] .bg-gray-100 {
      background-color: #0f172a !important;
    }

    html[data-theme="dark"] .bg-\\[\\#e8f0fd\\] {
      background-color: #1e293b !important;
    }

    html[data-theme="dark"] .text-gray-900,
    html[data-theme="dark"] .text-gray-800,
    html[data-theme="dark"] .text-gray-700,
    html[data-theme="dark"] .text-gray-600,
    html[data-theme="dark"] .text-gray-500,
    html[data-theme="dark"] .text-\\[\\#263e5e\\] {
      color: #e2e8f0 !important;
    }

    html[data-theme="dark"] .border-gray-300,
    html[data-theme="dark"] .border-t {
      border-color: #475569 !important;
    }

    html[data-theme="dark"] input {
      color: #f8fafc !important;
    }

    .datalesson-theme-toggle {
      position: fixed;
      z-index: 1000;
      top: 1rem;
      right: 1rem;
      display: grid;
      width: 2.75rem;
      height: 2.75rem;
      place-items: center;
      border: 1px solid #cbd5e1;
      border-radius: 9999px;
      background: #fff;
      color: #0f172a;
      font-size: 1.25rem;
      cursor: pointer;
      box-shadow: 0 2px 8px rgb(15 23 42 / 12%);
    }

    html[data-theme="dark"] .datalesson-theme-toggle {
      border-color: #475569;
      background: #1e293b;
      color: #f8fafc;
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(toggleButton);

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));
})();