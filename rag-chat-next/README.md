# DataLesson RAG Chat

This is a standalone Next.js chat frontend. It does not modify or replace the
existing static website.

## Run locally

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_RAG_API_URL` to the base URL of the RAG backend on Render.
   Do not add `/api` or a trailing slash.
3. From this directory, run:

   ```sh
   npm install
   npm run dev
   ```

4. Open `http://localhost:3000`.

The floating chat is included from `app/layout.tsx` and appears on every page
in this Next.js app.

The document management dashboard is available at `/admin/documents`.
It supports PDF and DOCX uploads, document status and chunk counts, and
document deletion.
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
