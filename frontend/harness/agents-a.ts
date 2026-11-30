// CHANGED: agent names the group A guide pages use but no doc step registers. One group file per builder.
// Group A: Deep Agent graphs served by backend/a/langgraph.json (`langgraph dev` on port 8242).
// Pages that give no Deep Agent of their own run on the quickstart's sample_agent (root /api/copilotkit route).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/a/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8242", graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  "my-agent": at("sample_agent"), // multimodal-attachments (the page assumes "a working CopilotChat" on agentId "my-agent")
  frontend_tools: at("frontend_tools"), // frontend-tools (backend/a/frontend_tools.py, the page's steps 1-2)
};
