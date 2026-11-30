// Doc: https://docs.copilotkit.ai/deepagents/prebuilt-components/sidebar ("Basic setup"), imports verbatim; the render is ADDED.
"use client"; // CHANGED: Next route needs a client component
import { CopilotKit, CopilotSidebar } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: the page shows only the two import lines; "The example below opens the sidebar by default and targets
// a named agent" has no example under it. The render below follows the page's prose (sidebar as a sibling of the
// main content, defaultOpen, agentId), on the quickstart's agent. <MainContent /> is the page's "your own content".
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="sample_agent">
      <main style={{ padding: 24 }}>
        <h1>Your App</h1>
      </main>
      <CopilotSidebar agentId="sample_agent" defaultOpen={true} />
    </CopilotKit>
  );
}
