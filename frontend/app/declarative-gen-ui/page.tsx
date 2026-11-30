// ADDED: route for https://docs.copilotkit.ai/deepagents/generative-ui/a2ui and /a2ui/dynamic-schema. The Deep
// Agents Dynamic Schema page shows no definitions, renderers, catalog or provider code ("In your app, use your
// own runtime URL and your own chat"); with no catalog, A2UI is turned on from the runtime
// (app/api/copilotkit-declarative-gen-ui). A plain provider + chat, as the A2UI page describes.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function A2UIDynamicRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-declarative-gen-ui">
      <div style={{ height: "100vh" }}>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKit>
  );
}
