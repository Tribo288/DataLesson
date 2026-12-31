"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./AppHeader.module.css";

export default function AppHeader() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme() {
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("datalesson-theme", nextTheme);
    setIsDark(nextTheme === "dark");
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link
          className={styles.brand}
          href="/"
          aria-label="DataLesson, trang quản lý AI"
        >
          <span className={styles.brandMark} aria-hidden="true">
            <img src="/favicon.ico" alt="" />
          </span>
          <span className={styles.brandCopy}>
            <strong>DataLesson</strong>
            <small>Trung tâm AI học tập</small>
          </span>
        </Link>

        <nav className={styles.navigation} aria-label="Điều hướng chính">
          <Link
            className={`${styles.navLink} ${
              pathname === "/" ? styles.active : ""
            }`}
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Quản lý AI
          </Link>
          <Link
            className={`${styles.navLink} ${
              pathname === "/documents" ? styles.active : ""
            }`}
            href="/documents"
            aria-current={pathname === "/documents" ? "page" : undefined}
          >
            Giáo trình AI
          </Link>
        </nav>

        <div className={styles.actions}>
          <span className={styles.workspace}>
            <span aria-hidden="true" />
            Giảng viên
          </span>
          <button
            className={styles.themeButton}
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"
            }
            title={isDark ? "Giao diện sáng" : "Giao diện tối"}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
