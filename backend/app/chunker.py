def chunk_text(
    text: str,
    chunk_size: int = 1400,
    overlap: int = 180,
) -> list[str]:
    """Split text into character chunks with overlapping content."""
    if chunk_size <= 0:
        raise ValueError("chunk_size phải lớn hơn 0.")
    if overlap < 0 or overlap >= chunk_size:
        raise ValueError("overlap phải lớn hơn hoặc bằng 0 và nhỏ hơn chunk_size.")

    chunks: list[str] = []
    start = 0
    text_length = len(text)

    while start < text_length:
        end = min(start + chunk_size, text_length)
        chunk = text[start:end].strip()
        if chunk:
            chunks.append(chunk)
        if end == text_length:
            break
        start = end - overlap

    return chunks
