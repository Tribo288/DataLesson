(() => {
  const preferenceKey = "datalesson-theme";
  const savedTheme = localStorage.getItem(preferenceKey);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme, savePreference = false) {
    document.documentElement.dataset.theme = theme;
    if (savePreference) {
      localStorage.setItem(preferenceKey, theme);
    }
  }

  applyTheme(initialTheme);

  window.DataLessonTheme = {
    getTheme: () => document.documentElement.dataset.theme,
    toggle: () => {
      const nextTheme =
        document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(nextTheme, true);
      window.dispatchEvent(
        new CustomEvent("datalesson-theme-change", { detail: nextTheme })
      );
      return nextTheme;
    },
  };

  window.DataLessonThemeToggle = function DataLessonThemeToggle() {
    const [theme, setTheme] = React.useState(initialTheme);
    const isDark = theme === "dark";

    React.useEffect(() => {
      const handleThemeChange = (event) => setTheme(event.detail);
      window.addEventListener("datalesson-theme-change", handleThemeChange);
      return () =>
        window.removeEventListener("datalesson-theme-change", handleThemeChange);
    }, []);

    return React.createElement(
      "button",
      {
        type: "button",
        onClick: () => setTheme(window.DataLessonTheme.toggle()),
        "aria-label": isDark ? "Bật giao diện sáng" : "Bật giao diện tối",
        title: isDark
          ? "Chuyển sang giao diện sáng"
          : "Chuyển sang giao diện tối",
        className:
          "grid h-10 w-10 place-items-center rounded-lg border border-gray-300 bg-white text-xl text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 darkmode-toggle",
      },
      isDark ? "☀️" : "🌙"
    );
  };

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

    html[data-theme="dark"] .darkmode-toggle {
      border-color: #475569;
      background: #1e293b;
      color: #f8fafc;
    }
  `;
  document.head.appendChild(style);
})();