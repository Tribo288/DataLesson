(function () {
  const h = React.createElement;
  const acceptedExtensions = new Set(["pdf", "docx"]);

  function getApiBaseUrl() {
    const value = document
      .querySelector('meta[name="datalesson-rag-api-url"]')
      ?.getAttribute("content")
      ?.trim();

    if (!value) {
      throw new Error("Chưa cấu hình URL RAG API cho trang giảng viên.");
    }

    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error("URL RAG API không hợp lệ.");
    }

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("URL RAG API không hợp lệ.");
    }

    return url.href.replace(/\/+$/, "");
  }

  function getServerError(body) {
    if (typeof body === "string") {
      return body.trim();
    }

    if (!body || typeof body !== "object") {
      return "";
    }

    for (const key of ["detail", "message", "error"]) {
      const value = body[key];
      if (typeof value === "string" && value.trim()) {
        return value;
      }

      if (Array.isArray(value)) {
        const messages = value
          .map((item) => {
            if (typeof item === "string") return item;
            return item && typeof item.msg === "string" ? item.msg : "";
          })
          .filter(Boolean);
        if (messages.length) return messages.join("; ");
      }
    }

    return "";
  }

  async function request(path, options) {
    const baseUrl = getApiBaseUrl();
    let response;
    try {
      response = await fetch(`${baseUrl}${path}`, options);
    } catch {
      throw new Error(
        "Không kết nối được RAG backend. Hãy kiểm tra dịch vụ và cấu hình CORS.",
      );
    }

    const text = await response.text();
    let body;
    try {
      body = text ? JSON.parse(text) : null;
    } catch {
      if (response.ok) {
        throw new Error("RAG backend trả về dữ liệu không hợp lệ.");
      }
      body = text;
    }

    if (!response.ok) {
      throw new Error(
        getServerError(body) ||
          `Yêu cầu đến RAG backend thất bại (mã ${response.status}).`,
      );
    }

    return body;
  }

  async function fetchDocuments() {
    const result = await request("/api/documents");
    if (
      !Array.isArray(result) ||
      result.some(
        (item) =>
          !item ||
          typeof item.id !== "string" ||
          typeof item.filename !== "string" ||
          typeof item.file_type !== "string" ||
          typeof item.status !== "string",
      )
    ) {
      throw new Error("RAG backend trả về danh sách tài liệu không hợp lệ.");
    }
    return result;
  }

  function getStatus(status) {
    switch (status) {
      case "ready":
      case "completed":
        return { label: "Sẵn sàng", className: "tdoc-status-ready" };
      case "processing":
      case "pending":
        return { label: "Đang xử lý", className: "tdoc-status-processing" };
      case "failed":
        return { label: "Thất bại", className: "tdoc-status-failed" };
      default:
        return { label: status, className: "tdoc-status-unknown" };
    }
  }

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? "—"
      : date.toLocaleDateString("vi-VN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
  }

  function DocumentsManager() {
    const [documents, setDocuments] = React.useState([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState("");
    const [file, setFile] = React.useState(null);
    const [isDragging, setIsDragging] = React.useState(false);
    const [isUploading, setIsUploading] = React.useState(false);
    const [successMessage, setSuccessMessage] = React.useState("");
    const [deletingId, setDeletingId] = React.useState(null);
    const inputRef = React.useRef(null);

    const refreshDocuments = React.useCallback(async function () {
      setIsLoading(true);
      setError("");
      try {
        setDocuments(await fetchDocuments());
        return true;
      } catch (requestError) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Không thể tải danh sách tài liệu.",
        );
        return false;
      } finally {
        setIsLoading(false);
      }
    }, []);

    React.useEffect(() => {
      void refreshDocuments();
    }, [refreshDocuments]);

    const hasProcessingDocuments = documents.some(
      (item) => item.status === "processing" || item.status === "pending",
    );
    React.useEffect(() => {
      if (!hasProcessingDocuments) return undefined;
      const timeout = window.setTimeout(() => {
        void refreshDocuments();
      }, 4000);
      return () => window.clearTimeout(timeout);
    }, [documents, hasProcessingDocuments, refreshDocuments]);

    function chooseFile(nextFile) {
      if (!nextFile) return;
      const extension = nextFile.name.split(".").pop()?.toLowerCase() || "";
      if (!acceptedExtensions.has(extension)) {
        setFile(null);
        setSuccessMessage("");
        setError("Chỉ hỗ trợ file PDF hoặc DOCX.");
        return;
      }
      setError("");
      setSuccessMessage("");
      setFile(nextFile);
    }

    async function uploadFile() {
      if (!file || isUploading) return;

      setError("");
      setSuccessMessage("");
      setIsUploading(true);
      try {
        const formData = new FormData();
        formData.append("file", file);
        const result = await request("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (
          !result ||
          typeof result.document_id !== "string" ||
          result.status !== "processing"
        ) {
          throw new Error("RAG backend trả về trạng thái tải lên không hợp lệ.");
        }
        setFile(null);
        const refreshed = await refreshDocuments();
        setSuccessMessage(
          refreshed
            ? "Đã nhận file; đang phân tích và tạo embedding. Trạng thái sẽ tự cập nhật."
            : "Đã nhận file nhưng chưa làm mới được danh sách. Hãy thử làm mới.",
        );
      } catch (uploadError) {
        setError(
          uploadError instanceof Error
            ? uploadError.message
            : "Không tải được tài liệu.",
        );
      } finally {
        setIsUploading(false);
      }
    }

    async function deleteDocument(item) {
      if (
        deletingId ||
        !window.confirm(`Bạn có chắc muốn xóa "${item.filename}" không?`)
      ) {
        return;
      }

      setError("");
      setDeletingId(item.id);
      try {
        await request(`/api/documents/${encodeURIComponent(item.id)}`, {
          method: "DELETE",
        });
        await refreshDocuments();
      } catch (deleteError) {
        setError(
          deleteError instanceof Error
            ? deleteError.message
            : "Không xóa được tài liệu.",
        );
      } finally {
        setDeletingId(null);
      }
    }

    const readyCount = documents.filter(
      (item) => item.status === "ready" || item.status === "completed",
    ).length;
    const chunkCount = documents.reduce(
      (total, item) =>
        total + (typeof item.chunk_count === "number" ? item.chunk_count : 0),
      0,
    );

    return h(
      "section",
      { className: "teacher-docs", "aria-labelledby": "teacher-docs-title" },
      h(
        "header",
        { className: "teacher-docs-heading" },
        h(
          "div",
          null,
          h("span", { className: "teacher-docs-kicker" }, "KHO TRI THỨC · RAG"),
          h("h1", { id: "teacher-docs-title" }, "Kho tài liệu RAG"),
          h(
            "p",
            null,
            "Tải lên và quản lý tài liệu làm căn cứ để trợ lý AI trả lời sinh viên.",
          ),
        ),
        h(
          "button",
          {
            type: "button",
            className: "teacher-docs-refresh",
            onClick: () => void refreshDocuments(),
            disabled: isLoading,
          },
          h("i", { "data-lucide": "refresh-cw", "data-size": 15, "aria-hidden": "true" }),
          isLoading ? "Đang cập nhật..." : "Làm mới",
        ),
      ),
      error &&
        h(
          "div",
          { className: "teacher-docs-error", role: "alert" },
          h("span", null, error),
          h(
            "button",
            {
              type: "button",
              onClick: () => setError(""),
              "aria-label": "Đóng thông báo lỗi",
            },
            "×",
          ),
        ),
      h(
        "section",
        { className: "teacher-docs-metrics", "aria-label": "Tổng quan tài liệu" },
        [
          ["Tổng tài liệu", documents.length, "files"],
          ["Sẵn sàng tra cứu", readyCount, "circle-check"],
          ["Đoạn kiến thức", chunkCount, "layers-3"],
        ].map(([label, value, icon]) =>
          h(
            "article",
            { className: "teacher-docs-metric panel", key: label },
            h("span", { className: "teacher-docs-metric-icon" }, h("i", { "data-lucide": icon, "data-size": 17, "aria-hidden": "true" })),
            h("span", { className: "teacher-docs-metric-label" }, label),
            h("strong", null, value.toLocaleString("vi-VN")),
          ),
        ),
      ),
      h(
        "div",
        { className: "teacher-docs-grid" },
        h(
          "section",
          { className: "teacher-docs-card panel", "aria-labelledby": "teacher-docs-upload-title" },
          h(
            "header",
            { className: "teacher-docs-card-heading" },
            h("div", null,
              h("h2", { id: "teacher-docs-upload-title" }, "Thêm tài liệu"),
              h("p", null, "Tải PDF hoặc DOCX lên kho tri thức."),
            ),
          ),
          h(
            "div",
            {
              className: `teacher-docs-dropzone${isDragging ? " is-dragging" : ""}${isUploading ? " is-disabled" : ""}`,
              onDragEnter: (event) => {
                event.preventDefault();
                if (!isUploading) setIsDragging(true);
              },
              onDragOver: (event) => event.preventDefault(),
              onDragLeave: (event) => {
                const target = event.relatedTarget;
                if (!(target instanceof Node) || !event.currentTarget.contains(target)) {
                  setIsDragging(false);
                }
              },
              onDrop: (event) => {
                event.preventDefault();
                setIsDragging(false);
                if (!isUploading) chooseFile(event.dataTransfer.files[0]);
              },
              "aria-disabled": isUploading,
            },
            h("input", {
              ref: inputRef,
              className: "teacher-docs-file-input",
              type: "file",
              accept: ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
              onChange: (event) => {
                chooseFile(event.target.files[0]);
                event.target.value = "";
              },
              disabled: isUploading,
              "aria-label": "Chọn file PDF hoặc DOCX",
            }),
            h("span", { className: "teacher-docs-upload-icon", "aria-hidden": "true" }, "↑"),
            h("strong", null, "Kéo thả tài liệu vào đây"),
            h("span", { className: "teacher-docs-or" }, "hoặc"),
            h(
              "button",
              {
                type: "button",
                className: "teacher-docs-choose",
                onClick: () => inputRef.current?.click(),
                disabled: isUploading,
              },
              "Chọn file",
            ),
            h("small", null, "PDF hoặc DOCX"),
          ),
          file &&
            h(
              "div",
              { className: "teacher-docs-selected" },
              h("span", { className: "teacher-docs-file-mark" }, file.name.split(".").pop().toUpperCase()),
              h("span", { className: "teacher-docs-file-name", title: file.name }, file.name),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setFile(null),
                  disabled: isUploading,
                  "aria-label": "Bỏ file đã chọn",
                },
                "×",
              ),
            ),
          h(
            "div",
            { className: "teacher-docs-upload-actions" },
            h("p", null, "Tài liệu sẽ được phân tích và tạo embedding trước khi sẵn sàng."),
            h(
              "button",
              {
                type: "button",
                className: "teacher-docs-upload",
                onClick: () => void uploadFile(),
                disabled: !file || isUploading,
              },
              isUploading && h("span", { className: "teacher-docs-spinner", "aria-hidden": "true" }),
              isUploading ? "Đang xử lý..." : "Tải lên",
            ),
          ),
          successMessage && h("p", { className: "teacher-docs-success", role: "status" }, successMessage),
        ),
        h(
          "section",
          { className: "teacher-docs-card teacher-docs-table-card panel", "aria-labelledby": "teacher-docs-list-title" },
          h(
            "header",
            { className: "teacher-docs-card-heading" },
            h("div", null,
              h("h2", { id: "teacher-docs-list-title" }, "Tài liệu đã tải lên"),
              h("p", null, "Theo dõi trạng thái và quản lý tài liệu trong kho."),
            ),
            h("span", { className: "teacher-docs-count" }, `${documents.length} tài liệu`),
          ),
          isLoading && documents.length === 0
            ? h("div", { className: "teacher-docs-empty", role: "status" }, h("span", { className: "teacher-docs-spinner" }), "Đang tải danh sách tài liệu...")
            : documents.length === 0
              ? h("div", { className: "teacher-docs-empty" }, "Chưa có tài liệu. Tải file PDF hoặc DOCX lên để bắt đầu.")
              : h(
                  "div",
                  { className: "teacher-docs-table-wrap" },
                  h(
                    "table",
                    { className: "teacher-docs-table" },
                    h("thead", null,
                      h("tr", null,
                        h("th", { scope: "col" }, "Tên file"),
                        h("th", { scope: "col" }, "Định dạng"),
                        h("th", { scope: "col" }, "Số chunk"),
                        h("th", { scope: "col" }, "Trạng thái"),
                        h("th", { scope: "col" }, "Ngày tải lên"),
                        h("th", { scope: "col" }, h("span", { className: "teacher-docs-sr-only" }, "Thao tác")),
                      ),
                    ),
                    h(
                      "tbody",
                      null,
                      documents.map((item) => {
                        const status = getStatus(item.status);
                        return h(
                          "tr",
                          { key: item.id },
                          h("td", { className: "teacher-docs-filename", title: item.filename }, item.filename),
                          h("td", null, h("span", { className: "teacher-docs-format" }, item.file_type.toUpperCase())),
                          h("td", null, typeof item.chunk_count === "number" ? item.chunk_count.toLocaleString("vi-VN") : "—"),
                          h("td", null, h("span", { className: `teacher-docs-status ${status.className}` }, h("i", { "aria-hidden": "true" }), status.label)),
                          h("td", { className: "teacher-docs-date" }, formatDate(item.created_at)),
                          h(
                            "td",
                            { className: "teacher-docs-action" },
                            h(
                              "button",
                              {
                                type: "button",
                                onClick: () => void deleteDocument(item),
                                disabled: isLoading || deletingId !== null,
                                "aria-label": `Xóa ${item.filename}`,
                              },
                              deletingId === item.id ? "Đang xóa..." : "Xóa",
                            ),
                          ),
                        );
                      }),
                    ),
                  ),
                ),
        ),
      ),
    );
  }

  window.TeacherDocumentsManager = DocumentsManager;
})();
