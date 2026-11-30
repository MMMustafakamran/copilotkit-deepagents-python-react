# Deep Agents (Python) + React: CopilotKit docs QA

QA harness for https://docs.copilotkit.ai/deepagents. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:` or `ADDED:`.

## Layout

```
backend/        Deep Agents (Python, uv): main.py = quickstart FastAPI tab (8241)
  a/ b/ c/      one LangGraph API server each (`langgraph dev`, own langgraph.json): a 8242 (quickstart Deep Agent tab,
                chat, look and feel, threads, frontend tools), b 8243 (generative UI), c 8244 (shared state, human-in-the-loop)
frontend/       Next.js app (3240), one route per doc page; Copilot Runtime at /api/copilotkit* (harness/agents-*.ts register the guide pages' agent names)
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. Keys (see `.env.example`): `backend/.env` with `OPENAI_API_KEY=...`, copied to `backend/a/.env`, `backend/b/.env`, `backend/c/.env` (each `langgraph.json` reads `"env": ".env"`); `frontend/.env.local` with `LANGGRAPH_DEPLOYMENT_URL=http://localhost:8242` and `CPK_INTELLIGENCE_API_KEY=...`.
2. `cd backend && uv sync`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3240 (quickstart, Deep Agent tab), http://localhost:3240/quickstart-fastapi (FastAPI tab) or http://localhost:3240/<route>.
