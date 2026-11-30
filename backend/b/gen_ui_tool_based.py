# Doc: https://docs.copilotkit.ai/deepagents/generative-ui/tool-based ("How it works in code"), Python tab, verbatim:
#   step 1 "Wire CopilotKit middleware into your agent" (agent.py) and
#   step 2 "Tell the model when to call it" (agent.py, SYSTEM_PROMPT).
# CHANGED: step 2's SYSTEM_PROMPT is placed above step 1's create_deep_agent call; in the doc's order
#   (step 1 first) agent.py reads SYSTEM_PROMPT before it is defined.
SYSTEM_PROMPT = """
You are a data visualization assistant.

When the user asks for a chart, call `render_bar_chart` with a concise
title and a `data` array of `{label, value}` items.

Keep chat responses brief and let the chart do the talking.
"""

from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware

agent = create_deep_agent(
    model="openai:gpt-6-luna",
    tools=[],  # Backend tools go here
    middleware=[CopilotKitMiddleware()],
    system_prompt=SYSTEM_PROMPT,
)
