@echo off
echo ========================================
echo AI Sports Platform - Startup Script
echo ========================================
echo.

echo Starting MongoDB...
start "MongoDB" cmd /k "mongod"
timeout /t 3 /nobreak > nul

echo.
echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm start"
timeout /t 5 /nobreak > nul

echo.
echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo All services started!
echo ========================================
echo.
echo MongoDB: Running in separate window
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
