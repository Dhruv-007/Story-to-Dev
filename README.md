# Story-to-Dev

Turn a user story into R&D notes, development steps, library install steps, and an IDE-ready prompt using a local LLM (Ollama).

## Description

**Story-to-Dev** is a web app that helps developers move from a written user story to concrete implementation guidance. You paste a user story (and optional tech stack and context); the app uses a local LLM (Ollama) to produce:

- **R&D notes** — New libraries, tools, or APIs mentioned in the story, with short descriptions of what each one is and what it’s used for (e.g. “Stripe: payment processing API for accepting cards and managing transactions”).
- **Development steps** — An ordered list of high-level steps to implement the feature.
- **Library install steps** — Exact commands or steps to install or set up required libraries (e.g. `npm install stripe`).
- **IDE prompt** — A single, copy-paste-ready prompt you can use in an IDE (e.g. Cursor, Copilot) to start implementing the feature. The prompt assumes an existing project and focuses on the feature, not project creation.

All processing runs locally via Ollama, so no cloud API keys are required. The frontend is a React + Vite app; the backend is a FastAPI service that calls Ollama through LangChain.

## Tech stack

- **Frontend:** React 18, TypeScript, Vite, Zod
- **Backend:** Python, FastAPI, LangChain, Ollama
- **LLM:** Ollama (local; no API keys)

## Prerequisites

1. **Ollama** — [Install Ollama](https://ollama.ai) and pull a model:

   ```bash
   ollama pull llama3
   ```

2. **Node.js** (for frontend) and **Python 3.10+** (for backend)

## Quick start

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env      # edit if needed (OLLAMA_BASE_URL, OLLAMA_MODEL)
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env      # edit if needed (VITE_API_BASE_URL)
npm run dev
```

Open http://localhost:5173. Enter a user story and tech stack, then click **Analyze**.

## Env files

| App     | File           | Variables |
|---------|----------------|-----------|
| Backend | `backend/.env` | `OLLAMA_BASE_URL`, `OLLAMA_MODEL` |
| Frontend| `frontend/.env`| `VITE_API_BASE_URL` |

Copy from `.env.example` in each directory. Do not commit `.env`.

## API

- `GET /health` — Health check
- `POST /analyze` — Body: `{ "userStory", "techStack", "context?" }`. Returns `{ rAndD, developingSteps, libraryDownloadSteps, idePrompt }`

## Project layout

```
story-to-dev/
├── frontend/     # React + Vite + Zod
├── backend/      # FastAPI + LangChain + Ollama
├── docs/         # Architecture notes
└── README.md
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for details.

## GitHub

From the project root:

```bash
git init
git add .
git commit -m "Initial commit: Story-to-Dev monorepo"
git remote add origin <your-repo-url>
git push -u origin main
```

Ensure `.env` is in `.gitignore` (it is by default). If `git init` reports permission errors on `.git/hooks`, the repo is still usable; you can run the commands above and push as needed.
