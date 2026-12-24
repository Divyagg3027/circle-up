from fastapi import FastAPI

from app.routers.event_router import router as event_router
from app.routers.participant_router import router as participant_router


app = FastAPI(
    title="CircleUp Event Service",
    description="API for managing CircleUp events and participants",
    version="1.0.0"
)


@app.get("/", tags=["Health"])
def root():
    return {
        "service": "CircleUp Event Service",
        "status": "online"
    }


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "healthy"}


app.include_router(event_router)
app.include_router(participant_router)