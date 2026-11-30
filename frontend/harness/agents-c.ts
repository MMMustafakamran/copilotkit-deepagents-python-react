// CHANGED: agent names the guide pages use but no doc step registers. One group file per builder.
// Group C: graphs served by backend/c/langgraph.json (LangGraph API server on port 8244).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in the group's langgraph.json.
const at = (graphId: string, port = 8244) =>
  new LangGraphAgent({ deploymentUrl: `http://localhost:${port}`, graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  "shared-state": at("shared_state"), // shared-state (the page's agentId is "sample_agent")
  "state-streaming": at("state_streaming"), // shared-state/streaming (the page's agentId is "sample_agent")
  "gen-ui-interrupt": at("interrupt_agent"), // human-in-the-loop, human-in-the-loop/useInterrupt (the page's own id)
  "interrupt-headless": at("interrupt_agent"), // human-in-the-loop/headless (no agent on the page)
  "governed-actions": at("governed_actions"), // human-in-the-loop/governed-actions
  webmcp: at("sample_agent", 8242), // webmcp ("keep your existing agent": the quickstart agent)
};
