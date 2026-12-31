"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import FileUploader from "../../components/dashboard/FileUploader";
import DocumentTable from "../../components/dashboard/DocumentTable";
import { fetchDocuments, type RagDocument } from "../../lib/ragApi";
import styles from "./page.module.css";

function errorText(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Không thể kết nối RAG backend.";
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<RagDocument[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const refreshDocuments = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      setDocuments(await fetchDocuments());
    } catch (requestError) {
      setError(errorText(requestError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshDocuments();
  }, [refreshDocuments]);

  const totals = useMemo(
    () => ({
      ready: documents.filter(
        (document) =>
          document.status === "ready" || document.status === "completed",
      ).length,
      chunks: documents.reduce(
        (total, document) => total + (document.chunk_count ?? 0),
        0,
      ),
    }),
    [documents],
  );

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headingCopy}>
            <p className={styles.kicker}>KHO TRI THỨC · RAG</p>
            <h1 className={styles.title}>Giáo trình AI</h1>
            <p className={styles.subtitle}>
              Quản lý tài liệu làm căn cứ để trợ lý AI trả lời câu hỏi của sinh
              viên.
            </p>
          </div>
          <button
            type="button"
            className={styles.refreshButton}
            onClick={() => void refreshDocuments()}
            disabled={isLoading}
          >
            <svg
              className={isLoading ? styles.refreshing : ""}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path d="M20 7v5h-5M4 17v-5h5" />
              <path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3" />
            </svg>
            {isLoading ? "Đang cập nhật..." : "Làm mới"}
          </button>
        </header>

        <section className={styles.metrics} aria-label="Tổng quan giáo trình">
          <article className={styles.metric}>
            <span className={styles.metricIcon} data-tone="teal" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z" />
                <path d="M5 17.5A2.5 2.5 0 0 1 7.5 15H20M9 6h7M9 10h7" />
              </svg>
            </span>
            <span className={styles.metricLabel}>Tổng tài liệu</span>
            <strong className={styles.metricValue}>{documents.length}</strong>
          </article>
          <article className={styles.metric}>
            <span className={styles.metricIcon} data-tone="green" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="m5 12 4 4L19 6" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </span>
            <span className={styles.metricLabel}>Sẵn sàng tra cứu</span>
            <strong className={styles.metricValue}>{totals.ready}</strong>
          </article>
          <article className={styles.metric}>
            <span className={styles.metricIcon} data-tone="orange" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 5.5h14v13H5zM8 9h8M8 12h8M8 15h5" />
              </svg>
            </span>
            <span className={styles.metricLabel}>Đoạn kiến thức</span>
            <strong className={styles.metricValue}>{totals.chunks}</strong>
          </article>
        </section>

        {error && (
          <div className={styles.error} role="alert">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Đóng thông báo lỗi"
            >
              ×
            </button>
          </div>
        )}

        <div className={styles.sections}>
          <FileUploader
            onUploadSuccess={refreshDocuments}
            onError={setError}
            onClearError={() => setError("")}
          />
          <DocumentTable
            documents={documents}
            isLoading={isLoading}
            onDeleteSuccess={refreshDocuments}
            onError={setError}
            onClearError={() => setError("")}
          />
        </div>
      </div>
    </main>
  );
}
