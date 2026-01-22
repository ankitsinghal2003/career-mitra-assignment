from sqlalchemy import Column, Integer, String, Float
from app.database.database import Base

class Student(Base):
    __tablename__ = "students"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    class_name = Column(String, nullable=False)
    interests = Column(String, nullable=False)
    aptitude_score = Column(Float, nullable=False)