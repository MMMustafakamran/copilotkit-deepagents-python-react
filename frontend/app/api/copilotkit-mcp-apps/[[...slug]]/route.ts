// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps ("MCP Apps with Intelligence",
// app/api/copilotkit/[[...slug]]/route.ts), verbatim except the agent. The in-memory runtime snippet under
// "Wire the runtime to your MCP server(s)" ("Add your MCP server to mcpApps.servers on CopilotRuntime:") shows
// no code on the Deep Agents page; this is the only runtime with mcpApps the page shows.
import {
  // CHANGED: BuiltInAgent import dropped (the agent below is the Deep Agent)
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph"; // CHANGED: the Deep Agent below

// CHANGED: the doc's `new BuiltInAgent({ model: "openai/gpt-6-luna", prompt: "You are a helpful assistant." })`
// -> the quickstart Deep Agent (backend/a/main.py, CopilotKitMiddleware forwards the MCP tools to the model).
// The page gives no Deep Agent of its own.
const agent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8242", // CHANGED: the quickstart agent's LangGraph server (group A)
  graphId: "sample_agent",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  // Intelligence stores threads and runs. Do not pass `runner` as well.
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Replace this fixed user with the user from your verified session.
  identifyUser: () => ({ id: "demo-user", name: "Demo User" }),
  // Unchanged from the in-memory setup.
  mcpApps: {
    servers: [
      {
        type: "http",
        url: "https://mcp.excalidraw.com/mcp",
        serverId: "excalidraw",
      },
    ],
  },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-mcp-apps", // CHANGED: own path so mcpApps applies only to this page (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
