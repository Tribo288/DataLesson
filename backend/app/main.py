import logging
import traceback

from fastapi import BackgroundTasks, FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from .config import FRONTEND_URL, supabase_client
from .embedder import generate_answer, save_chunks_to_db, search_similar_chunks
from .models import ChatRequest, ChatResponse, DocumentItem
from .parser import parse_file
from .chunker import chunk_text


app = FastAPI(title="DataLesson RAG Backend")
logger = logging.getLogger(__name__)

frontend_origins = [
    origin.strip().rstrip("/")
    for origin in FRONTEND_URL.split(",")
    if origin.strip()
]
allowed_origins = list(dict.fromkeys([*frontend_origins, "http://localhost:3000"]))
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://datalesson.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _mark_document_failed(document_id: str) -> None:
    cleanup_error: Exception | None = None
    try:
        supabase_client.table("document_chunks").delete().eq(
            "document_id",
            document_id,
        ).execute()
    except Exception as error:
        cleanup_error = error

    try:
        supabase_client.table("documents").update(
            {"status": "failed"}
        ).eq("id", document_id).execute()
    except Exception as status_error:
        if cleanup_error:
            raise RuntimeError(
                f"Không xóa được chunk: {cleanup_error}; "
                f"không cập nhật được trạng thái failed: {status_error}"
            ) from status_error
        raise

    if cleanup_error:
        raise RuntimeError(
            f"Không xóa được chunk của tài liệu lỗi: {cleanup_error}"
        ) from cleanup_error


def _process_uploaded_document(
    document_id: str,
    filename: str,
    file_bytes: bytes,
) -> None:
    try:
        text = parse_file(file_bytes, filename)
        chunks = chunk_text(text)
        chunk_count = save_chunks_to_db(document_id, filename, chunks)
        supabase_client.table("documents").update(
            {
                "chunk_count": chunk_count,
                "status": "ready",
            }
        ).eq("id", document_id).execute()
    except Exception:
        traceback.print_exc()
        logger.error(
            "Xử lý tài liệu thất bại (id=%s, file=%s).",
            document_id,
            filename,
        )
        try:
            _mark_document_failed(document_id)
        except Exception:
            traceback.print_exc()
            logger.error(
                "Không thể dọn dữ liệu của tài liệu lỗi (id=%s).",
                document_id,
            )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/api/upload", status_code=202)
async def upload(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
) -> dict[str, str]:
    filename = file.filename or ""
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    if extension not in {"pdf", "docx"}:
        raise HTTPException(
            status_code=400,
            detail="Chỉ hỗ trợ file .pdf hoặc .docx.",
        )

    document_id: str | None = None
    try:
        insert_response = supabase_client.table("documents").insert(
            {
                "title": filename,
                "file_path": filename,
                "filename": filename,
                "file_type": extension,
                "chunk_count": 0,
                "status": "processing",
            }
        ).execute()

        inserted = insert_response.data or []
        if not inserted:
            raise RuntimeError("Không tạo được record tài liệu.")

        document_id = str(inserted[0]["id"])
        file_bytes = await file.read()
        background_tasks.add_task(
            _process_uploaded_document,
            document_id,
            filename,
            file_bytes,
        )
        return {"document_id": document_id, "status": "processing"}

    except Exception as error:
        if document_id:
            try:
                _mark_document_failed(document_id)
            except Exception as status_error:
                raise HTTPException(
                    status_code=500,
                    detail=f"{error}; không thể dọn dữ liệu tài liệu lỗi: {status_error}",
                ) from error

        raise HTTPException(status_code=500, detail=str(error)) from error


@app.get("/api/documents", response_model=list[DocumentItem])
def get_documents() -> list[dict]:
    response = supabase_client.table("documents").select("*").order(
        "created_at",
        desc=True,
    ).execute()
    return response.data or []


@app.delete("/api/documents/{doc_id}")
def delete_document(doc_id: str) -> dict[str, str]:
    response = supabase_client.table("documents").delete().eq(
        "id",
        doc_id,
    ).execute()

    if not response.data:
        raise HTTPException(
            status_code=404,
            detail="Không tìm thấy tài liệu.",
        )

    return {"document_id": doc_id, "status": "deleted"}


@app.post("/api/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    contexts = search_similar_chunks(request.question)
    answer = generate_answer(request.question, contexts)

    sources: list[dict] = []
    for context in contexts:
        metadata = context.get("metadata") or {}
        source = (
            context.get("filename")
            or context.get("file_name")
            or metadata.get("filename")
            or "Không rõ"
        )
        content = context.get("content") or context.get("chunk") or ""
        excerpt = " ".join(content.split())[:240]
        sources.append({"filename": source, "excerpt": excerpt})

    return ChatResponse(answer=answer, sources=sources)
