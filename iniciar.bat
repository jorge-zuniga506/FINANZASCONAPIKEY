@echo off
echo.
echo ============================================
echo   INICIANDO DASHBOARD FINANCIERO + IA
echo ============================================
echo.

:: Iniciar Backend
echo Iniciando Backend en puerto 3007...
start cmd /k "cd backend && npm start"

:: Esperar a que el backend se inicie
timeout /t 3 /nobreak

:: Iniciar Frontend
echo Iniciando Frontend en puerto 5173...
start cmd /k "cd frontend && npm run dev"

echo.
echo ============================================
echo   ✅ Ambos servidores iniciados!
echo ============================================
echo.
echo   Backend:  http://localhost:3007
echo   Frontend: http://localhost:5173
echo.
pause
