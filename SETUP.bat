@echo off
REM ============================================================================
REM Solar MPPT Dashboard - Project Setup and Deployment Batch Script
REM ============================================================================
REM This script automates the setup and build process for the dashboard
REM Run this on the target system to install dependencies and build the project
REM ============================================================================

setlocal enabledelayedexpansion
set "PROJECT_NAME=solar-mppt-dashboard"
set "PROJECT_VERSION=1.0.0"

echo.
echo ============================================================================
echo %PROJECT_NAME% - Setup and Build Script
echo Version: %PROJECT_VERSION%
echo ============================================================================
echo.

REM Check if Node.js is installed
echo [1/4] Checking for Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org/
    echo After installation, run this script again.
    pause
    exit /b 1
)
echo Node.js found: 
node --version
echo.

REM Check if npm is installed
echo [2/4] Checking for npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: npm is not installed or not in PATH!
    echo npm usually comes with Node.js installation.
    pause
    exit /b 1
)
echo npm found: 
npm --version
echo.

REM Install dependencies
echo [3/4] Installing project dependencies...
echo This may take a few minutes...
echo.
call npm install
if errorlevel 1 (
    echo.
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)
echo Dependencies installed successfully!
echo.

REM Build the project
echo [4/4] Building the project for production...
echo This may take a few minutes...
echo.
call npm run build
if errorlevel 1 (
    echo.
    echo ERROR: Failed to build the project!
    pause
    exit /b 1
)
echo.
echo ============================================================================
echo SUCCESS! Project setup complete!
echo ============================================================================
echo.
echo Next steps:
echo   - To start development server: npm start
echo   - To start with: npm run dev
echo   - Production build is in the 'build' folder
echo.
echo To run the development server:
echo   1. Open PowerShell or Command Prompt in this folder
echo   2. Type: npm start
echo   3. The application will open in your default browser
echo.
pause
