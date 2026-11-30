// Doc: https://docs.copilotkit.ai/deepagents/frontend-tools (step 3 "Register a tool in the browser", page.tsx), verbatim
// except the "// ..." placeholders. Agent: backend/a/frontend_tools.py (steps 1 and 2).
"use client"; // CHANGED: Next route needs a client component
import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: provider + a chat to ask the agent from (the page's "// ..." parts)

export function Page() {
  // ...

  useFrontendTool({
    name: "sayHello",
    description: "Say hello to the user",
    parameters: z.object({
      name: z.string().describe("The name of the user to say hello to"),
    }),
    handler: async ({ name }) => {
      alert(`Hello, ${name}!`);
      return `Said hello to ${name}!`;
    },
  });

  // ...
  return <div style={{ height: "100vh" }}><CopilotChat agentId="frontend_tools" /></div>; // ADDED: the page's "// ..." leaves out what Page renders
}

// ADDED: route export, on the page's own agent (graph "frontend_tools", registered in harness/agents-a.ts).
export default function FrontendToolsRoute() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="frontend_tools">
      <Page />
    </CopilotKit>
  );
}
