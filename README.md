# Claude Builder Club Hackathon Scaffold

Generic full-stack scaffold for fast hackathon iteration:

- `apps/backend`: FastAPI service layer with typed routes for health checks, textbook bias analysis, neutral rewrites, and climate scene generation.
- `apps/web`: Next.js App Router frontend with TypeScript prototype panels for both current project ideas.
- `docs/`: planning notes to keep track decisions lightweight.

## Quick Start

Backend:

```bash
cd apps/backend
python3 -m venv .venv
source .venv/bin/activate
pip install ".[dev]"
uvicorn app.main:app --reload --port 8000
```

Frontend:

```bash
cd apps/web
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project Direction

The scaffold keeps both ideas viable until tracks are announced:

1. Textbook bias detector and changer: upload or paste textbook content, detect framing issues, and rewrite toward a neutral or more balanced point of view.
2. Climate future visualizer: take a location/community profile, generate a climate trajectory scene prompt, call World Labs for 3D world generation, and use ElevenLabs for narrated guidance.

The backend routes currently return deterministic placeholder responses so the frontend can be built and demoed before provider APIs are wired.
