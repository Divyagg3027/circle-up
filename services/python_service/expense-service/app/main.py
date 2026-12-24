from fastapi import FastAPI

from app.routers.expense_router import router as expense_router
from app.routers.settlement_router import router as settlement_router


app = FastAPI(
    title="CircleUp Expense Management Service",
    description="Backend API for managing group expenses and settlements",
    version="1.0.0",
)


app.include_router(expense_router)
app.include_router(settlement_router)


@app.get("/")
def root():
    return {
        "message": "CircleUp Expense Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "online"
    }