from fastapi import APIRouter

from app.models.schemas import BiasAnalysisRequest, BiasAnalysisResponse, RewriteRequest, RewriteResponse
from app.services.textbook_bias import analyze_bias, rewrite_text

router = APIRouter()


@router.post("/analyze", response_model=BiasAnalysisResponse)
async def analyze_textbook(request: BiasAnalysisRequest) -> BiasAnalysisResponse:
    return analyze_bias(request)


@router.post("/rewrite", response_model=RewriteResponse)
async def rewrite_textbook(request: RewriteRequest) -> RewriteResponse:
    return rewrite_text(request)
