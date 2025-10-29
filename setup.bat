@echo off
REM Vibe Commerce E-commerce Setup Script for Windows
REM This script sets up the development environment for the e-commerce application

echo 🛍️  Setting up Vibe Commerce E-commerce Application...
echo ==================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js (v16 or higher) first.
    pause
    exit /b 1
)

echo ✅ Node.js detected
node --version

REM Check if MongoDB is running (optional)
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo ✅ MongoDB is running
) else (
    echo ⚠️  MongoDB not found or not running. Please install MongoDB or use MongoDB Atlas.
)

REM Setup Backend
echo.
echo 🔧 Setting up Backend...
cd backend

REM Install dependencies
echo 📦 Installing backend dependencies...
call npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy env.example .env
    echo ✅ .env file created. Please update the MongoDB URI if needed.
) else (
    echo ✅ .env file already exists
)

cd ..

REM Setup Frontend
echo.
echo 🔧 Setting up Frontend...
cd frontend

REM Install dependencies
echo 📦 Installing frontend dependencies...
call npm install

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy env.example .env
    echo ✅ .env file created
) else (
    echo ✅ .env file already exists
)

cd ..

echo.
echo 🎉 Setup Complete!
echo ==================
echo.
echo To start the application:
echo.
echo 1. Start MongoDB (if using local MongoDB):
echo    mongod
echo.
echo 2. Start the backend server:
echo    cd backend ^&^& npm run dev
echo.
echo 3. Start the frontend (in a new terminal):
echo    cd frontend ^&^& npm start
echo.
echo 4. Open your browser and go to:
echo    http://localhost:3000
echo.
echo 📚 For more information, check the README.md file
echo.
echo Happy coding! 🚀
pause
