DataLesson/
├── .github/skills/               # (Giữ nguyên)
├── app/                          # (Giữ nguyên)
├── assets/                       # (Giữ nguyên)
├── config/                       # (Giữ nguyên)
│
├── backend/                      # [THÊM MỚI] Deploy độc lập lên Render (Python FastAPI)
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py               # Entry point FastAPI, routes (/api/upload, /api/documents, /api/chat), CORS
│   │   ├── config.py             # Đọc .env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY
│   │   ├── parser.py             # Đọc văn bản từ file PDF (.pdf) và Word (.docx)
│   │   ├── chunker.py            # Chia văn bản thành các chunk có overlap
│   │   ├── embedder.py           # Tạo vector embedding & truy vấn/lưu vào Supabase pgvector
│   │   └── models.py             # Pydantic schemas (request/response)
│   ├── requirements.txt          # Thư viện Python cho Render
│   └── .env.example              # Mẫu biến môi trường (không commit file .env thật)
│
├── dashboard/                    # [BỔ SUNG] Gắn trang/component quản lý file RAG cho giáo viên
│   └── documents/                # (Tạo thêm folder này trong dashboard)
│       ├── FileUploader.tsx      # Ô kéo thả file PDF/DOCX + progress
│       ├── DocumentTable.tsx     # Bảng danh sách file đã tải lên + nút xóa
│       └── page.tsx              # Trang Dashboard quản lý tài liệu RAG
│
├── database/                     # [BỔ SUNG] Lưu script SQL khởi tạo bảng pgvector
│   └── rag_schema.sql            # Chứa lệnh tạo bảng documents, document_chunks, hàm match_documents
│
├── docs/                         # (Giữ nguyên)
├── library/                      # (Giữ nguyên)
├── login/                        # (Giữ nguyên)
│
├── src/                          # [BỔ SUNG] Chứa module Chat nổi & hàm gọi API
│   ├── components/
│   │   └── rag-chat/
│   │       ├── FloatingChat.tsx  # Nút tròn góc phải + popup khung chat nổi
│   │       └── ChatMessage.tsx   # Hiển thị tin nhắn + nguồn trích dẫn
│   └── lib/
│       └── ragApi.ts             # Hàm fetch(...) gọi sang server Python trên Render
│
├── AGENTS.md                     # (Cập nhật thêm quy tắc phân vùng backend/ & src/)
├── CNAME                         # (Giữ nguyên)
├── index.html                    # Nhúng điểm mount / script gọi <FloatingChat />
├── LICENSE                       # (Giữ nguyên)
└── readme.md                     # (Giữ nguyên)
