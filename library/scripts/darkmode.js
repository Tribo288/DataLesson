(() => {
  const preferenceKey = "datalesson-theme";
  const savedTheme = localStorage.getItem(preferenceKey);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme, savePreference = false) {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    window.requestAnimationFrame(() => {
      const pageColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-page")
        .trim();
      if (themeColor && pageColor) themeColor.content = pageColor;
    });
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
          "grid h-11 w-11 place-items-center rounded-lg border transition focus:outline-none focus:ring-2 darkmode-toggle theme-toggle",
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

})();
