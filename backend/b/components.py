# ADDED: the agent for the Components and surfaces pages (generative-ui/components and its sub-pages). Those
# pages say "Already have CopilotKit running? Do step 3 only ... Your agent must pass the run's tools and
# context to its model ... add CopilotKitMiddleware", but give no Deep Agent. This is the CopilotKitMiddleware
# Deep Agent pattern from the Frontend Tools page (Python tab), with a neutral prompt.
from deepagents import create_deep_agent
from copilotkit import CopilotKitMiddleware

agent = create_deep_agent(
    model="openai:gpt-6-luna",
    tools=[],
    middleware=[CopilotKitMiddleware()],
    system_prompt="You are a helpful assistant. When a visual answer helps, render it with generative UI.",
)
