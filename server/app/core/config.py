import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "sqlite:///./career_mitra.db"
    PROJECT_NAME: str = "Career Mitra"
    
    class Config:
        env_file = ".env"

settings = Settings()