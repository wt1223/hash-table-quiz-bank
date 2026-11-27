@echo off
setlocal EnableExtensions
chcp 65001 >nul
title 網頁截圖 OCR 本地伺服器

set "SERVER_SCRIPT=%~dp0server.py"
if not exist "%SERVER_SCRIPT%" (
    if exist "%~dp0local-server\server.py" (
        set "SERVER_SCRIPT=%~dp0local-server\server.py"
    )
)

if not exist "%SERVER_SCRIPT%" (
    echo [錯誤] 找不到 server.py！
    echo 請確認此檔案與 server.py 或 local-server\server.py 在同一個專案資料夾內。
    pause
    exit /b 1
)

set "PYTHON_EXE="
if exist "%LOCALAPPDATA%\Programs\Python\Python311\python.exe" (
    set "PYTHON_EXE=%LOCALAPPDATA%\Programs\Python\Python311\python.exe"
)

if not defined PYTHON_EXE (
    for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*") do (
        if exist "%%~D\python.exe" set "PYTHON_EXE=%%~D\python.exe"
    )
)

if not defined PYTHON_EXE (
    py --version >nul 2>&1
    if not errorlevel 1 set "PYTHON_EXE=py"
)

if not defined PYTHON_EXE (
    python --version >nul 2>&1
    if not errorlevel 1 set "PYTHON_EXE=python"
)

if not defined PYTHON_EXE (
    echo [錯誤] 找不到可用的 Python 直譯器！
    echo 請先安裝 Python 3.11 以上版本，再重新執行此啟動檔。
    pause
    exit /b 1
)

echo 正在啟動 RapidOCR 本地伺服器：%SERVER_SCRIPT%
echo 使用 Python：%PYTHON_EXE%
echo （使用期間請保持此視窗開啟，可縮小到工作列）
echo.

"%PYTHON_EXE%" "%SERVER_SCRIPT%"

echo.
echo 伺服器已停止。
pause
