from pathlib import Path

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

PROJECT_ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = PROJECT_ROOT / "src"

app = FastAPI(title="Steam Pal")
app.mount("/", StaticFiles(directory=SRC_DIR, html=True), name="static")
