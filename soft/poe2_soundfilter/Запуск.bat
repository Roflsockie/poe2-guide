@echo off
chcp 65001 >nul 2>&1

echo [1/3] Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found
    pause
    exit /b 1
)

echo [2/3] Checking dependencies...
python -c "import webview; import pydub" >nul 2>&1
if errorlevel 1 (
    echo [3/3] Installing missing packages...
    pip install pywebview pydub
) else (
    echo [3/3] All dependencies OK.
)

echo.
echo Starting PoE2 Sound Patcher...
python "%~dp0app.py"

if errorlevel 1 (
    echo.
    echo App exited with error.
    pause
)