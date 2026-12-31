"use client";

import type { ChatSource } from "../../lib/ragApi";
import styles from "./ChatMessage.module.css";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  isError?: boolean;
}

export default function ChatMessage({
  role,
  content,
  sources = [],
  isError = false,
}: ChatMessageProps) {
  return (
    <article
      className={`${styles.message} ${
        role === "user" ? styles.user : styles.assistant
      }`}
    >
      <div className={`${styles.bubble} ${isError ? styles.error : ""}`}>
        <p className={styles.content}>{content}</p>
      </div>
      {role === "assistant" && sources.length > 0 && (
        <div className={styles.sources} aria-label="Tài liệu tham khảo">
          {sources.map((source, index) => (
            <span className={styles.source} key={`${source.filename}-${index}`}>
              {source.filename}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
