@echo off
REM Quick start script for the Solar MPPT Dashboard

echo Starting Solar MPPT Dashboard...
echo.
echo Checking dependencies...
if not exist "node_modules" (
    echo Installing dependencies first...
    call npm install
)

echo.
echo Starting development server...
echo The application will open in your default browser.
echo Press Ctrl+C to stop the server.
echo.
npm start
