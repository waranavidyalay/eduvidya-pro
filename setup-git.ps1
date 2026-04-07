@echo off
REM EduVidya Pro - GitHub Setup Script
REM Run this after installing Git and GitHub CLI

echo ========================================
echo EduVidya Pro - GitHub Repository Setup
echo ========================================

REM Check if git is installed
where git >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: Git is not installed
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

REM Check if GitHub CLI is installed
where gh >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo ERROR: GitHub CLI is not installed
    echo Please install from: https://github.com/cli/cli#installation
    pause
    exit /b 1
)

echo.
echo Step 1: Initialize Git repository
echo ----------------------------------
git init
git add .
git commit -m "Initial commit: EduVidya Pro - Enterprise Multilingual Online Tutoring Platform"

echo.
echo Step 2: Login to GitHub (if not already logged in)
echo ----------------------------------
gh auth login

echo.
echo Step 3: Create and push to GitHub
echo ----------------------------------
set /p REPO_NAME="Enter repository name (or press Enter for 'eduvidya-pro'): "
if "%REPO_NAME%"=="" set REPO_NAME=eduvidya-pro

gh repo create %REPO_NAME% --public --source=. --push

echo.
echo ========================================
echo Done! Your repo is live at:
echo https://github.com/your-username/%REPO_NAME%
echo ========================================

pause