"use client";

import { createElement, type ReactNode } from "react";
import Script from "next/script";
import AppHeader from "./AppHeader";

export default function AppChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <AppHeader />
      {children}
      <Script
        src={
          process.env.NEXT_PUBLIC_CHAT_WIDGET_SCRIPT_URL ||
          "https://tludatalesson.site/library/scripts/chat-widget.js"
        }
        strategy="afterInteractive"
      />
      {createElement("datalesson-chat", {
        "api-url": process.env.NEXT_PUBLIC_RAG_API_URL ?? "",
      })}
    </>
  );
}
