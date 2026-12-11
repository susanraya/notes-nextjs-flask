# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `1644186` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This repository holds two generated applications for a simple personal notes app: a Next.js 15 frontend exported as a static site, and a Flask 3.0 backend. The frontend contains fully approved screens that currently run against seeded sample data via a generated API client (openapi-fetch); the backend is a scaffold generated before any architecture was approved, so it only exposes a health-check endpoint and a SQLAlchemy setup with no models or routes yet. The approved technology stack also calls for PostgreSQL 16 and AWS, reflected in docker-compose.yml and the backend's DATABASE_URL fallback.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for npm/Next.js 15 frontend tooling)
- Python 3.12 (matches backend/Dockerfile base image)
- pip
- Docker and Docker Compose (optional, for the Postgres service in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. git clone <repository-url> and cd into it
2. cd frontend && npm install
3. cd backend && pip install -r requirements.txt
4. Optionally, from the repo root run docker-compose up -d to start the PostgreSQL 16 database defined in docker-compose.yml
5. Optionally set DATABASE_URL (backend) to point at that database; without it the backend falls back to a local SQLite file (./app.db)
6. Optionally set NEXT_PUBLIC_API_BASE_URL and NEXT_PUBLIC_API_PROJECT_ID (frontend) to point at a deployed backend and its shared bearer; without them the frontend defaults to http://localhost:8000 with no project id
7. Optionally set ALLOWED_ORIGINS (backend) to a comma-separated list of allowed frontend origins; without it, http://localhost:5173 and http://127.0.0.1:5173 are allowed
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Starts the Next.js dev server for the frontend (run from frontend/) |
| frontend build | `npm run build` | Bundles the static export into frontend/out/; skips typechecking and linting per next.config.ts |
| frontend preview | `npm run preview` | Serves the built out/ folder on 127.0.0.1:4173 (run from frontend/) |
| backend run | `flask --app app run --debug` | Starts the Flask backend with the app factory in debug mode (run from backend/) |
| db up | `docker-compose up -d` | Starts the PostgreSQL 16 service defined in docker-compose.yml (run from repo root) |
| generate API client | `npm run gen:api` | Exports the backend's OpenAPI spec and regenerates frontend/src/api/schema.ts via openapi-typescript (run from frontend/) |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `frontend/` | Next.js 15 app, exported statically (output: 'export'); all approved screens, running on seeded sample data |
| `frontend/src/` | App source: api client/schema, UI blocks, lib (api config, icons, navigation, ui helpers) |
| `frontend/e2e/` | Playwright end-to-end acceptance tests and support helpers |
| `backend/` | Flask 3.0 service scaffold: app factory, database/session setup, no business routes yet beyond /health |
| `backend/app/` | Application factory (__init__.py), database engine/session (database.py), SQLAlchemy models (models.py), routes package for future blueprints |
| `backend/tests/` | Pytest suite split into unit/ and integration/ (currently a health-check integration test) |
| `backend/scripts/` | export_openapi.py: generates the OpenAPI spec consumed by the frontend's gen:api script |
| `.devcontainer/` | VS Code devcontainer configuration for a consistent local dev environment |
| `.quorq/` | Platform handoff metadata (handoff.json) used by the Quorq AI SDLC platform, not application code |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- Backend uses the Flask application-factory pattern (create_app in backend/app/__init__.py) with flask-openapi3 for OpenAPI generation
- Backend routes are organized as one blueprint per architecture component in app/routes/, currently empty since no architecture was approved
- SQLAlchemy models use the declarative Base from app/database.py; models.py is imported in __init__.py before Base.metadata.create_all so tables register
- No migrations yet: schema is created directly from models at startup (Alembic is the stated next step)
- Frontend is a static export: every page is a client component, no server components/route handlers/server actions (next.config.ts)
- Frontend API calls go exclusively through the generated client in src/api/client.ts (from src/api/schema.ts), not raw fetch
- Frontend session auth token is stored in localStorage and sent as a bearer token ahead of the shared project bearer (see src/lib/api.ts)
- Frontend styling via Tailwind CSS v4 and a shared theme/token system (src/blocks/theme.ts, src/index.css)
- Python code style enforced by ruff (backend/ruff.toml); JS/TS style enforced by ESLint + Prettier (frontend/eslint.config.js, .prettierrc)
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `npm test` | Runs Vitest component tests (run from frontend/) |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright acceptance tests from frontend/e2e/; builds and serves the app locally unless E2E_BASE_URL is set |
| install e2e browser | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs (run from frontend/) |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app; used as a gate during development |
| frontend typecheck | `npm run typecheck` | Runs tsc --noEmit, not enforced by next build but recommended |
| backend tests | `pytest` | Runs unit and integration tests in backend/tests/, writing a JUnit report to backend/reports/junit/pytest.xml |
| backend lint | `ruff check .` | Lints the backend Python code (run from backend/) |
| backend format check | `ruff format .` | Formats the backend Python code (run from backend/) |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend cannot reach the backend / CORS errors in the browser | Ensure the backend's ALLOWED_ORIGINS env var includes the frontend's origin, or rely on the default localhost:5173/127.0.0.1:5173 for local dev; set NEXT_PUBLIC_API_BASE_URL on the frontend to match the backend's actual URL |
| Backend fails to query data or tables are missing | The backend creates tables from SQLAlchemy models at startup with no migrations; ensure app/models.py defines the needed models, or just rely on the SQLite fallback (./app.db) if DATABASE_URL is unset |
| npm run build succeeds but the app has type errors | next.config.ts sets typescript.ignoreBuildErrors and eslint.ignoreDuringBuilds to true, so build doesn't catch them; run npm run typecheck and npm run lint explicitly before relying on the build |
| Playwright e2e tests fail to start or time out | Run npm run test:e2e:install first to fetch Chromium; without E2E_BASE_URL set, Playwright will build and boot both the Flask backend (from backend/, expecting a .venv) and the static frontend itself, which can take minutes on a cold run |
| Postgres connection fails locally | Start the database with docker-compose up -d from the repo root and point the backend's DATABASE_URL at it; otherwise the backend defaults to a local SQLite file and needs no external database |
<!-- sdlc:auto:end troubleshooting -->
