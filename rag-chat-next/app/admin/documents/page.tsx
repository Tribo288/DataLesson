"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import FileUploader from "../../../components/dashboard/FileUploader";
import DocumentTable from "../../../components/dashboard/DocumentTable";
import { fetchDocuments, type RagDocument } from "../../../lib/ragApi";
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
          <div>
            <p className={styles.kicker}>DataLesson · Quản trị</p>
            <h1 className={styles.title}>Thư viện tài liệu</h1>
            <p className={styles.subtitle}>
              Tải học liệu lên và theo dõi quá trình đưa tài liệu vào trợ lý RAG.
            </p>
          </div>
          <button
            type="button"
            className={styles.refreshButton}
            onClick={() => void refreshDocuments()}
            disabled={isLoading}
          >
            <span
              className={isLoading ? styles.refreshing : ""}
              aria-hidden="true"
            >
              ↻
            </span>
            {isLoading ? "Đang làm mới..." : "Refresh"}
          </button>
        </header>

        <section className={styles.metrics} aria-label="Tổng quan tài liệu">
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Tổng tài liệu</span>
            <strong className={styles.metricValue}>{documents.length}</strong>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Sẵn sàng</span>
            <strong className={styles.metricValue}>{totals.ready}</strong>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Tổng chunks</span>
            <strong className={styles.metricValue}>{totals.chunks}</strong>
          </div>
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
