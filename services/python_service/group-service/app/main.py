
from fastapi import FastAPI
from app.routers import (
    group_router,
    group_member_router,
    group_invitation_router
)
app = FastAPI(
    title="CircleUp Group Management Service",
    description="Backend API for managing groups and group members",
    version="1.0.0"
)
app.include_router(group_router.router)
app.include_router(group_member_router.router)
app.include_router(group_invitation_router.router)
@app.get("/")
def home():
    return {
        "message": "Welcome to CircleUp Group Management Service",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {
        "service": "group-service",
        "status": "healthy"
    }
