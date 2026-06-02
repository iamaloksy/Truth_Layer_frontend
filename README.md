# TRUTH - LAYER

### Installation Steps

This guide covers local development setup (Windows PowerShell). Adjust for macOS/Linux accordingly.

Prerequisites

- Node.js (16+ or recommended LTS)
- npm (comes with Node) or pnpm/yarn
- Python 3.10+ (recommended)
- Git
- MongoDB (local or connection URI)

Backend (Python)

1. Open PowerShell and go to the project root:

```powershell
cd F:/Truth_Layer/backend
```

2. Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3. Install Python dependencies:

```powershell
pip install -r requirements.txt
```

4. Create `backend/.env` using the template in `docs/ENVIRONMENT_VARIABLES.md` and set `MONGODB_URI` and `SECRET_KEY` at minimum.

5. Run the backend (development):

```powershell
python -m backend.main
```

Or (if using uvicorn directly):

```powershell
uvicorn backend.main:app --reload --port 8000
```

6. Verify backend is running at `http://localhost:8000` (or the configured `PORT`).

Frontend (React + Vite)

1. Open a new terminal and change to the frontend folder:

```powershell
cd F:/Truth_Layer/frontend
```

2. Install node dependencies:

```powershell
npm install
```

3. Start the dev server:

```powershell
npm run dev
```

4. Open the URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Common troubleshooting

- Build or dev server exits with errors:
  - Read the terminal trace, fix the code error (missing import, syntax), then restart.
- Axios/FormData upload failing with "Field required": ensure you are not forcing `Content-Type: application/json` in the frontend global axios defaults. The app already removes that header for file uploads.
- `useEffect is not defined` or similar errors in the browser console: check component imports (e.g., `import React, { useEffect } from 'react'`).
- MongoDB connection issues: verify `MONGODB_URI` and that MongoDB is running or reachable.

Other notes

- After changing `backend/.env`, restart the backend to pick up environment changes.
- For production, use a process manager (PM2, systemd) or containerization and inject secrets using your hosting provider's secret manager.

If you'd like, I can also create a `docker-compose.yml` to run MongoDB + backend + frontend together.


### Environment Variable Guide

Overview

This file lists environment variables used by the project and where to place them. Put runtime variables in `backend/.env` (project root `backend` folder). Keep secrets out of version control.

Backend (.env) - recommended variables

- `MONGODB_URI` — MongoDB connection string (e.g. `mongodb://user:pass@host:27017/dbname`). Required for DB.
- `SECRET_KEY` — Application secret for signing tokens/sessions. Keep private.
- `GEMINI_API_KEY` — Google Gemini / Generative Language API key (optional). If not provided, the app uses local fallbacks.
- `TAVILY_API_KEY` — Tavily search service API key (optional).
- `GEMINI_MODEL` — Preferred Gemini model id (optional).
- `PORT` — Port for backend server (default: `8000` or configured in `backend/main.py`).
- `DEBUG` — `true`/`false` for debug mode.

Example `backend/.env` (do NOT commit):

```
MONGODB_URI=mongodb://localhost:27017/truthlayer
SECRET_KEY=supersecretvalue
GEMINI_API_KEY=sk-REPLACE_WITH_YOUR_KEY
TAVILY_API_KEY=REPLACE_WITH_YOUR_TAVILY_KEY
GEMINI_MODEL=gemini-1.0
PORT=8000
DEBUG=true
```

Frontend (optional)

The frontend currently reads authentication tokens from `localStorage`. If you add environment-time variables for build-time (e.g. Vite), use a `.env` or `.env.local` in the `frontend/` folder and prefix variables with `VITE_` (e.g. `VITE_API_BASE_URL`).

Security and best practices

- Never commit `.env` to Git. Add `backend/.env` to `.gitignore`.
- Use a secrets store or CI environment variables for production deployments.
- Rotate keys if they are leaked; restrict API keys by origin/IP when possible.

Where the app reads these variables

- Backend: `backend/main.py`, `backend/services/*.py`, and `backend/database/mongodb.py` call `load_dotenv` explicitly to load `backend/.env`.

If you need help generating a production-ready `.env` or wiring secrets into a hosting provider, I can provide a template for Azure / Docker / GitHub Actions.

