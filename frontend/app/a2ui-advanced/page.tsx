// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/advanced ("Custom A2UI Progress Renderer" >
// "Pass it to the provider", src/app/page.tsx), verbatim.
"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { A2UIProgress } from "@/components/a2ui-progress";

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-declarative-gen-ui" // CHANGED: the Dynamic Schema runtime with A2UI on (doc: "/api/copilotkit")
      a2ui={{ loadingComponent: A2UIProgress }}
    >
      <div style={{ height: "100vh", display: "flex" }}>{/* ADDED: full-height layout */}
        <CopilotChat className="flex-1" />
      </div>
    </CopilotKit>
  );
}
