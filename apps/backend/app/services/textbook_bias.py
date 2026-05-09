from app.models.schemas import (
    BiasAnalysisRequest,
    BiasAnalysisResponse,
    BiasFinding,
    RewriteRequest,
    RewriteResponse,
)


def analyze_bias(request: BiasAnalysisRequest) -> BiasAnalysisResponse:
    """Deterministic placeholder until an LLM provider is connected."""
    excerpt = request.text.strip().replace("\n", " ")[:180]
    subject = request.subject or "the provided textbook passage"

    return BiasAnalysisResponse(
        summary=f"Initial scaffold analysis for {subject}. Replace this with provider output.",
        neutrality_score=72,
        findings=[
            BiasFinding(
                label="Single-perspective framing",
                severity="medium",
                explanation="The passage appears to present one interpretation without naming alternatives.",
                evidence=excerpt,
                suggestion="Add context from multiple affected groups and separate claims from interpretation.",
            )
        ],
    )


def rewrite_text(request: RewriteRequest) -> RewriteResponse:
    mode_label = "balanced" if request.mode == "balanced" else "neutral"
    rewritten = (
        f"[{mode_label.title()} draft] {request.text.strip()}\n\n"
        "This placeholder keeps the original content visible while the real rewrite provider is wired."
    )

    return RewriteResponse(
        rewritten_text=rewritten,
        rationale=[
            "Preserved the core factual claims.",
            "Flagged where provider logic should add missing context and reduce loaded wording.",
        ],
    )
