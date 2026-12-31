export interface ChatSource {
  filename: string;
  excerpt: string;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
}

export interface RagDocument {
  id: string;
  filename: string;
  file_type: string;
  chunk_count?: number;
  status: string;
  created_at?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_RAG_API_URL?.trim().replace(/\/+$/, "");

function getServerErrorMessage(body: unknown): string | undefined {
  if (typeof body === "string") {
    return body.trim() || undefined;
  }

  if (!body || typeof body !== "object") {
    return undefined;
  }

  for (const key of ["detail", "message", "error"]) {
    const value = (body as Record<string, unknown>)[key];
    if (typeof value === "string" && value.trim()) {
      return value;
    }

    if (Array.isArray(value)) {
      const messages = value
        .map((item) => {
          if (typeof item === "string") {
            return item;
          }
          if (item && typeof item === "object" && "msg" in item) {
            const message = (item as { msg?: unknown }).msg;
            return typeof message === "string" ? message : undefined;
          }
          return undefined;
        })
        .filter((message): message is string => Boolean(message));

      if (messages.length) {
        return messages.join("; ");
      }
    }
  }

  return undefined;
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("Thiếu cấu hình NEXT_PUBLIC_RAG_API_URL.");
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, init);
  } catch {
    throw new Error(
      "Không kết nối được RAG backend. Hãy kiểm tra dịch vụ Render và cấu hình CORS.",
    );
  }

  if (!response.ok) {
    const body = await response.text();
    let parsedBody: unknown = body;

    try {
      parsedBody = JSON.parse(body);
    } catch {
      // Keep plain-text server errors as-is.
    }

    throw new Error(
      getServerErrorMessage(parsedBody) ??
        `Yêu cầu đến RAG backend thất bại (mã ${response.status}).`,
    );
  }

  return (await response.json()) as T;
}

export async function askChatbot(question: string): Promise<ChatResponse> {
  const result: unknown = await requestJson("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (
    !result ||
    typeof result !== "object" ||
    !("answer" in result) ||
    typeof result.answer !== "string" ||
    !("sources" in result) ||
    !Array.isArray(result.sources) ||
    result.sources.some(
      (source) =>
        !source ||
        typeof source !== "object" ||
        !("filename" in source) ||
        typeof source.filename !== "string" ||
        !("excerpt" in source) ||
        typeof source.excerpt !== "string",
    )
  ) {
    throw new Error("Backend trả về dữ liệu chat không hợp lệ.");
  }

  return result as ChatResponse;
}

export async function uploadDocument(file: File): Promise<RagDocument> {
  const formData = new FormData();
  formData.append("file", file);

  const result = await requestJson<{ document_id: string; status: string }>(
    "/api/upload",
    {
      method: "POST",
      body: formData,
    },
  );
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

  return {
    id: result.document_id,
    filename: file.name,
    file_type: extension,
    status: result.status,
  };
}

export function fetchDocuments(): Promise<RagDocument[]> {
  return requestJson<RagDocument[]>("/api/documents");
}

export async function deleteDocument(id: string): Promise<void> {
  await requestJson<{ document_id: string; status: string }>(
    `/api/documents/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );
}
