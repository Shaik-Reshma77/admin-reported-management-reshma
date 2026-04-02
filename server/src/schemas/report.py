# src/schemas/report.py
from pydantic import BaseModel
from typing import Optional

class ReportBase(BaseModel):
    title: str
    reporter: str
    reported_user: str
    status: Optional[str] = "PENDING"
    priority: Optional[str] = "LOW"
    category: Optional[str] = "HIGH"
    content: Optional[str] = None

class ReportCreate(ReportBase):
    pass

class ReportOut(ReportBase):
    id: int

    class Config:
        orm_mode = True