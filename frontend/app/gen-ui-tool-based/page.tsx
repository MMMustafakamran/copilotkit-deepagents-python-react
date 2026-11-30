// ADDED: route for https://docs.copilotkit.ai/deepagents/generative-ui/tool-based. The page never shows where
// its Page component is mounted; a provider around it.
"use client";

import { CopilotKit } from "@copilotkit/react-core/v2";
import { Page } from "./doc-page";

export default function ToolBasedRoute() {
  return (
    // CHANGED: agent id of this page's Deep Agent (backend/b/gen_ui_tool_based.py)
    <CopilotKit runtimeUrl="/api/copilotkit" agent="gen-ui-tool-based">
      <div style={{ height: "100vh" }}>
        <Page />
      </div>
    </CopilotKit>
  );
}
