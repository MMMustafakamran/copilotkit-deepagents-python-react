// Doc: https://docs.copilotkit.ai/deepagents/prebuilt-components/chat ("Basic setup"), imports verbatim; the render is ADDED.
"use client"; // CHANGED: Next route needs a client component
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

// ADDED: the page shows only the two import lines; its "Code example" section has no code. The render below
// follows the page's prose ("Wrap your app in <CopilotKit> once ... render <CopilotChat>"), on the quickstart's agent.
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="sample_agent">
      <div style={{ height: "100vh" }}>
        <CopilotChat agentId="sample_agent" />
      </div>
    </CopilotKit>
  );
}
