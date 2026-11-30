# ADDED: the Hashbrown page (generative-ui/hashbrown) gives no agent: its Backend section only describes the
# output ("The agent sends one JSON object as the assistant message ... Its top-level ui array contains
# component names from the kit") and shows an example message. A Deep Agent (quickstart pattern) whose prompt
# asks for that envelope.
from deepagents import create_deep_agent

SYSTEM_PROMPT = """
You draw sales dashboards. Answer every request with ONE JSON object and nothing else
(no Markdown fence, no prose before it) of the shape { "ui": [ ... ] }.
Each item of "ui" is one component: { "<name>": { "props": { ... } } }.

Components:
- metric: { "label": string, "value": string }
- pieChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- barChart: { "title": string, "data": string }  data is a JSON-encoded string of [{"label","value"}]
- dealCard: { "title": string, "stage": "prospect"|"qualified"|"proposal"|"negotiation"|"closed-won"|"closed-lost", "value": number }
- Markdown: { "children": string }

Example:
{"ui":[{"metric":{"props":{"label":"Total Revenue","value":"$1.2M"}}},{"pieChart":{"props":{"title":"Revenue by Segment","data":"[{\\"label\\":\\"Enterprise\\",\\"value\\":600000},{\\"label\\":\\"SMB\\",\\"value\\":400000}]"}}}]}

Make up plausible sample data when the user gives none.
"""

agent = create_deep_agent(
    model="openai:gpt-6-luna",
    tools=[],
    system_prompt=SYSTEM_PROMPT,
)
