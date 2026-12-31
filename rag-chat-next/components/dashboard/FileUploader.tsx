"use client";

import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { uploadDocument } from "../../lib/ragApi";
import styles from "./FileUploader.module.css";

interface FileUploaderProps {
  onUploadSuccess: () => void | Promise<void>;
  onError: (message: string) => void;
  onClearError: () => void;
}

const ACCEPTED_EXTENSIONS = new Set(["pdf", "docx"]);

export default function FileUploader({
  onUploadSuccess,
  onError,
  onClearError,
}: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function chooseFile(nextFile?: File) {
    if (!nextFile) {
      return;
    }

    const extension = nextFile.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ACCEPTED_EXTENSIONS.has(extension)) {
      const message = "Chỉ hỗ trợ file PDF hoặc DOCX.";
      setFile(null);
      setSuccessMessage("");
      onError(message);
      return;
    }

    onClearError();
    setSuccessMessage("");
    setFile(nextFile);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    chooseFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    if (!isUploading) {
      chooseFile(event.dataTransfer.files[0]);
    }
  }

  async function handleUpload() {
    if (!file || isUploading) {
      return;
    }

    onClearError();
    setSuccessMessage("");
    setIsUploading(true);
    try {
      await uploadDocument(file);
      setFile(null);
      setSuccessMessage("Tải lên và xử lý tài liệu thành công.");
      await onUploadSuccess();
    } catch (error) {
      onError(
        error instanceof Error ? error.message : "Không tải được tài liệu.",
      );
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <section className={styles.card} aria-labelledby="file-uploader-title">
      <div className={styles.heading}>
        <div>
          <h2 id="file-uploader-title" className={styles.title}>
            Thêm tài liệu
          </h2>
          <p className={styles.description}>
            Tải PDF hoặc DOCX lên để thêm vào kho tri thức.
          </p>
        </div>
      </div>

      <div
        className={`${styles.dropzone} ${isDragging ? styles.dragging : ""} ${
          isUploading ? styles.disabled : ""
        }`}
        onDragEnter={(event) => {
          event.preventDefault();
          if (!isUploading) {
            setIsDragging(true);
          }
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          const target = event.relatedTarget;
          if (!(target instanceof Node) || !event.currentTarget.contains(target)) {
            setIsDragging(false);
          }
        }}
        onDrop={handleDrop}
        aria-disabled={isUploading}
      >
        <input
          ref={inputRef}
          className={styles.fileInput}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
          disabled={isUploading}
          aria-label="Chọn file PDF hoặc DOCX"
        />
        <div className={styles.dropIcon} aria-hidden="true">
          ↑
        </div>
        <p className={styles.dropTitle}>Kéo thả tài liệu vào đây</p>
        <p className={styles.dropDescription}>hoặc</p>
        <button
          className={styles.chooseButton}
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isUploading}
        >
          Chọn file
        </button>
        <p className={styles.fileTypes}>PDF hoặc DOCX</p>
      </div>

      {file && (
        <div className={styles.selectedFile}>
          <span className={styles.fileMark} aria-hidden="true">
            {file.name.split(".").pop()?.toUpperCase()}
          </span>
          <span className={styles.fileName} title={file.name}>
            {file.name}
          </span>
          <button
            type="button"
            className={styles.removeFile}
            onClick={() => setFile(null)}
            disabled={isUploading}
            aria-label="Bỏ file đã chọn"
          >
            ×
          </button>
        </div>
      )}

      <div className={styles.actions}>
        <p className={styles.processingNote}>
          File sẽ được phân tích và tạo embedding trước khi sẵn sàng.
        </p>
        <button
          className={styles.uploadButton}
          type="button"
          onClick={handleUpload}
          disabled={!file || isUploading}
        >
          {isUploading && <span className={styles.spinner} aria-hidden="true" />}
          {isUploading ? "Đang xử lý..." : "Tải lên"}
        </button>
      </div>

      {successMessage && (
        <p className={styles.success} role="status">
          {successMessage}
        </p>
      )}
    </section>
  );
}
