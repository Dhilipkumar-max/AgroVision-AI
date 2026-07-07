@echo off
echo ====================================================
echo      Starting AgroVision AI Microservices Stack      
echo ====================================================
echo.

echo [1/3] Starting Node.js Backend API (Port 5000)...
start "AgroVision Backend" cmd /k "cd backend && npm run dev"

echo [2/3] Starting React Frontend (Port 5173)...
start "AgroVision Frontend" cmd /k "cd frontend && npm run dev"

echo [3/3] Starting Python AI Inference Service (Port 8000)...
start "AgroVision AI Service" cmd /k "cd ai-service && pip install -r requirements.txt && uvicorn main:app --reload"

echo.
echo All services have been launched in separate windows!
echo.
echo Frontend URL:     http://localhost:5173
echo Backend API:      http://localhost:5000
echo AI Service API:   http://localhost:8000
echo.
pause
