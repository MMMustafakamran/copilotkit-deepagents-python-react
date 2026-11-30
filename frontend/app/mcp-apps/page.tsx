// ADDED: route for https://docs.copilotkit.ai/deepagents/generative-ui/mcp-apps. "A plain <CopilotChat /> is
// enough ... In your app, render <CopilotChat /> in its place"; the page shows no page or provider.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function McpAppsRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-mcp-apps">
      <div style={{ height: "100vh" }}>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKit>
  );
}
