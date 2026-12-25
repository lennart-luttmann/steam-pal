cd /d "%~dp0"

if exist ".venv" goto venv_ready

python -m venv .venv
if errorlevel 1 exit /b 1

:venv_ready

".venv\Scripts\python.exe" -m pip install -e . if errorlevel 1 exit /b 1

".venv\Scripts\python.exe" -m uvicorn main:app --reload %*
