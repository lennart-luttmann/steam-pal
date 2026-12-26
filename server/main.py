from pathlib import Path
from typing import override

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from starlette.exceptions import HTTPException as StarletteHTTPException

PROJECT_ROOT = Path(__file__).resolve().parent.parent
WEB_DIR = PROJECT_ROOT / "web"


class SPAStaticFiles(StaticFiles):
    """Serve static files, falling back to index.html for unknown paths."""

    @override
    async def get_response(self, path, scope):
        try:
            return await super().get_response(path, scope)
        except StarletteHTTPException as exc:
            if exc.status_code == 404 and "." not in Path(path).name:
                return await super().get_response("index.html", scope)
            raise


app = FastAPI(title="Steam Pal")
app.mount("/", SPAStaticFiles(directory=WEB_DIR, html=True), name="static")
