@echo off
start "Backend" cmd /k "cd backend && python app.py"
start "Frontend" cmd /k "cd frontend && npm start"
timeout /t 3 /nobreak >nul
start http://localhost:5173
