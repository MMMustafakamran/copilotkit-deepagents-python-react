// CHANGED: agent names the generative UI pages use but no doc step registers. One group file per builder.
// Group B: graphs served by backend/b/langgraph.json (LangGraph API server on port 8243).
import { LangGraphAgent } from "@copilotkit/runtime/langgraph";

// CHANGED: group server port (never 8000); graphId = the key in backend/b/langgraph.json.
const at = (graphId: string) =>
  new LangGraphAgent({ deploymentUrl: "http://localhost:8243", graphId, langsmithApiKey: "" });

export const harnessAgents: Record<string, LangGraphAgent> = {
  "gen-ui-tool-based": at("gen_ui_tool_based"), // generative-ui/tool-based
  "tool-rendering": at("tool_rendering"), // generative-ui/tool-rendering (the page's own agent="default")
  "state-rendering": at("state_rendering"), // generative-ui/state-rendering (the page's own agentId="sample_agent")
  "json-render": at("json_render"), // generative-ui/json-render
  hashbrown: at("hashbrown"), // generative-ui/hashbrown
};
