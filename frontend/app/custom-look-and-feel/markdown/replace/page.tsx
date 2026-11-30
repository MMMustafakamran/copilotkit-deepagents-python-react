// Doc: https://docs.copilotkit.ai/deepagents/custom-look-and-feel/markdown ("Replace the renderer"), verbatim
"use client"; // CHANGED: Next route needs a client component
import { CopilotChat } from "@copilotkit/react-core/v2";

const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);

export default function Page() {
  return (
    <CopilotChat
      messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
    />
  );
}
