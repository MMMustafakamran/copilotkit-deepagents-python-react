// Doc: https://docs.copilotkit.ai/deepagents/quickstart ("Setup Copilot Runtime", FastAPI tab), verbatim.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { HttpAgent } from "@ag-ui/client";

const runtime = new CopilotRuntime({
    agents: {
        sample_agent: new HttpAgent({
            // CHANGED: doc `process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123"`; here that variable names
            // the Deep Agent tab's server (8242), the FastAPI main.py runs on 8241.
            url: process.env.FASTAPI_AGENT_URL || "http://localhost:8241",
        }),
    },
    // [!code highlight:8]
    intelligence: new CopilotKitIntelligence({
      apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
    }),
    // Threads are per-user. Without this, every visitor shares one history.
    identifyUser: (request) => ({
      id: request.headers.get("x-user-id") ?? "anonymous",
      name: request.headers.get("x-user-name") ?? "Anonymous",
    }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-fastapi", // CHANGED: own path for the FastAPI tab (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
