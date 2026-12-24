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
          "grid h-11 w-11 place-items-center rounded-lg border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#176b5b] darkmode-toggle",
      },
      React.createElement(
        "svg",
        {
          "aria-hidden": "true",
          className: "h-5 w-5",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        isDark
          ? React.createElement(React.Fragment, null,
              React.createElement("circle", { cx: 12, cy: 12, r: 4 }),
              React.createElement("path", { d: "M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" })
            )
          : React.createElement("path", {
              d: "M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z",
            })
      )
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
      background-color: #0f172a !important;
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

    html[data-theme="dark"] .login-form-panel {
      background-color: #1e293b !important;
    }

    html[data-theme="dark"] .login-heading,
    html[data-theme="dark"] .login-label,
    html[data-theme="dark"] .login-muted {
      color: #e2e8f0 !important;
    }

    html[data-theme="dark"] .login-input {
      border-color: #475569 !important;
      background-color: #0f172a !important;
      color: #f8fafc !important;
    }

    html[data-theme="dark"] .login-input:focus {
      border-color: #5eead4 !important;
      --tw-ring-color: rgb(94 234 212 / 0.25);
    }

    html[data-theme="dark"] .login-link {
      color: #5eead4 !important;
    }

    html[data-theme="dark"] .login-link:hover {
      color: #99f6e4 !important;
    }

    html[data-theme="dark"] .login-message {
      border-color: #475569;
      background-color: #0f172a;
      color: #e2e8f0;
    }

    html[data-theme="dark"] .login-form-panel button[type="submit"] {
      background-color: #0f766e;
    }

    html[data-theme="dark"] .login-form-panel button[type="submit"]:hover {
      background-color: #115e59;
    }
  `;
  document.head.appendChild(style);
})();
