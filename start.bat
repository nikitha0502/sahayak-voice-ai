@echo off
echo Starting Sahayak Voice AI Agent...

echo.
echo [1/2] Starting Backend...
start "Sahayak Backend" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak >nul

echo [2/2] Opening Frontend...
start frontend\index.html

echo.
echo Done! Backend running at http://localhost:3000
echo Open frontend\index.html in your browser if it didn't open automatically.
pause
