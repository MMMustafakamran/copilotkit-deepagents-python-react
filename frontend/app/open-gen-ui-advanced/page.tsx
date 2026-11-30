// ADDED: route for https://docs.copilotkit.ai/deepagents/generative-ui/open-generative-ui ("Pass the array to
// openGenerativeUI.sandboxFunctions on CopilotKit:" - the Deep Agents page shows no code for it). The provider
// prop as that sentence names it.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { openGenUiSandboxFunctions } from "./sandbox-functions";

export default function OpenGenUiSandboxRoute() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-ogui"
      openGenerativeUI={{ sandboxFunctions: openGenUiSandboxFunctions }}
    >
      <div style={{ height: "100vh" }}>
        <CopilotChat className="h-full" />
      </div>
    </CopilotKit>
  );
}
