// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages ("Custom Content"), verbatim.
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2"; // ADDED: the snippet uses CopilotChat without importing it

function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}

// CHANGED: the page's bare <CopilotChat .../> expression, returned from the route component.
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
<CopilotChat
  messageView={{
    reasoningMessage: { contentView: CustomContent },
  }}
/>
    </div>
  );
}
