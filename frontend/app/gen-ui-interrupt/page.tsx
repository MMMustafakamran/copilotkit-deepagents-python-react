// Doc: https://docs.copilotkit.ai/deepagents/human-in-the-loop/useInterrupt and /human-in-the-loop (same code on both
// pages, "Handle the interrupt in your frontend", app/page.tsx), verbatim; the doc's `// ...` gaps are filled with
// an ADDED page with the provider and a chat.
"use client"; // ADDED: App Router page using hooks needs a client boundary

import { useInterrupt } from "@copilotkit/react-core/v2";
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: provider + chat (the page shows neither)

// ...

const YourMainContent = () => {
  // ...

  // styles omitted for brevity
  useInterrupt({
    render: ({ event, resolve }) => (
      <div>
        <p>{event.value}</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          resolve((e.target as HTMLFormElement).response.value);
        }}>
          <input type="text" name="response" placeholder="Enter your response" />
          <button type="submit">Submit</button>
        </form>
      </div>
    )
  });

  // ...

  return <div>{/* ... */}</div>
}

// ADDED: the page's provider ("When your app already selects an agent in its CopilotKit provider,
// useInterrupt uses that agent"); CHANGED: agent "gen-ui-interrupt" = this page's Deep Agent.
export default function InterruptRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="gen-ui-interrupt">
      <div style={{ height: "100vh" }}>
        <YourMainContent />
        <CopilotChat className="h-full" /> {/* ADDED: the chat the interrupt renders in */}
      </div>
    </CopilotKit>
  );
}
