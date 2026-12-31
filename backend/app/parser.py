import io
import re

import fitz
from docx import Document


def _clean_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def parse_file(file_bytes: bytes, filename: str) -> str:
    """Extract clean text from a PDF or DOCX file."""
    extension = filename.rsplit(".", 1)[-1].lower() if "." in filename else ""

    if extension == "pdf":
        with fitz.open(stream=file_bytes, filetype="pdf") as document:
            pages = [page.get_text("text") for page in document]
        return _clean_text("\n".join(pages))

    if extension == "docx":
        document = Document(io.BytesIO(file_bytes))
        parts = [paragraph.text for paragraph in document.paragraphs]
        for table in document.tables:
            for row in table.rows:
                parts.append(" | ".join(cell.text for cell in row.cells))
        return _clean_text("\n".join(parts))

    raise ValueError("Chỉ hỗ trợ file .pdf hoặc .docx.")
