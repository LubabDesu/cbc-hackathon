from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import analyze, climate, health
from app.core.config import settings


app = FastAPI(
    title="CBC Hackathon API",
    version="0.1.0",
    description="FastAPI service scaffold for AI-powered hackathon prototypes.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/api", tags=["health"])
app.include_router(analyze.router, prefix="/api/textbook", tags=["textbook"])
app.include_router(climate.router, prefix="/api/climate", tags=["climate"])


@app.get("/")
async def root() -> dict[str, str]:
    return {"message": "CBC Hackathon API is running"}
