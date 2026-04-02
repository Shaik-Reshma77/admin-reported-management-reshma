# src/routes/reports.py
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from ..models.report import Report
from ..extensions import SessionLocal

router = APIRouter()

# Dependency to get async DB session
async def get_db():
    async with SessionLocal() as session:
        yield session

# Get all reports
@router.get("/", response_model=list[dict])
async def get_reports(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Report))
    reports = result.scalars().all()
    return [r.to_dict() for r in reports]

# Get single report by ID
@router.get("/{report_id}", response_model=dict)
async def get_report(report_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.get(Report, report_id)
    if not result:
        raise HTTPException(status_code=404, detail="Report not found")
    return result.to_dict()

# Create new report
@router.post("/", response_model=dict)
async def create_report(report: dict, db: AsyncSession = Depends(get_db)):
    new_report = Report(**report)
    db.add(new_report)
    await db.commit()
    await db.refresh(new_report)
    return new_report.to_dict()

# Update report
@router.put("/{report_id}", response_model=dict)
async def update_report(report_id: int, data: dict, db: AsyncSession = Depends(get_db)):
    report = await db.get(Report, report_id)
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    for key, value in data.items():
        setattr(report, key, value)
    await db.commit()
    await db.refresh(report)
    return report.to_dict()

# Delete report
@router.delete("/{report_id}")
async def delete_report(report_id: int, db: AsyncSession = Depends(get_db)):
    report = await db.get(Report, report_id)
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    await db.delete(report)
    await db.commit()
    return {"message": "Report deleted"}