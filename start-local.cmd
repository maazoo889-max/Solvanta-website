@echo off
setlocal
cd /d "%~dp0"
if exist "%TEMP%\node-v22.24.0-win-x64\node.exe" set "PATH=%TEMP%\node-v22.24.0-win-x64;%PATH%"
where npm.cmd >nul 2>nul
if errorlevel 1 (
 echo Install Node.js 22.24 or newer, then run this file again.
 pause
 exit /b 1
)
if not exist node_modules\.bin\next.cmd call npm.cmd ci
if errorlevel 1 exit /b 1
call npm.cmd run dev -- --hostname 127.0.0.1
