import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import AppHeader from "../components/layout/AppHeader";
import FloatingChat from "../components/rag-chat/FloatingChat";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quản lý AI học tập | DataLesson",
  description: "Theo dõi AI học tập và quản lý kho giáo trình của DataLesson.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            const savedTheme = localStorage.getItem("datalesson-theme");
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            document.documentElement.dataset.theme =
              savedTheme === "dark" || savedTheme === "light"
                ? savedTheme
                : prefersDark ? "dark" : "light";
          })();`}
        </Script>
      </head>
      <body>
        <AppHeader />
        {children}
        <FloatingChat />
      </body>
    </html>
  );
}
