"use client";

import { useEffect } from "react";
import FloatingChat from "./FloatingChat";
import styles from "./ChatWidgetPage.module.css";

function reportWidgetState(isOpen: boolean) {
  if (window.parent === window || !document.referrer) {
    return;
  }

  window.parent.postMessage(
    { type: "datalesson-chat-widget", open: isOpen },
    new URL(document.referrer).origin,
  );
}

export default function ChatWidgetPage() {
  useEffect(() => {
    document.documentElement.dataset.datalessonChatWidget = "true";
    document.body.dataset.datalessonChatWidget = "true";
    reportWidgetState(false);

    return () => {
      delete document.documentElement.dataset.datalessonChatWidget;
      delete document.body.dataset.datalessonChatWidget;
    };
  }, []);

  return (
    <div className={styles.page}>
      <FloatingChat onOpenChange={reportWidgetState} />
    </div>
  );
}
