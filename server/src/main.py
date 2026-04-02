from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.routes.reports import router as reports_router

app = FastAPI(title="Reports API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(reports_router, prefix="/api/reports")

@app.get("/")
def root():
    return {"message": "FastAPI running 🚀"}