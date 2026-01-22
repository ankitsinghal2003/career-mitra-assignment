from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.database import get_db
from app.schemas.student import StudentCreate, StudentResponse
from app.crud import student as crud

router = APIRouter()

@router.post("/", response_model=StudentResponse, status_code=201)
def add_student(student: StudentCreate, db: Session = Depends(get_db)):
    """Add a new student assessment data"""
    try:
        return crud.create_student(db=db, student=student)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/", response_model=List[StudentResponse])
def get_all_students(db: Session = Depends(get_db)):
    """Fetch all student records"""
    return crud.get_all_students(db=db)

@router.get("/{student_id}", response_model=StudentResponse)
def get_student(student_id: int, db: Session = Depends(get_db)):
    """Fetch a single student record by ID"""
    student = crud.get_student_by_id(db=db, student_id=student_id)
    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")
    return student