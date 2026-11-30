// ADDED: route for https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui ("Drop <CopilotChat />
// into the page": "Wrap your app in CopilotKit and render <CopilotChat />"; the Deep Agents page shows no code
// for it). The optional designSkill is left out.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";

export default function OpenGenUiRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-ogui">
      <div style={{ height: "100vh" }}>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKit>
  );
}
