from app.models.schemas import ClimateSceneRequest, ClimateSceneResponse


def generate_scene_plan(request: ClimateSceneRequest) -> ClimateSceneResponse:
    """Build a provider-ready scene plan without calling World Labs or ElevenLabs yet."""
    notes = f" Community context: {request.community_notes}" if request.community_notes else ""
    scene_prompt = (
        f"Create an explorable 3D scene of {request.location} {request.timeframe_years} years "
        f"from now under a {request.scenario.replace('_', ' ')} climate scenario.{notes} "
        "Show everyday civic infrastructure, visible climate stressors, and human-scale details."
    )
    narration = (
        f"Welcome to {request.location} in {request.timeframe_years} years. "
        "Notice how heat, water, vegetation, transport, and public spaces have changed. "
        "This walkthrough connects climate trajectory to daily community life."
    )

    return ClimateSceneResponse(
        scene_prompt=scene_prompt,
        narration_script=narration,
        risk_factors=["heat exposure", "air quality", "flood risk", "infrastructure strain"],
        provider_payload={
            "worldlabs_model": "placeholder",
            "elevenlabs_voice": "placeholder",
            "scenario": request.scenario,
            "timeframe_years": request.timeframe_years,
        },
    )
