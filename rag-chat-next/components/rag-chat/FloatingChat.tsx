"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { askChatbot, type ChatSource } from "../../lib/ragApi";
import ChatMessage from "./ChatMessage";
import styles from "./FloatingChat.module.css";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  isError?: boolean;
}

interface FloatingChatProps {
  onOpenChange?: (isOpen: boolean) => void;
}

export default function FloatingChat({
  onOpenChange,
}: FloatingChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content: "Xin chào! Bạn muốn tìm hiểu điều gì trong tài liệu?",
    },
  ]);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const messageList = messagesRef.current;
    if (!messageList) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    messageList.scrollTo({
      top: messageList.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [isLoading, isOpen, messages]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = question.trim();
    if (!text || isLoading) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", content: text },
    ]);
    setQuestion("");
    setIsLoading(true);

    try {
      const response = await askChatbot(text);
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content: response.answer,
          sources: response.sources,
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: nextId.current++,
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Không gửi được câu hỏi. Vui lòng thử lại.",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.root}>
      {!isOpen ? (
        <button
          type="button"
          className={styles.toggle}
          aria-label="Mở Mèo giáo sư"
          aria-expanded={false}
          onClick={() => {
            setIsOpen(true);
            onOpenChange?.(true);
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="25"
            height="25"
            fill="none"
          >
            <path
              d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5a7.5 7.5 0 1 1 17-3Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ) : (
        <section className={styles.panel} aria-label="Mèo giáo sư">
          <header className={styles.header}>
            <div className={styles.identity}>
              <span className={styles.mascotAvatar}>
                <img src="/mascot-wave.webp" alt="" />
              </span>
              <div>
                <h2 className={styles.title}>Mèo giáo sư</h2>
                <p className={styles.subtitle}>Hỏi đáp theo tài liệu</p>
              </div>
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label="Thu nhỏ khung chat"
              onClick={() => {
                setIsOpen(false);
                onOpenChange?.(false);
              }}
            >
              −
            </button>
          </header>

          <div
            className={styles.messages}
            ref={messagesRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                sources={message.sources}
                isError={message.isError}
              />
            ))}
            {isLoading && (
              <div className={styles.loading} role="status">
                <span className={styles.loadingDot} />
                Đang tìm trong tài liệu...
              </div>
            )}
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              className={styles.input}
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Nhập câu hỏi của bạn..."
              aria-label="Câu hỏi"
              autoComplete="off"
              disabled={isLoading}
            />
            <button
              className={styles.send}
              type="submit"
              disabled={isLoading || !question.trim()}
            >
              {isLoading ? "..." : "Gửi"}
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
