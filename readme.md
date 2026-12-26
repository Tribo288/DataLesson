# DataLesson: Supabase Auth

Website dùng React qua CDN. Supabase Auth xử lý đăng ký/đăng nhập; bảng `public.auth` lưu hồ sơ người dùng.

## 1. Cấu trúc các file liên quan

```text
DataLesson/
├── index.html
├── login/
│   └── index.html
├── dashboard/
│   └── index.html
├── assets/
│   ├── banners/
│   ├── icons/
│   ├── images/
│   ├── css/
│   │   └── main.css
│   └── js/
│       ├── components/
│       │   └── navbar.js
│       ├── pages/
│       │   ├── auth.js
│       │   ├── home.js
│       │   └── dashboard.js
│       ├── services/
│       │   └── auth.js
│       └── utils/
│           └── darkmode.js
├── database/
│   └── supabase-auth.sql
├── docs/
│   └── file-tree.md
├── config/
│   └── website.env
├── AGENTS.md
├── supabase/
│   └── schema.sql                    # PostgreSQL schema: pgvector, documents, document_chunks, HNSW index, match_documents RPC, RLS policies
│
├── ingestion-worker/                 # Standalone Python FastAPI service (Root Directory on Render)
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                   # FastAPI entry: GET /health, POST /ingest (validates X-Worker-Secret, triggers BackgroundTasks)
│   │   ├── parser.py                 # Extracts clean text + page numbers from PDF (PyMuPDF/fitz), MD, and TXT
│   │   ├── chunker.py                # Splits text into 600-char chunks (100-char overlap) preserving { title, page } metadata
│   │   └── embedder.py               # Batch embeds chunks via google-genai (text-embedding-004, 768 dims) & inserts into Supabase
│   ├── .env.example                  # Required: GEMINI_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WORKER_SECRET
│   └── requirements.txt              # fastapi, uvicorn, pymupdf, google-genai, supabase, pydantic
│
├── src/                              # Next.js App Router application (Deployed on Vercel)
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/
│   │   │       └── page.tsx          # Email/Password login & signup UI via Supabase Auth
│   │   ├── admin/
│   │   │   └── documents/
│   │   │       └── page.tsx          # Document management dashboard: upload files & monitor real-time ingestion status
│   │   ├── api/
│   │   │   ├── chat/
│   │   │   │   └── route.ts          # POST: embeds user query -> calls match_documents RPC -> streams Gemini 2.5 Flash response + citations
│   │   │   └── ingest/
│   │   │       └── route.ts          # POST: uploads file to Supabase Storage -> inserts 'pending' row -> triggers Render POST /ingest
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── chat/
│   │   │   ├── RagChatWidget.tsx     # Floating/embedded streaming chat widget with loading & error states
│   │   │   ├── MessageBubble.tsx     # Renders user & assistant Markdown messages
│   │   │   └── CitationBadge.tsx     # Interactive source badges displaying document title & page number
│   │   └── documents/
│   │       └── DocumentUploader.tsx  # Drag-and-drop file uploader (.pdf, .md, .txt) calling /api/ingest
│   │
│   └── lib/
│       ├── supabase/
│       │   ├── client.ts             # Browser-side Supabase client (uses NEXT_PUBLIC_SUPABASE_ANON_KEY)
│       │   ├── server.ts             # Server-side Supabase client for SSR & Route Handlers
│       │   └── admin.ts              # Privileged server-only client (uses SUPABASE_SERVICE_ROLE_KEY; NEVER import in client components)
│       └── rag/
│           ├── embeddings.ts         # Server helper to generate 768-dim query vector via @google/genai
│           ├── retriever.ts          # Queries Supabase RPC match_documents (threshold: 0.65, limit: 4)
│           └── prompt.ts             # Strict system prompt enforcing context-only answers & source citations
│
├── AGENTS.md                         # Global instructions & architectural blueprint for AI agents
├── .env.example                      # Template for all Next.js & shared environment variables
├── .env.local                        # Local secrets (gitignored)
├── .gitignore
├── next.config.ts
└── package.json
```

- [assets/js/services/auth.js](./assets/js/services/auth.js): khởi tạo Supabase client; cung cấp đăng ký, đăng nhập, đọc hồ sơ và đăng xuất.
- [assets/js/utils/darkmode.js](./assets/js/utils/darkmode.js): nút chuyển giao diện sáng/tối, ghi nhớ lựa chọn trên trình duyệt và áp dụng trên trang chủ, login, dashboard.
- [assets/js/pages/auth.js](./assets/js/pages/auth.js): giao diện form; gọi các hàm trong `DataLessonAuth`.
- [assets/js/pages/home.js](./assets/js/pages/home.js): đọc phiên và hiển thị tài khoản trên trang chính.
- [assets/js/pages/dashboard.js](./assets/js/pages/dashboard.js): kiểm tra phiên, hiển thị hồ sơ và đăng xuất.
- [database/supabase-auth.sql](./database/supabase-auth.sql): bản lưu SQL của migration đã áp dụng cho dự án Supabase.

## 2. React được chạy như thế nào?

Các trang HTML tải React, ReactDOM, Babel Standalone, Tailwind và Supabase JS qua CDN. `auth.js` được nạp sau Supabase JS nhưng trước các component Babel để `window.DataLessonAuth` sẵn sàng cho trang.

Thứ tự script ở trang login:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="../assets/js/services/auth.js"></script>
<script type="text/babel" src="../assets/js/pages/auth.js"></script>
```

Trang chính và dashboard cũng tải Supabase JS cùng `assets/js/services/auth.js` trước component của mình.

## 3. Cách các trang dùng chung xác thực

Các trang chính, login và dashboard đều tải Supabase SDK rồi `assets/js/services/auth.js`. Script này tạo `window.DataLessonAuth`; component trang chỉ gọi các hàm đăng ký, đăng nhập, đọc hồ sơ hoặc đăng xuất. Trang chính dùng `assets/js/components/navbar.js` để hiển thị liên kết login hoặc tên tài khoản.

## 4. Giao diện tối

Nút mặt trăng/mặt trời ở góc trên bên phải chuyển giữa giao diện sáng và tối. Lựa chọn được lưu trong `localStorage` riêng cho giao diện, dùng chung giữa các trang trên cùng nguồn gốc; nếu chưa có lựa chọn, trang theo cài đặt giao diện của hệ điều hành.

## 5. Luồng đăng nhập

1. Người dùng đăng ký/đăng nhập tại `login/index.html`; giao diện gọi `window.DataLessonAuth` trong `assets/js/services/auth.js`.
2. Supabase Auth tạo hoặc xác thực tài khoản. Mật khẩu không được ghi vào bảng `public.auth`.
3. Sau khi chạy `database/supabase-auth.sql`, trigger tạo hồ sơ gồm `auth_user_id`, `username` và `email`.
4. Khi đăng nhập, script đọc hồ sơ của người dùng hiện tại. RLS giới hạn việc đọc hồ sơ theo `auth_user_id`.
5. Đăng nhập thành công chuyển về trang chính; trang chính đọc phiên, hiển thị username và liên kết tới dashboard.
6. Dashboard kiểm tra phiên, hiển thị hồ sơ. Đăng xuất gọi Supabase Auth rồi quay về trang chính.

Phiên được lưu trong `sessionStorage` để dùng xuyên các trang trong cùng tab; không dùng `localStorage` và phiên mất khi đóng tab.

## 6. Thiết lập và thử nghiệm

1. Các migration đã được áp dụng: liên kết `public.auth` với Auth, thêm trigger/RLS, backfill hồ sơ thiếu, phơi bày `public` cho PostgREST và xóa cột mật khẩu dư thừa.
2. Trong Supabase Auth URL Configuration, cho phép URL trang chủ mà `emailRedirectTo` sử dụng.
3. Phục vụ thư mục bằng Live Server và đảm bảo trình duyệt tải được các thư viện CDN.
4. Đăng ký tài khoản, xác nhận email nếu Supabase yêu cầu, rồi đăng nhập.
5. Kiểm tra tên tài khoản trên trang chính, mở dashboard và thử đăng xuất.

Mật khẩu do Supabase Auth quản lý; `public.auth` chỉ lưu hồ sơ.
