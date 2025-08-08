@echo off
echo ========================================
echo    Uploading React Clock to GitHub
echo ========================================
echo.

echo Step 1: Please create a new repository on GitHub.com
echo - Go to https://github.com
echo - Click the "+" icon and select "New repository"
echo - Name it: react-clock-app
echo - Make it Public
echo - Don't initialize with README
echo - Click "Create repository"
echo.

pause

echo Step 2: Enter your GitHub username:
set /p GITHUB_USERNAME=Username: 

echo Step 3: Enter your repository name:
set /p REPO_NAME=Repository name: 

echo Step 4: Adding remote origin...
git remote add origin https://github.com/%GITHUB_USERNAME%/%REPO_NAME%.git

echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo    Upload Complete!
echo ========================================
echo Your repository is now available at:
echo https://github.com/%GITHUB_USERNAME%/%REPO_NAME%
echo.
echo Next steps:
echo 1. Go to https://vercel.com
echo 2. Sign in with GitHub
echo 3. Click "New Project"
echo 4. Import your repository
echo 5. Deploy!
echo.
pause
