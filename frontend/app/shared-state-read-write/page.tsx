// Doc: https://docs.copilotkit.ai/deepagents/shared-state ("Read and write the state in your UI", ui/app/page.tsx),
// verbatim; plus an ADDED provider + chat to talk to the agent.
"use client"; // ADDED: App Router page using hooks needs a client boundary

import { useAgent } from "@copilotkit/react-core/v2";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: provider + chat (the page shows neither)

function YourMainContent() {
  const { agent } = useAgent({
    agentId: "shared-state", // CHANGED: this page's Deep Agent (doc: "sample_agent", the quickstart agent)
  });

  const language = (agent.state.language as string) ?? "english";

  const toggleLanguage = () => {
    agent.setState({ language: language === "english" ? "spanish" : "english" });
  };

  return (
    // style excluded for brevity
    <div>
      <h1>Your main content</h1>
      <p>Language: {language}</p>
      <button onClick={toggleLanguage}>Toggle Language</button>
    </div>
  );
}

// ADDED: the page never shows where YourMainContent is mounted; main content beside a chat.
export default function SharedStateRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="shared-state">
      <div style={{ display: "flex", height: "100vh" }}>
        <div style={{ flex: 1, padding: 24 }}>
          <YourMainContent />
        </div>
        <div style={{ width: 440, borderLeft: "1px solid #e5e5e5" }}>
          <CopilotChat agentId="shared-state" className="h-full" />
        </div>
      </div>
    </CopilotKit>
  );
}
