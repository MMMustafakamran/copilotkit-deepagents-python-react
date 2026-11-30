// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/css ("Custom Labels" + the v2 CSS snippets in ./globals.css), verbatim.
// The v1-only snippets (CopilotKitCSSProperties from @copilotkit/react-ui, the `icons` prop) are not used:
// the page says they apply only to the deprecated v1 package.
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2";
import "./globals.css"; // CHANGED: the page's globals.css snippets, kept next to this route

export default function Page() {
  return (
    // ADDED: the `.my-chat` wrapper the page's scoped rule (`.my-chat [data-copilotkit]`) targets; the page never shows it.
    <div className="my-chat" style={{ height: "100vh" }}>
      {/* --- Doc ("Custom Labels") --- */}
<CopilotChat
  labels={{
    welcomeMessageText: "Hello! How can I help you today?",
    modalHeaderTitle: "My Copilot",
    chatInputPlaceholder: "Ask me anything!",
  }}
/>
      {/* --- end doc --- */}
    </div>
  );
}
