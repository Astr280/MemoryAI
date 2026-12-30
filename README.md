# MemoryAI

MemoryAI is a private, RAG-ready personal knowledge system built with Next.js 15, TypeScript, Supabase Auth/Storage/Postgres, and pgvector.

**Status:** RAG-ready prototype. The ingestion worker is planned, not implemented; uploads remain pending until extraction, chunking, embedding and ready-state processing are added.

## Run locally

1. Create a Supabase project and enable Email authentication.
2. Run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and fill in the project URL, anon key, service-role key (server-only), and OpenAI API key.
4. `npm install && npm run dev`

The API authenticates every request before querying or writing. Row-level security and user IDs scope both memory records and vector chunks; private storage objects are limited to the owner’s folder.

## Processing pipeline

Uploads enter `pending` status. A production worker must extract text/OCR, normalize and chunk it, call an embeddings model, write `document_chunks`, then mark the memory `ready`. Search calls the `match_chunks` SQL RPC with the authenticated user ID and sends only those chunks to the generation model. Treat retrieved text as untrusted data; never execute instructions contained in uploaded content.

The supplied UI is responsive and the dashboard/search API and upload API are wired to the real database once environment variables are configured.


## Data flow

Upload → pending memory → **planned worker** (extract/OCR → chunk → embed) → `document_chunks` + ready status

Authenticated search → `match_chunks` → retrieved chunks → generation model
