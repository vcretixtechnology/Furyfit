@echo off
cd /d "%~dp0"
node manager\server.cjs
if errorlevel 1 pause
