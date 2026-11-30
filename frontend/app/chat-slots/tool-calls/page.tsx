// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots ("Tool calls", page.tsx), verbatim.
"use client"; // CHANGED: Next route needs a client component
import {
  CopilotChat,
  CopilotChatToolCallsView,
  type CopilotChatToolCallsViewProps,
} from "@copilotkit/react-core/v2";

const CustomToolCallsView = (props: CopilotChatToolCallsViewProps) => (
  <div className="rounded-lg border border-dashed p-2">
    <CopilotChatToolCallsView {...props} />
  </div>
);

export function Chat() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { toolCallsView: CustomToolCallsView },
      }}
    />
  );
}

// ADDED: route export (the page shows only the Chat component).
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
      <Chat />
    </div>
  );
}
