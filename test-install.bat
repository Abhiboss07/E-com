@echo off
echo ========================================
echo Vibe Commerce - Installation Test Script
echo ========================================
echo.

echo [1/6] Checking Node.js installation...
node --version
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found!
echo.

echo [2/6] Checking npm installation...
npm --version
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)
echo npm found!
echo.

echo [3/6] Installing backend dependencies...
cd backend
if exist node_modules (
    echo Backend dependencies already installed, skipping...
) else (
    echo Installing backend packages...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Backend installation failed!
        pause
        exit /b 1
    )
)
cd ..
echo Backend dependencies installed!
echo.

echo [4/6] Installing frontend dependencies...
cd frontend
if exist node_modules (
    echo Frontend dependencies already installed, skipping...
) else (
    echo Installing frontend packages (this may take a few minutes)...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Frontend installation failed!
        pause
        exit /b 1
    )
)
cd ..
echo Frontend dependencies installed!
echo.

echo [5/6] Checking environment files...
if not exist backend\.env (
    echo Creating backend .env from example...
    copy backend\.env.example backend\.env
)
if not exist frontend\.env (
    echo Creating frontend .env from example...
    copy frontend\.env.example frontend\.env
)
echo Environment files ready!
echo.

echo [6/6] Running quick validation...
echo Checking backend structure...
if exist backend\server.js (
    echo   ✓ Backend server file found
) else (
    echo   ✗ Backend server file missing!
)

if exist backend\models (
    echo   ✓ Backend models folder found
) else (
    echo   ✗ Backend models folder missing!
)

if exist backend\routes (
    echo   ✓ Backend routes folder found
) else (
    echo   ✗ Backend routes folder missing!
)

echo.
echo Checking frontend structure...
if exist frontend\src\App.tsx (
    echo   ✓ Frontend App.tsx found
) else (
    echo   ✗ Frontend App.tsx missing!
)

if exist frontend\public\index.html (
    echo   ✓ Frontend index.html found
) else (
    echo   ✗ Frontend index.html missing!
)

if exist frontend\tsconfig.json (
    echo   ✓ TypeScript config found
) else (
    echo   ✗ TypeScript config missing!
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Update backend\.env with your MongoDB URI
echo 3. Start backend: cd backend ^&^& npm run dev
echo 4. Start frontend: cd frontend ^&^& npm start
echo 5. Open http://localhost:3000 in your browser
echo.
echo For detailed instructions, see README.md
echo For deployment guide, see DEPLOYMENT.md
echo For testing guide, see TESTING.md
echo.
pause
