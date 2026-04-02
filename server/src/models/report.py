# src/models/report.py
from sqlalchemy import Column, Integer, String, Text
from ..extensions import Base

class Report(Base):
    __tablename__ = "report"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200))
    reporter = Column(String(100))
    reported_user = Column(String(100))
    status = Column(String(50), default="PENDING")
    priority = Column(String(50), default="LOW")
    category = Column(String(100))
    content = Column(Text)

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "reporter": self.reporter,
            "reported_user": self.reported_user,
            "status": self.status,
            "priority": self.priority,
            "category": self.category,
            "content": self.content,
        }