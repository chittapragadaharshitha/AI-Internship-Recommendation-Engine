@echo off
REM PM Internship Recommendation Engine - Start Script for Windows
REM This script starts both frontend and backend servers

echo.
echo ====================================================
echo   PM Internship Recommendation Engine
echo ====================================================
echo.

REM Check if backend/.env exists
if not exist "backend\.env" (
    echo WARNING: backend\.env not found!
    echo Creating backend\.env from template...
    copy "backend\.env.example" "backend\.env"
    echo.
    echo IMPORTANT: Please edit backend\.env and add your SMTP credentials!
    echo File location: backend\.env
    echo.
    pause
)

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed!
    echo Please install Python 3.8+ from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Install Python dependencies if needed
if not exist "backend\venv" (
    echo Installing Python dependencies...
    cd backend
    python -m venv venv
    call venv\Scripts\activate
    pip install -r requirements.txt
    cd ..
    echo Python dependencies installed!
    echo.
)

REM Install Node dependencies if needed
if not exist "node_modules" (
    echo Installing Node.js dependencies...
    call npm install
    echo Node.js dependencies installed!
    echo.
)

echo.
echo ====================================================
echo   Starting Servers
echo ====================================================
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:8000
echo.
echo Press Ctrl+C to stop both servers
echo.

REM Start backend server in new window
start "Python Backend" cmd /k "cd backend && venv\Scripts\activate && python main.py"

REM Wait for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend server
echo Starting React frontend...
call npm run dev

echo.
echo Servers stopped!
pause
