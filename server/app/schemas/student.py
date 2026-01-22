from pydantic import BaseModel, Field

class StudentBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    class_name: str = Field(..., min_length=1, max_length=50)
    interests: str = Field(..., min_length=1, max_length=200)
    aptitude_score: float = Field(..., ge=0, le=100)

class StudentCreate(StudentBase):
    pass

class StudentResponse(StudentBase):
    id: int
    
    class Config:
        from_attributes = True