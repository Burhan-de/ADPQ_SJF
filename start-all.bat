@echo off
echo ========================================
echo   ADPQ Scheduler Visualizer
echo   Starting Backend and Frontend...
echo ========================================
echo.

echo Starting Backend Server...
start "ADPQ Backend" cmd /k "cd backend && python main.py"

timeout /t 3 /nobreak > nul

echo Starting Frontend Development Server...
start "ADPQ Frontend" cmd /k "cd adpq-scheduler && npm run dev"

echo.
echo ========================================
echo Both servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to open the application in your browser...
pause > nul

start http://localhost:3000

echo.
echo Application opened in browser!
echo Close this window or press Ctrl+C to stop the servers.
pause
