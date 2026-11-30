// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui ("Enable on the runtime without a catalog",
// app/api/copilotkit/[[...slug]]/route.ts), verbatim. The Dynamic Schema page shows no catalog, renderers or
// provider code for Deep Agents and points here: "No catalog? Turn it on from the runtime instead with
// a2ui: { injectA2UITool: true }". Serves the A2UI, Dynamic Schema, Styling and Advanced routes.
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotRuntimeHandler } from "@copilotkit/runtime/v2"; // ADDED: handler (the snippet stops at the runtime)
import { LangGraphAgent } from "@copilotkit/runtime/langgraph"; // ADDED: `myAgent` is never defined

// ADDED: `myAgent` = the Dynamic Schema page's Deep Agent (backend/b/a2ui_dynamic.py, graph a2ui_dynamic).
const myAgent = new LangGraphAgent({
  deploymentUrl: "http://localhost:8243", // CHANGED: group B LangGraph server (never 8000)
  graphId: "a2ui_dynamic",
  langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
});

const runtime = new CopilotRuntime({
  agents: { default: myAgent },
  a2ui: { injectA2UITool: true },
  runner: new InMemoryAgentRunner(),
});

// ADDED: handler and exports as in the quickstart route.
const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-declarative-gen-ui", // CHANGED: own path so the quickstart runtime stays as is (doc: "/api/copilotkit")
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
