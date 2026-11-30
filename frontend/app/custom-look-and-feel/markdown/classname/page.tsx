// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/markdown ("Restyle the whole markdown block"), verbatim
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2";

export default function Page() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
  );
}
