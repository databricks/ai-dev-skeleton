import sqlite3
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import get_db, init_db


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(title="Interview skeleton", lifespan=lifespan)

# The Next.js dev server forwards /api to this app, so CORS only matters if the
# dashboard is ever served from another origin. Kept permissive for localhost.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:3000", "http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/hello")
def hello(db: sqlite3.Connection = Depends(get_db)) -> dict:
    count = db.execute("SELECT COUNT(*) FROM expenses").fetchone()[0]
    return {"message": "Hello from the backend", "expenses": count}


@app.get("/api/health")
def health() -> dict:
    return {"ok": True}
