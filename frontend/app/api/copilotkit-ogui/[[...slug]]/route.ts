// ADDED: runtime for https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui. "Set
// openGenerativeUI on your CopilotRuntime. List the agents that can generate UI:" - the Deep Agents page shows
// no runtime code. Built from that sentence on the quickstart route's shape. Own path, so the flag does not
// touch the other routes' runtime.
import { CopilotRuntime, createCopilotRuntimeHandler } from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// ADDED: the page gives no Deep Agent; the quickstart Deep Agent (backend/a/main.py) already has
// CopilotKitMiddleware, which the page's warning says the agent needs to see generateSandboxedUi.
const agent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8242", // CHANGED: the quickstart agent's LangGraph server (group A)
  graphId: "sample_agent",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: { default: agent },
  openGenerativeUI: { agents: ["default"] },
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-ogui",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
