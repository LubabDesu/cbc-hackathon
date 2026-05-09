from fastapi import APIRouter

from app.models.schemas import ClimateSceneRequest, ClimateSceneResponse
from app.services.climate_scene import generate_scene_plan

router = APIRouter()


@router.post("/scene", response_model=ClimateSceneResponse)
async def create_climate_scene(request: ClimateSceneRequest) -> ClimateSceneResponse:
    return generate_scene_plan(request)
