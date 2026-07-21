@echo off
cd D:\blog-app\frontend

echo Creating src folder if it doesn't exist...
if not exist src mkdir src

echo Creating index.js...
(
echo import React from 'react';
echo import ReactDOM from 'react-dom/client';
echo import './index.css';
echo import App from './App';
echo.
echo const root = ReactDOM.createRoot(document.getElementById('root'));
echo root.render(
echo   ^<React.StrictMode^>
echo     ^<App /^>
echo   ^</React.StrictMode^>
echo );
) > src\index.js

echo Creating index.css...
(
echo @tailwind base;
echo @tailwind components;
echo @tailwind utilities;
echo.
echo body {
echo   margin: 0;
echo   font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
echo     'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
echo     sans-serif;
echo   -webkit-font-smoothing: antialiased;
echo   -moz-osx-font-smoothing: grayscale;
echo }
) > src\index.css

echo Creating App.js...
(
echo import React from 'react';
echo.
echo function App() {
echo   return (
echo     ^<div^>
echo       ^<h1^>Blog App^</h1^>
echo       ^<p^>If you see this, React is working!^</p^>
echo     ^</div^>
echo   );
echo }
echo.
echo export default App;
) > src\App.js

echo Creating public/index.html...
if not exist public mkdir public
(
echo ^<!DOCTYPE html^>
echo ^<html lang="en"^>
echo ^<head^>
echo   ^<meta charset="utf-8"^>
echo   ^<meta name="viewport" content="width=device-width, initial-scale=1"^>
echo   ^<title^>Blog App^</title^>
echo ^</head^>
echo ^<body^>
echo   ^<div id="root"^>^</div^>
echo ^</body^>
echo ^</html^>
) > public\index.html

echo Files created successfully!
echo.
echo Try running: npm start
pause