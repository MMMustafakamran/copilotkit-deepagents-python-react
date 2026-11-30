// Doc: https://docs.copilotkit.ai/deepagents/quickstart, app/page.tsx + the app/providers.tsx provider, for the FastAPI tab.
// CHANGED: the root layout's provider serves the Deep Agent tab's runtime; this route wraps the same page in the
// doc's provider pointed at the FastAPI tab's runtime (/api/copilotkit-fastapi).
"use client";

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { useDefaultRenderTool } from "@copilotkit/react-core/v2";

function Page() {
    useDefaultRenderTool({
        render: ({ name, status, parameters, result }) => (
            <details>
                <summary>
                    {status === "complete" ? `Called ${name}` : `Calling ${name}`}
                </summary>
                <p>Status: {status}</p>
                <p>Args: {JSON.stringify(parameters)}</p>
                <p>Result: {JSON.stringify(result)}</p>
            </details>
        ),
    });

    return (
        <main>
            <h1>Your App</h1>
            <CopilotSidebar />
        </main>
    );
}

export default function QuickstartFastApi() {
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-fastapi" agentId="sample_agent" useSingleEndpoint={false}>
      <Page />
    </CopilotKitProvider>
  );
}
