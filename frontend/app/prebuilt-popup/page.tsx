// Doc: https://docs.copilotkit.ai/deepagents/prebuilt-components/popup ("Basic setup"), imports verbatim; the render is ADDED.
"use client"; // CHANGED: Next route needs a client component
import { CopilotKit, CopilotPopup } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: the page shows only the two import lines; "The example below opens the popup by default and customizes
// the input placeholder via labels" has no example under it. The render below follows that prose, on the
// quickstart's agent. <MainContent /> is the page's "your own content".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="sample_agent">
      <main style={{ padding: 24 }}>
        <h1>Your App</h1>
      </main>
      <CopilotPopup
        agentId="sample_agent"
        defaultOpen={true}
        labels={{ chatInputPlaceholder: "Ask me anything..." }}
      />
    </CopilotKit>
  );
}
