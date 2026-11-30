// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots ("Custom Components", page.tsx), verbatim.
"use client"; // CHANGED: Next route needs a client component
import {
  CopilotChat,
  CopilotChatMessageView,
  type CopilotChatMessageViewProps,
} from "@copilotkit/react-core/v2";

const CustomMessageView = ({ messages, isRunning }: CopilotChatMessageViewProps) => (
  <div className="space-y-4 p-6">
    {messages?.map((msg) => (
      <div key={msg.id} className={msg.role === "user" ? "text-right" : "text-left"}>
        {typeof msg.content === "string" ? msg.content : null}
      </div>
    ))}
    {isRunning && <div className="animate-pulse">Thinking...</div>}
  </div>
);

export function Chat() {
  return <CopilotChat messageView={CustomMessageView as typeof CopilotChatMessageView} />;
}

// ADDED: route export (the page shows only the Chat component).
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
      <Chat />
    </div>
  );
}
