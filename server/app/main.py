from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import engine, Base
from app.api.routes import student

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Career Mitra API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(student.router, prefix="/api/students", tags=["students"])

@app.get("/")
def root():
    return {"message": "Career Mitra API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}