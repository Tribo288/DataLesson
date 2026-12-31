import logging
import time

from google import genai
from google.genai import types

from .config import GEMINI_API_KEY, supabase_client
from .prompt import build_rag_prompt


EMBEDDING_MODEL = "gemini-embedding-001"
ANSWER_MODEL = "gemini-3.5-flash"
EMBEDDING_DIMENSIONS = 768
EMBEDDING_BATCH_SIZE = 10
DATABASE_INSERT_BATCH_SIZE = 50

logger = logging.getLogger(__name__)
gemini_client = genai.Client(api_key=GEMINI_API_KEY)


def _is_rate_limit_error(error: Exception) -> bool:
    status_code = getattr(error, "status_code", None)
    error_code = getattr(error, "code", None)
    if status_code == 429 or error_code == 429:
        return True

    error_details = f"{error_code} {error}".upper()
    return "429" in error_details or "RESOURCE_EXHAUSTED" in error_details


def _embedding_values(response: object) -> list[list[float]]:
    embeddings = getattr(response, "embeddings", None)
    if not embeddings:
        raise RuntimeError("Gemini không trả về embedding.")

    values = [getattr(item, "values", None) for item in embeddings]
    if any(not item for item in values):
        raise RuntimeError("Gemini trả về embedding không hợp lệ.")

    return values


def _create_embeddings_batch(
    texts: list[str],
    task_type: str,
) -> list[list[float]]:
    if not texts:
        return []

    for attempt in range(4):
        try:
            response = gemini_client.models.embed_content(
                model=EMBEDDING_MODEL,
                contents=texts,
                config=types.EmbedContentConfig(
                    task_type=task_type,
                    output_dimensionality=EMBEDDING_DIMENSIONS,
                ),
            )
            break
        except Exception as error:
            if not _is_rate_limit_error(error) or attempt == 3:
                raise
            logger.warning(
                "Gemini embedding rate limit; retrying batch (%d/3) in 20 seconds.",
                attempt + 1,
            )
            time.sleep(20)

    embeddings = _embedding_values(response)

    if len(embeddings) != len(texts):
        raise RuntimeError("Số embedding trả về không khớp với số văn bản.")
    if any(len(vector) != EMBEDDING_DIMENSIONS for vector in embeddings):
        raise RuntimeError("Embedding không có đúng 768 chiều.")

    return embeddings


def create_embedding(text: str) -> list[float]:
    """Create a 768-dimensional embedding for a query."""
    embeddings = _create_embeddings_batch(
        [text],
        "RETRIEVAL_QUERY",
    )
    return embeddings[0]


def save_chunks_to_db(
    document_id: str,
    filename: str,
    chunks: list[str],
) -> int:
    """Embed and persist chunks using bounded API request batches."""
    inserted_count = 0

    for start in range(0, len(chunks), EMBEDDING_BATCH_SIZE):
        batch = chunks[start : start + EMBEDDING_BATCH_SIZE]
        embeddings = _create_embeddings_batch(
            batch,
            "RETRIEVAL_DOCUMENT",
        )
        rows = [
            {
                "document_id": document_id,
                "content": chunk,
                "metadata": {"filename": filename},
                "embedding": embedding,
            }
            for chunk, embedding in zip(batch, embeddings)
        ]

        for insert_start in range(0, len(rows), DATABASE_INSERT_BATCH_SIZE):
            insert_batch = rows[
                insert_start : insert_start + DATABASE_INSERT_BATCH_SIZE
            ]
            supabase_client.table("document_chunks").insert(insert_batch).execute()
            inserted_count += len(insert_batch)

        if start + len(batch) < len(chunks):
            time.sleep(3)

    return inserted_count


def search_similar_chunks(
    query: str,
    match_threshold: float = 0.5,
    match_count: int = 4,
) -> list[dict]:
    """Search document chunks with the Supabase match_documents RPC."""
    query_embedding = create_embedding(query)
    response = supabase_client.rpc(
        "match_documents",
        {
            "query_embedding": query_embedding,
            "match_threshold": match_threshold,
            "match_count": match_count,
        },
    ).execute()
    return response.data or []


def generate_answer(query: str, contexts: list[dict]) -> str:
    """Generate an answer grounded only in the supplied document contexts."""
    response = gemini_client.models.generate_content(
        model=ANSWER_MODEL,
        contents=build_rag_prompt(query, contexts),
    )
    if not response.text:
        raise RuntimeError("Gemini không trả về câu trả lời.")
    return response.text.strip()
