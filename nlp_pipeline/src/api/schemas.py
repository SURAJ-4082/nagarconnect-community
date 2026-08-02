from pydantic import BaseModel, Field


class ComplaintRequest(BaseModel):
    complaint: str = Field(
        ...,
        min_length=10,
        max_length=1000,
        description="Community complaint submitted by a citizen",
        examples=["Garbage is overflowing near Ratna Park."]
    )


class PredictionResponse(BaseModel):
    complaint: str
    predicted_category: str
    confidence: float | None


# NEW MODEL
class ScoreBreakdown(BaseModel):
    category: int
    keywords: int
    location: int
    public_impact: int


class AnalysisResponse(BaseModel):
    complaint: str
    predicted_category: str
    confidence: float | None

    keywords: list[str]
    location: str | None

    priority: str
    priority_score: int

    score_breakdown: ScoreBreakdown