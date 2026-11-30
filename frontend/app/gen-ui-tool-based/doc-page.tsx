// Doc: https://docs.copilotkit.ai/deepagents/generative-ui/tool-based ("Register a tool in the browser",
// page.tsx, and the useComponent import), verbatim where shown.
// CHANGED: file name doc-page.tsx (doc: page.tsx); a Next.js route's page.tsx may not export `Page`.
"use client";

import { z } from "zod";
import { useFrontendTool } from "@copilotkit/react-core/v2";
import { useComponent } from "@copilotkit/react-core/v2";
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: a chat (the snippet's "// ..." parts)
import { BarChart, barChartPropsSchema } from "./bar-chart";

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

  // ADDED: "Pass the schema and your component to useComponent:" - the page shows no code for this call.
  useComponent({
    name: "render_bar_chart",
    description: "Display a bar chart with labeled numeric values.",
    parameters: barChartPropsSchema,
    render: BarChart,
  });

  // ...
  return <CopilotChat agentId="gen-ui-tool-based" className="h-full" />; // ADDED: a chat (CHANGED: agent id)
}
