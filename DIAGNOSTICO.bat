@echo off
REM Diagnóstico del Sistema - Google Gemini
REM Este script verifica que todo esté correctamente configurado

echo.
echo ====================================
echo   DIAGNÓSTICO SISTEMA - Google Gemini
echo ====================================
echo.

REM Verificar Node.js
echo [1/4] Verificando Node.js...
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js NO está instalado
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✅ Node.js %NODE_VERSION% encontrado
)

echo.

REM Verificar backend/.env
echo [2/4] Verificando backend/.env...
if exist "backend\.env" (
    echo ✅ Archivo .env encontrado
    REM Buscar GOOGLE_API_KEY
    findstr /R "GOOGLE_API_KEY" "backend\.env" >nul
    if errorlevel 1 (
        echo ⚠️  GOOGLE_API_KEY no encontrado en .env
    ) else (
        echo ✅ GOOGLE_API_KEY está configurada
        for /f "tokens=2 delims==" %%A in ('findstr "GOOGLE_API_KEY" "backend\.env"') do (
            set KEY_LENGTH=0
            for /L %%B in (0,1,100) do (
                if "%%A" neq "" (
                    set "KEY_LENGTH=%%B"
                    set "API_KEY=%%A"
                )
            )
        )
        if defined API_KEY (
            echo   Clave configurada correctamente
        )
    )
) else (
    echo ❌ backend/.env NO encontrado - ejecuta primero la instalación
    pause
    exit /b 1
)

echo.

REM Verificar dependencias backend
echo [3/4] Verificando dependencias del backend...
if exist "backend\node_modules" (
    echo ✅ Dependencias del backend instaladas
) else (
    echo ⚠️  Dependencias del backend NOT instaladas
    echo    Ejecuta: cd backend && npm install
)

echo.

REM Verificar dependencias frontend
echo [4/4] Verificando dependencias del frontend...
if exist "frontend\node_modules" (
    echo ✅ Dependencias del frontend instaladas
) else (
    echo ⚠️  Dependencias del frontend NO instaladas
    echo    Ejecuta: cd frontend && npm install
)

echo.
echo ====================================
echo   DIAGNÓSTICO COMPLETADO
echo ====================================
echo.
echo PRÓXIMOS PASOS:
echo.
echo 1. Abre dos terminales diferentes:
echo.
echo    TERMINAL 1 (Backend):
echo    cd backend && npm start
echo    Debes ver: "Servidor corriendo en http://localhost:3007 ✅"
echo.
echo    TERMINAL 2 (Frontend):
echo    cd frontend && npm run dev
echo    Debes ver: "Local: http://localhost:5174"
echo.
echo 2. Abre http://localhost:5174 en tu navegador
echo 3. Prueba ingresando datos financieros y analizando
echo.
echo Si hay errores, revisa VERIFICAR_GOOGLE_GEMINI.md
echo.
pause
