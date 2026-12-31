import type { Metadata } from "next";
import type { ReactNode } from "react";
import FloatingChat from "../components/rag-chat/FloatingChat";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trợ lý học tập | DataLesson",
  description: "Hỏi đáp dựa trên tài liệu học tập của DataLesson.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        {children}
        <FloatingChat />
      </body>
    </html>
  );
}
