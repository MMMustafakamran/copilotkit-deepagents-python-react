#!/usr/bin/env bash
# CHANGED: starts the Deep Agents (Python) React harness on its own ports (never 3000/8000).
#   8241 quickstart FastAPI agent (backend/main.py, FastAPI tab; doc port 8123, doc command `uv run main.py`)
#   8242 LangGraph API server, group A (backend/a/langgraph.json: the quickstart Deep Agent tab's sample_agent + chat pages)
#   8243 LangGraph API server, group B (backend/b/langgraph.json: generative UI pages)
#   8244 LangGraph API server, group C (backend/c/langgraph.json: shared state, human-in-the-loop)
#   3240 Next.js frontend; Copilot Runtime at /api/copilotkit (LANGGRAPH_DEPLOYMENT_URL in frontend/.env.local)
# The doc starts the Deep Agent tab's server with `npx @langchain/langgraph-cli dev --port 8123 --no-browser`;
# here each group runs the Python CLI's `langgraph dev` (see FINDINGS.md, Quickstart).
cd "$(dirname "$0")"
mkdir -p logs
# CHANGED: on Windows, langgraph dev's colored log renderer needs colorama; Linux/CI does not.
WITH=; case "$(uname -s)" in MINGW*|MSYS*|CYGWIN*) WITH="--with colorama" ;; esac
# CHANGED: --env-file .env: the FastAPI tab's main.py never loads backend/.env (FINDINGS.md, Quickstart).
(cd backend && uv run --env-file .env main.py > ../logs/backend-8241.log 2>&1) &
(cd backend/a && uv run --project .. $WITH langgraph dev --port 8242 --no-browser > ../../logs/backend-8242.log 2>&1) &
(cd backend/b && uv run --project .. $WITH langgraph dev --port 8243 --no-browser > ../../logs/backend-8243.log 2>&1) &
(cd backend/c && uv run --project .. $WITH langgraph dev --port 8244 --no-browser > ../../logs/backend-8244.log 2>&1) &
(cd frontend && npm run dev > ../logs/frontend-3240.log 2>&1) &
wait
