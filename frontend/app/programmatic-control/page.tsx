// Doc: https://docs.copilotkit.ai/deepagents/programmatic-control (route wrapper for AgentTrigger; ADDED, see below)
"use client";
// ADDED: the page shows AgentTrigger but not where to mount it or which agentId to pass. Provider + a chat
// (to see the messages the button sends; the page says to render agent.messages yourself). The page gives no
// agent: the quickstart's sample_agent.
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import { AgentTrigger } from "./AgentTrigger";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="sample_agent">
      <div style={{ padding: 12 }}>
        <AgentTrigger agentId="sample_agent" />
      </div>
      <div style={{ height: "85vh" }}>
        <CopilotChat agentId="sample_agent" />
      </div>
    </CopilotKit>
  );
}
