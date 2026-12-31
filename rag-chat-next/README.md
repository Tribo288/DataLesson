# DataLesson · Quản lý AI học tập

This standalone Next.js app provides an instructor dashboard for reviewing
aggregate AI usage during assignments and managing the documents used by the
course assistant.
The dashboard analytics are demonstration data until usage events are connected
to a backend.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_RAG_API_URL` to the base URL of the RAG backend on Render.
   Do not add `/api` or a trailing slash.
3. Set `NEXT_PUBLIC_CHAT_WIDGET_SCRIPT_URL` to the URL of the shared widget
   script. For local development, serve the repository root and use
   `http://127.0.0.1:8000/library/scripts/chat-widget.js`.
4. From this directory, run:

   ```sh
   npm install
   npm run dev
   ```

5. Open `http://localhost:3000` for AI management,
   `http://localhost:3000/documents` to manage course documents.

The shared **Mèo giáo sư** chat is a plain JavaScript web component at
`../library/scripts/chat-widget.js`, embedded directly on the documents page
and student dashboard without a separate chat route or iframe. Set the
`datalesson-rag-api-url` meta tag in `dashboard/student/index.html` to the RAG
backend URL used by `NEXT_PUBLIC_RAG_API_URL`. The backend's `FRONTEND_URL`
must allow both the deployed student site and this app's origin.
The app reuses the project favicon in `app/favicon.ico`.
The light/dark theme preference is shared across routes and saved in browser
storage.

The `/documents` page supports PDF and DOCX uploads, document status and chunk
counts, and document deletion. The AI management page links directly to this
document library for curriculum updates.
Apply `../database/supabase-rag-match.sql` in the Supabase SQL Editor so the
backend's service-role RPC can search the shared course-document corpus.

Before making this app public, protect the backend upload, list, and delete
endpoints with server-side authentication and authorization. A frontend route
is not an access-control boundary.

## Deploy

Set the Vercel project root directory to `rag-chat-next` and add
`NEXT_PUBLIC_RAG_API_URL` to its Environment Variables. Set the backend's
`FRONTEND_URL` on Render to the deployed chat frontend origin so the browser
can call the RAG API through CORS.

Build and start commands are `npm run build` and `npm run start`.
