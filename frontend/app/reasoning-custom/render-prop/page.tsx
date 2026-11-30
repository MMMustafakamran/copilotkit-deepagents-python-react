// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages ("Render-Prop Children"), verbatim.
"use client"; // CHANGED: Next route needs a client component
import {
  CopilotChatReasoningMessage,
} from "@copilotkit/react-core/v2";
import { CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function MyReasoningLayout(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  return (
    <CopilotChatReasoningMessage {...props}>
      {({ header, toggle }) => (
        <div className="rounded-lg border bg-yellow-50 my-2">
          {header}
          {toggle}
        </div>
      )}
    </CopilotChatReasoningMessage>
  );
}

// CHANGED: the page's bare <CopilotChat .../> expression, returned from the route component.
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
<CopilotChat
  messageView={{
    reasoningMessage: MyReasoningLayout as typeof CopilotChatReasoningMessage,
  }}
/>
    </div>
  );
}
