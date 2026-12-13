"""Future provider boundary. Phase 1 never calls a model or requires credentials."""

from typing import Protocol


class ModelProvider(Protocol):
    async def explain(self, *, educational_prompt: str) -> str: ...
