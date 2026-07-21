@echo off
cd D:\blog-app
echo Deleting old frontend...
rmdir /s /q frontend
echo Creating new React app...
call npx create-react-app frontend
cd frontend
echo Starting app...
npm start
pause