// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/reasoning-messages ("Custom Header"), verbatim.
// The page gives no agent: this route runs on the root provider's agent (the quickstart's sample_agent).
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function CustomHeader({
  isOpen,
  label,
  hasContent,
  isStreaming,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen?: boolean;
  label?: string;
  hasContent?: boolean;
  isStreaming?: boolean;
}) {
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium"
      {...props}
    >
      {isStreaming ? "🧠" : "💡"}
      <span>{label}</span>
      {hasContent && (
        <span className="ml-auto text-xs">{isOpen ? "Hide" : "Show"}</span>
      )}
    </button>
  );
}

// CHANGED: the page's bare <CopilotChat .../> expression, returned from the route component.
export default function Page() {
  return (
    <div style={{ height: "100vh" }}>
<CopilotChat
  messageView={{
    reasoningMessage: { header: CustomHeader },
  }}
/>
    </div>
  );
}
