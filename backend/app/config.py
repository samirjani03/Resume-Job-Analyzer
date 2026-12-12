from pydantic_settings import BaseSettings
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

class Settings(BaseSettings):
    PROJECT_NAME: str = "TalentMatch AI"
    API_V1_STR: str = "/api/v1"
    
    # SQLite Database URL
    DATABASE_URL: str = f"sqlite:///{BASE_DIR / 'talentmatch.db'}"
    
    # ChromaDB Vector Store Path
    CHROMA_PERSIST_DIR: str = str(BASE_DIR / "chroma_db")
    
    # Ollama Settings
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL: str = "ParagonAI/voldemort-codex-cloud-preview:gemma4"  # Falls back gracefully to llama3.1:8b or qwen3 if available
    EMBEDDING_MODEL: str = "BAAI/bge-m3"  # Fallback to sentence-transformers/all-MiniLM-L6-v2 if BGE-M3 download takes time
    DISABLE_LOCAL_EMBEDDINGS: bool = False  # Set True on 512MB free hosts to skip loading heavy ONNX models into RAM

    # Multi-provider settings
    DEFAULT_PROVIDER: str = "ollama"           # ollama | ollama_cloud | gemini | openrouter
    REQUIRE_PROVIDER: bool = False             # True on hosted deploys: 401 until user saves a key
    DAILY_QUOTA: int = 20                      # LLM calls per device per day (hosted mode only)
    ALLOWED_ORIGINS: str = "*"                 # Comma-separated; set to Vercel domain in production

    # Upload limits
    MAX_UPLOAD_SIZE_MB: int = 15
    ALLOWED_EXTENSIONS: set = {".pdf", ".docx", ".txt"}

    # Interview report emails (Resend REST API — no SMTP port needed on Render free).
    # All optional: if RESEND_API_KEY is unset, "Send Reports" returns downloadable
    # HTML drafts instead so the feature still demos with zero email setup.
    RESEND_API_KEY: str = ""
    EMAIL_FROM: str = "TalentMatch AI <onboarding@resend.dev>"
    EMAIL_FROM_NAME: str = "TalentMatch AI"
    RECIPIENT_CANDIDATE: str = ""
    RECIPIENT_RECRUITER: str = ""

    class Config:
        case_sensitive = True

settings = Settings()
