
from fastapi import FastAPI

app = FastAPI(
    title="CircleUp Group Management Service",
    description="Backend API for managing groups and group members",
    version="1.0.0"
)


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
