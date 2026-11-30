// Doc: https://docs.copilotkit.ai/deepagents/shared-state/streaming ("Render the state in the UI", app/page.tsx),
// verbatim; plus an ADDED provider + chat to talk to the agent.
"use client"; // ADDED: App Router page using hooks needs a client boundary

import { useAgent } from "@copilotkit/react-core/v2";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: provider + chat (the page shows neither)

function YourMainContent() {
  const { agent } = useAgent({
    agentId: "state-streaming", // CHANGED: this page's Deep Agent (doc: "sample_agent", the quickstart agent)
  });

  const state = (agent.state ?? {}) as {
    searches?: { query: string; done: boolean }[];
  };
  const searches = state.searches ?? [];

  return (
    <div>
      {searches.map((search, index) => (
        <div key={index}>
          {search.done ? "✅" : "⏳"} {search.query}
        </div>
      ))}
    </div>
  );
}

// ADDED: the page never shows where YourMainContent is mounted; main content beside a chat.
export default function StateStreamingRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="state-streaming">
      <div style={{ display: "flex", height: "100vh" }}>
        <main style={{ flex: 1, padding: 24 }}>
          <YourMainContent />
        </main>
        <div style={{ width: 440, borderLeft: "1px solid #e5e5e5" }}>
          <CopilotChat agentId="state-streaming" className="h-full" />
        </div>
      </div>
    </CopilotKit>
  );
}
