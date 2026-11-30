// Doc: https://docs.copilotkit.ai/deepagents/quickstart ("Setup Copilot Runtime", Deep Agent tab), verbatim.
import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";
// CHANGED: the guide pages use other agent names (agent="..." / agentId) that no doc step registers;
// each maps to a graph on its group's LangGraph server (8242 / 8243 / 8244).
import { harnessAgents as ga } from "../../../../harness/agents-a";
import { harnessAgents as gb } from "../../../../harness/agents-b";
import { harnessAgents as gb2 } from "../../../../harness/agents-b2";
import { harnessAgents as gc } from "../../../../harness/agents-c";

const runtime = new CopilotRuntime({
    agents: {
        sample_agent: new LangGraphAgent({
            deploymentUrl: process.env.LANGGRAPH_DEPLOYMENT_URL || "http://localhost:8123", // CHANGED: LANGGRAPH_DEPLOYMENT_URL=http://localhost:8242 in .env.local
            graphId: "sample_agent",
            langsmithApiKey: process.env.LANGSMITH_API_KEY || "",
        }),
        ...ga, ...gb, ...gb2, ...gc, // CHANGED: guide page agents (see above)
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
  basePath: "/api/copilotkit",
});

export const GET = handler;
export const POST = handler;
export const PATCH = handler;
export const DELETE = handler;
