// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/slots ("Tailwind Classes", page.tsx), verbatim.
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2";

export function Chat() {
  return (
    <CopilotChat
      messageView="bg-gray-50 dark:bg-gray-900 p-4"
      input="border-2 border-blue-400 rounded-xl"
    />
  );
}

// ADDED: route export (the page shows only the Chat component); full height so the message view is visible.
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
      <Chat />
    </div>
  );
}
