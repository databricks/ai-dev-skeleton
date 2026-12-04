# Interview skeleton. Two terminals, two commands:
#   make backend    -> http://127.0.0.1:8000  (FastAPI + SQLite)
#   make dashboard  -> http://127.0.0.1:3000  (Next.js, forwards /api to the backend)
# Each target installs its own dependencies first, so there is no separate setup step.
ROOT := $(abspath .)
BACKEND := $(ROOT)/backend
DASHBOARD := $(ROOT)/dashboard
UV ?= uv
NPM ?= npm

.PHONY: backend dashboard test setup setup-backend setup-dashboard

setup-backend:
	$(UV) sync --project $(BACKEND) --group dev

setup-dashboard:
	cd $(DASHBOARD) && $(NPM) install --no-fund --no-audit

setup: setup-backend setup-dashboard

backend: setup-backend
	cd $(BACKEND) && $(UV) run --group dev uvicorn app.main:app --reload --port 8000

dashboard: setup-dashboard
	cd $(DASHBOARD) && $(NPM) run dev

test: setup-backend
	cd $(BACKEND) && $(UV) run --group dev pytest
