"use client";

import { useState } from "react";
import { deleteDocument, type RagDocument } from "../../lib/ragApi";
import styles from "./DocumentTable.module.css";

interface DocumentTableProps {
  documents: RagDocument[];
  isLoading: boolean;
  onDeleteSuccess: () => void | Promise<void>;
  onError: (message: string) => void;
  onClearError: () => void;
}

function getStatus(status: string): { label: string; className: string } {
  switch (status) {
    case "ready":
    case "completed":
      return { label: "Sẵn sàng", className: styles.statusReady };
    case "processing":
    case "pending":
      return { label: "Đang xử lý", className: styles.statusProcessing };
    case "failed":
      return { label: "Thất bại", className: styles.statusFailed };
    default:
      return { label: status, className: styles.statusUnknown };
  }
}

function formatDate(value?: string): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
}

export default function DocumentTable({
  documents,
  isLoading,
  onDeleteSuccess,
  onError,
  onClearError,
}: DocumentTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(document: RagDocument) {
    if (
      deletingId ||
      !window.confirm(`Bạn có chắc muốn xóa "${document.filename}" không?`)
    ) {
      return;
    }

    onClearError();
    setDeletingId(document.id);
    try {
      await deleteDocument(document.id);
      await onDeleteSuccess();
    } catch (error) {
      onError(
        error instanceof Error ? error.message : "Không xóa được tài liệu.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className={styles.card} aria-labelledby="document-table-title">
      <div className={styles.heading}>
        <div>
          <h2 id="document-table-title" className={styles.title}>
            Tài liệu đã tải lên
          </h2>
          <p className={styles.description}>
            Theo dõi trạng thái xử lý và quản lý tài liệu trong kho.
          </p>
        </div>
        <span className={styles.count}>{documents.length} tài liệu</span>
      </div>

      {isLoading && documents.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          Đang tải danh sách tài liệu...
        </div>
      ) : documents.length === 0 ? (
        <div className={styles.emptyState}>
          Chưa có tài liệu. Tải file PDF hoặc DOCX lên để bắt đầu.
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Tên file</th>
                <th scope="col">Định dạng</th>
                <th scope="col">Số chunk</th>
                <th scope="col">Trạng thái</th>
                <th scope="col">Ngày tải lên</th>
                <th scope="col">
                  <span className={styles.visuallyHidden}>Thao tác</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {documents.map((document) => {
                const status = getStatus(document.status);

                return (
                  <tr key={document.id}>
                    <td className={styles.filename} title={document.filename}>
                      {document.filename}
                    </td>
                    <td>
                      <span className={styles.format}>
                        {document.file_type.toUpperCase()}
                      </span>
                    </td>
                    <td>{document.chunk_count ?? "—"}</td>
                    <td>
                      <span className={`${styles.badge} ${status.className}`}>
                        <span className={styles.statusDot} aria-hidden="true" />
                        {status.label}
                      </span>
                    </td>
                    <td className={styles.date}>
                      {formatDate(document.created_at)}
                    </td>
                    <td className={styles.actionCell}>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => void handleDelete(document)}
                        disabled={isLoading || deletingId !== null}
                        aria-label={`Xóa ${document.filename}`}
                      >
                        {deletingId === document.id ? "Đang xóa..." : "Xóa"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
