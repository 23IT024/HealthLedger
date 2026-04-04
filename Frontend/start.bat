@echo off
REM Quick Start Script for HealthLedger Frontend on Windows

echo.
echo 🚀 Starting HealthLedger Frontend...
echo ---
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    echo ✅ Dependencies installed!
) else (
    echo ✅ Dependencies already installed
)

echo.
echo 🎨 Starting development server...
echo ---
echo.
echo 📱 Open your browser and go to: http://localhost:5173
echo.
echo ✨ Auto-login with:
echo   👤 Patient - patient@healthledger.com
echo   🏥 Doctor - doctor@healthledger.com
echo   🛡️  Admin - admin@healthledger.com
echo.

call npm run dev
pause
