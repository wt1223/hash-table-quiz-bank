@echo off
setlocal EnableExtensions
chcp 65001 >nul
title 雜湊表題庫與本地 OCR 伺服器

set "QUIZ_HTML=%~dp0index.html"
set "OCR_SERVER=%~dp0local-server\server.py"

if not exist "%QUIZ_HTML%" (
    echo [錯誤] 找不到題庫網頁：%QUIZ_HTML%
    pause
    exit /b 1
)

if not exist "%OCR_SERVER%" (
    echo [錯誤] 找不到本地 OCR 伺服器：%OCR_SERVER%
    echo 請確認此檔案與 local-server\server.py 位於同一個專案資料夾內。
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

echo 正在開啟題庫網頁：%QUIZ_HTML%
start "" "%QUIZ_HTML%"

echo 正在啟動 RapidOCR（PP-OCRv5）本地辨識伺服器...
echo 使用 Python：%PYTHON_EXE%
echo （使用截圖查題期間請保持此視窗開啟，可縮小至工作列）
echo.

"%PYTHON_EXE%" "%OCR_SERVER%"

echo.
echo OCR 伺服器已停止。
pause
