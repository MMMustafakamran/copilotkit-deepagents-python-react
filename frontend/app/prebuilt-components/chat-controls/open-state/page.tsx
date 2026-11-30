// Doc: https://docs.copilotkit.ai/deepagents/prebuilt-components/chat-controls ("Control the open state")
"use client"; // CHANGED: Next route needs a client component
import { useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-core/v2";

function Layout() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <nav>
        <button onClick={() => setChatOpen(true)}>Ask the assistant</button>
      </nav>
      <CopilotSidebar open={chatOpen} onOpenChange={setChatOpen} />
    </>
  );
}

export default Layout; // CHANGED: route export
