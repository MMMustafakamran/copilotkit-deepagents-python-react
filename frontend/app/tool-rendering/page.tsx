// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/tool-rendering ("Per-tool renderers", app/page.tsx), verbatim.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { ToolRenderers } from "./app/tool-renderers"; // CHANGED: path (the doc's app/ folder sits inside this route)

export default function Page() {
  return (
    // Use the agent name you registered on CopilotRuntime
    // CHANGED: agent "tool-rendering" (doc: "default"), this page's Deep Agent (backend/b/tool_rendering.py)
    <CopilotKit runtimeUrl="/api/copilotkit" agent="tool-rendering">
      <ToolRenderers />
      <CopilotChat agentId="tool-rendering" />
    </CopilotKit>
  );
}
