# Doc: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema ("Register the tool with your
# Deep Agent", apps/agent/main.py), verbatim. The page's `...` placeholders (other tools, model, prompt) are
# left as published: as written this does not run (FINDINGS.md, Fixed Schema A2UI). Not registered in
# backend/b/langgraph.json.
from deepagents import create_deep_agent
from src.a2ui_fixed_schema import search_flights

agent = create_deep_agent(
    tools=[search_flights, ...],
    ...
)
