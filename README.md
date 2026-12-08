# Interview skeleton: expense app

A bare starting point for the AI-assisted coding interview. It runs, it says hello, and that is all.
You build the feature on top of it.

| Part | Stack | What is there |
|------|-------|---------------|
| `backend/` | Python 3.12, FastAPI, SQLite (standard library `sqlite3`) | `GET /api/hello`, an `expenses` table, one passing test |
| `dashboard/` | Next.js 15, React, TypeScript | One page that calls `/api/hello` and shows the answer |

Not there: users, roles, any expense API or page, test data, an ORM. You design the data model and the API.

## Prerequisites

- Python 3.12+ and [uv](https://docs.astral.sh/uv/)
- Node 20+ and npm

## Run it

Two terminals:

```sh
make backend     # installs backend deps, then serves http://127.0.0.1:8000
make dashboard   # installs dashboard deps, then serves http://127.0.0.1:3000
```

Open http://127.0.0.1:3000. The page should show the backend's hello message.
The Next.js dev server forwards `/api/*` to the backend, so the frontend only ever calls relative URLs.

Backend tests:

```sh
make test
```

Without make:

```sh
cd backend   && uv sync --group dev && uv run uvicorn app.main:app --reload --port 8000
cd dashboard && npm install && npm run dev
```

## Layout

```
backend/
  app/main.py      FastAPI app, /api/hello, creates the SQLite tables on startup
  app/db.py        sqlite3 connection helper + init_db()
  app/schema.sql   The expenses table (amount, category, description, status)
  tests/           pytest, uses FastAPI's TestClient
dashboard/
  app/page.tsx     The hello page
  next.config.ts   Forwards /api/* to http://127.0.0.1:8000
```

## Notes

- The SQLite file `backend/skeleton.db` is created on first start and is git-ignored. Delete it to reset.
- Add Python deps in `backend/pyproject.toml` and run `uv sync`. Add JS deps with `npm install <pkg>` in `dashboard/`.
- Lockfiles are not committed; each machine resolves its own.
- Use any AI tools you like. Nothing here depends on a particular editor or agent.

## License

[Databricks Candidate Evaluation License](LICENSE). Use is limited to candidates taking part in a Databricks hiring process.

## Maintainer

Databricks Enterprise Applications Engineering. Open a GitHub issue in this repository for questions or problems; there is no support commitment and external contributions are not expected.

## Third-party notices

No third-party code is vendored or bundled. Dependencies (FastAPI, uvicorn, pytest, Next.js, React, TypeScript) are installed from their public registries at run time under their own MIT and Apache-2.0 licenses.
