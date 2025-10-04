@echo off
echo Setting up PlateShare Connect...
echo.

echo Creating .env file...
echo DATABASE_URL=postgresql://username:password@localhost:5432/plateshare > .env
echo SESSION_SECRET=your-super-secret-session-key-change-this-in-production >> .env
echo NODE_ENV=development >> .env

echo.
echo .env file created! Please update the DATABASE_URL with your actual database connection string.
echo.
echo For quick setup with Neon (recommended):
echo 1. Go to https://console.neon.tech/
echo 2. Sign up and create a new project
echo 3. Copy the connection string
echo 4. Replace the DATABASE_URL in the .env file
echo.
echo Then run: npm run dev
echo.
pause


