/**
 * Group B1 pages (generative UI: tool-based, tool rendering, state rendering, JSON Render, Hashbrown,
 * MCP Apps, Open Generative UI) of docs.copilotkit.ai/deepagents. Spread into PAGES in pages.config.ts.
 * Graphs: backend/b/langgraph.json (LangGraph API server on 8243); agent names on the main runtime in
 * frontend/harness/agents-b.ts. MCP Apps and Open Generative UI use their own runtimes
 * (frontend/app/api/copilotkit-mcp-apps, copilotkit-ogui) on the quickstart Deep Agent (backend/a, 8242).
 * Tool Call Rendering: the default and custom catch-all sections show no code for Deep Agents (no route).
 */
const LONG = { replyStartMs: 180000, replyStreamMs: 180000 };

export const PAGES_B = [
  {
    id: 'tool-based', name: 'Generative UI - Components as Tools', videoName: 'ComponentsAsTools',
    docPath: 'generative-ui/tool-based', route: 'gen-ui-tool-based',
    ideFile: 'frontend/app/gen-ui-tool-based/doc-page.tsx', startLine: 1, endLine: 37,
    extraTabs: [
      { filePath: 'frontend/app/gen-ui-tool-based/bar-chart.tsx', startLine: 1, endLine: 35 },
      { filePath: 'frontend/app/gen-ui-tool-based/page.tsx', startLine: 1, endLine: 17 },
      { filePath: 'backend/b/gen_ui_tool_based.py', startLine: 1, endLine: 23 },
    ],
    prompt: 'Show me a bar chart of quarterly sales for Q1, Q2, Q3 and Q4.',
  },
  {
    id: 'tool-rendering', name: 'Generative UI - Tool Call Rendering', videoName: 'ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: 'tool-rendering',
    ideFile: 'frontend/app/tool-rendering/app/tool-renderers.tsx', startLine: 1, endLine: 70,
    extraTabs: [
      { filePath: 'frontend/app/tool-rendering/components/weather-card.tsx', startLine: 1, endLine: 47 },
      { filePath: 'frontend/app/tool-rendering/page.tsx', startLine: 1, endLine: 16 },
      { filePath: 'backend/b/tool_rendering.py', startLine: 1, endLine: 18 },
    ],
    prompt: "What's the weather in San Francisco?",
  },
  {
    id: 'state-rendering', name: 'Generative UI - State Rendering', videoName: 'StateRendering',
    docPath: 'generative-ui/state-rendering', route: 'state-rendering',
    ideFile: 'frontend/app/state-rendering/page.tsx', startLine: 1, endLine: 43,
    extraTabs: [{ filePath: 'backend/b/state_rendering.py', startLine: 1, endLine: 26 }],
    // The take clicks "Toggle Language" (spanish) first, then asks.
    prompt: 'Say hello and tell me one fun fact about the moon.',
  },
  {
    id: 'json-render', name: 'Generative UI - JSON Render', videoName: 'JsonRender',
    docPath: 'generative-ui/json-render', route: 'declarative-json-render',
    ideFile: 'frontend/app/declarative-json-render/chat.tsx', startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: 'frontend/app/declarative-json-render/json-render-renderer.tsx', startLine: 1, endLine: 54 },
      { filePath: 'frontend/app/declarative-json-render/catalog.ts', startLine: 1, endLine: 22 },
      { filePath: 'frontend/app/declarative-json-render/registry.tsx', startLine: 1, endLine: 40 },
      { filePath: 'backend/b/json_render.py', startLine: 1, endLine: 24 },
    ],
    prompt: 'Show me total revenue with a bar chart of revenue by region.',
    timeouts: LONG,
  },
  {
    id: 'hashbrown', name: 'Generative UI - Hashbrown', videoName: 'Hashbrown',
    docPath: 'generative-ui/hashbrown', route: 'declarative-hashbrown',
    ideFile: 'frontend/app/declarative-hashbrown/chat.tsx', startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: 'frontend/app/declarative-hashbrown/hashbrown-renderer.tsx', startLine: 1, endLine: 113 },
      { filePath: 'frontend/app/declarative-hashbrown/page.tsx', startLine: 1, endLine: 19 },
      { filePath: 'backend/b/hashbrown.py', startLine: 1, endLine: 29 },
    ],
    prompt: 'Show me a sales summary with a revenue metric and a pie chart by segment.',
    timeouts: LONG,
  },
  {
    id: 'mcp-apps', name: 'Generative UI - MCP Apps', videoName: 'McpApps',
    docPath: 'generative-ui/mcp-apps', route: 'mcp-apps',
    ideFile: 'frontend/app/api/copilotkit-mcp-apps/[[...slug]]/route.ts', startLine: 1, endLine: 50,
    extraTabs: [{ filePath: 'frontend/app/mcp-apps/page.tsx', startLine: 1, endLine: 15 }],
    prompt: 'Draw a simple flowchart with three steps with Excalidraw.',
    timeouts: LONG,
  },
  {
    id: 'open-generative-ui', name: 'Generative UI - Open Generative UI', videoName: 'OpenGenerativeUI',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui',
    ideFile: 'frontend/app/api/copilotkit-ogui/[[...slug]]/route.ts', startLine: 1, endLine: 29,
    extraTabs: [{ filePath: 'frontend/app/open-gen-ui/page.tsx', startLine: 1, endLine: 16 }],
    prompt: 'Build me a simple greeting card.',
    timeouts: LONG,
  },
  {
    id: 'open-generative-ui-advanced', name: 'Generative UI - Open Generative UI (sandbox functions)', videoName: 'OpenGenerativeUIAdvanced',
    docPath: 'generative-ui/open-generative-ui', route: 'open-gen-ui-advanced',
    ideFile: 'frontend/app/open-gen-ui-advanced/sandbox-functions.ts', startLine: 1, endLine: 17,
    extraTabs: [{ filePath: 'frontend/app/open-gen-ui-advanced/page.tsx', startLine: 1, endLine: 20 }],
    prompt: 'Build a small card with a button that calls notifyHost with the message hello from the sandbox.',
    timeouts: LONG,
  },
];
