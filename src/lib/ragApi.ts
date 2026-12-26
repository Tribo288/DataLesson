export interface RagDocument {
  id: string;
  filename: string;
  file_type: string;
  chunk_count?: number;
  status: string;
  created_at?: string;
}

export interface ChatSource {
  filename: string;
  excerpt: string;
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_RAG_API_URL?.trim().replace(/\/+$/, "");

function getApiUrl(path: string): string {
  if (!API_BASE_URL) {
    throw new Error("Thiếu cấu hình NEXT_PUBLIC_RAG_API_URL.");
  }

  return `${API_BASE_URL}${path}`;
}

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
  const response = await fetch(getApiUrl(path), init);

  if (!response.ok) {
    const body = await response.text();
    let parsedBody: unknown = body;

    try {
      parsedBody = JSON.parse(body);
    } catch {
      // Keep plain-text server errors as-is.
    }

    const message = getServerErrorMessage(parsedBody);
    throw new Error(message ?? `Yêu cầu thất bại (${response.status}).`);
  }

  return (await response.json()) as T;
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
  await requestJson<unknown>(`/api/documents/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function askChatbot(question: string): Promise<ChatResponse> {
  return requestJson<ChatResponse>("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });
}
