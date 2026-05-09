from typing import Literal

from pydantic import BaseModel, Field


class BiasFinding(BaseModel):
    label: str
    severity: Literal["low", "medium", "high"]
    explanation: str
    evidence: str
    suggestion: str


class BiasAnalysisRequest(BaseModel):
    text: str = Field(min_length=20)
    grade_level: str | None = None
    subject: str | None = None


class BiasAnalysisResponse(BaseModel):
    summary: str
    neutrality_score: int = Field(ge=0, le=100)
    findings: list[BiasFinding]


class RewriteRequest(BaseModel):
    text: str = Field(min_length=20)
    mode: Literal["neutral", "balanced"] = "neutral"
    preserve_reading_level: bool = True


class RewriteResponse(BaseModel):
    rewritten_text: str
    rationale: list[str]


class ClimateSceneRequest(BaseModel):
    location: str = Field(min_length=2)
    timeframe_years: int = Field(default=30, ge=5, le=100)
    scenario: Literal["current_trajectory", "moderate_mitigation", "high_emissions"] = (
        "current_trajectory"
    )
    community_notes: str | None = None


class ClimateSceneResponse(BaseModel):
    scene_prompt: str
    narration_script: str
    risk_factors: list[str]
    provider_payload: dict[str, str | int | float | bool | None]
