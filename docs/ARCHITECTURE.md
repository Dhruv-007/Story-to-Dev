# Story-to-Dev architecture

## Overview

- **Frontend (React):** Form for user story, tech stack, and optional context. Validates with Zod, calls backend, displays R&D, steps, and IDE prompt.
- **Backend (FastAPI):** Receives payload, runs a LangChain chain against Ollama, returns structured JSON.
- **Ollama:** Local LLM; no API keys. Configurable via `OLLAMA_BASE_URL` and `OLLAMA_MODEL`.

## Data flow

1. User submits form → frontend validates with Zod → `POST /analyze` with `{ userStory, techStack, context? }`.
2. Backend validates with Pydantic, builds prompt, invokes LangChain + Ollama.
3. LLM returns JSON (or wrapped in markdown); backend parses and maps to `AnalyzeResponse`.
4. Backend returns camelCase JSON: `rAndD`, `developingSteps`, `libraryDownloadSteps`, `idePrompt`.
5. Frontend parses response with Zod and renders `AnalysisResult`.

## Contract (API)

Request and response shapes are aligned between frontend (Zod in `frontend/src/lib/schema.ts`) and backend (Pydantic in `backend/src/schemas.py`).

- **Request:** `userStory` (string), `techStack` (string), `context` (optional string).
- **Response:** `rAndD`, `developingSteps` (string[]), `libraryDownloadSteps` (string[]), `idePrompt` (string).

## Key files

| Layer   | Purpose                    | Path |
|---------|----------------------------|------|
| Backend | Entry, CORS, routes        | `backend/src/main.py` |
| Backend | Request/response models    | `backend/src/schemas.py` |
| Backend | LangChain + Ollama         | `backend/src/ollama_client.py` |
| Backend | Prompt templates           | `backend/src/prompts.py` |
| Frontend| Form + result UI           | `frontend/src/components/StoryForm.tsx`, `AnalysisResult.tsx` |
| Frontend| API client + Zod schemas   | `frontend/src/lib/api.ts`, `schema.ts` |

## Env and production

- Each app has its own `.env` and `.env.example`; only `.env.example` is committed.
- CORS allows the frontend origin (e.g. `http://localhost:5173`); set `CORS_ORIGIN` in production.
- For production, run backend with a process manager (e.g. Gunicorn + Uvicorn) and serve frontend build (e.g. from `frontend/dist`) or a static host.
