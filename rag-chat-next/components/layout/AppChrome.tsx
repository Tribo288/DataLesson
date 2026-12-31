"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import AppHeader from "./AppHeader";
import FloatingChat from "../rag-chat/FloatingChat";

export default function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isChatWidgetPage = pathname === "/chat-widget";

  return (
    <>
      {!isChatWidgetPage && <AppHeader />}
      {children}
      {!isChatWidgetPage && <FloatingChat />}
    </>
  );
}
