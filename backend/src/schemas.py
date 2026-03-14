"""Pydantic models for request/response. Mirrors frontend Zod contract."""

from pydantic import BaseModel, ConfigDict, Field


class AnalyzeRequest(BaseModel):
    """Request body for POST /analyze. Accepts camelCase from frontend."""

    model_config = ConfigDict(populate_by_name=True)

    user_story: str = Field(..., min_length=1, alias="userStory", description="User story text")
    tech_stack: str = Field(..., min_length=1, alias="techStack", description="Tech stack (e.g. comma-separated)")
    context: str | None = Field(default=None, description="Optional context")


class AnalyzeResponse(BaseModel):
    """Response from /analyze. Contract shared with frontend Zod. Serializes as camelCase."""

    model_config = ConfigDict(populate_by_name=True, serialize_by_alias=True)

    r_and_d: str = Field(..., alias="rAndD", description="R&D notes (new libraries/tools)")
    developing_steps: list[str] = Field(..., alias="developingSteps", description="Ordered development steps")
    library_download_steps: list[str] = Field(..., alias="libraryDownloadSteps", description="Steps to install libraries")
    ide_prompt: str = Field(..., alias="idePrompt", description="Prompt for IDE to start building the feature")
