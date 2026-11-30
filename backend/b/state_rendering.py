# Doc: https://docs.copilotkit.ai/deepagents/generative-ui/state-rendering ("Declare the shared state on your
# Deep Agent"), Python tab (agent.py), verbatim.
from typing import Any, Literal, NotRequired

from copilotkit import CopilotKitMiddleware, CopilotKitState
from deepagents import create_deep_agent
from langchain_openai import ChatOpenAI
from langchain.agents.middleware import AgentMiddleware

class AgentState(CopilotKitState):
    language: NotRequired[Literal["english", "spanish"]]

class LanguageStateMiddleware(AgentMiddleware[AgentState, Any]):
    state_schema = AgentState

agent = create_deep_agent(
    model=ChatOpenAI(model="gpt-6-luna", reasoning_effort="none"),
    middleware=[
        LanguageStateMiddleware(),
        CopilotKitMiddleware(expose_state=["language"]),
    ],
    system_prompt=(
        "You are a helpful assistant. Current agent state contains "
        "language. Always answer in that language."
    ),
)
