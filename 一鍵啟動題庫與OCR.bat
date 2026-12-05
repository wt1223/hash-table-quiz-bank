@echo off
setlocal EnableExtensions
chcp 65001 >nul
title 多課程題庫與本地 OCR 伺服器

set "QUIZ_HTML=%~dp0index.html"
set "OCR_SERVER=%~dp0..\screenshot-ocr\local-server\server.py"
if not exist "%OCR_SERVER%" (
    if exist "%~dp0local-server\server.py" (
        set "OCR_SERVER=%~dp0local-server\server.py"
    )
)

if not exist "%QUIZ_HTML%" (
    echo [錯誤] 找不到題庫網頁：%QUIZ_HTML%
    pause
    exit /b 1
)

if not exist "%OCR_SERVER%" (
    echo [錯誤] 找不到本地 OCR 伺服器：%OCR_SERVER%
    echo 請確認 screenshot-ocr\local-server\server.py 位於同一個總專案資料夾內。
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

for %%I in ("%OCR_SERVER%") do set "REQ_FILE=%%~dpIrequirements.txt"
echo 正在檢查必要 Python 套件...
"%PYTHON_EXE%" -c "import rapidocr, onnxruntime, opencc, PIL, numpy" >nul 2>&1
if errorlevel 1 (
    echo [提示] 偵測到缺少必要套件，正在自動安裝...
    if exist "%REQ_FILE%" (
        "%PYTHON_EXE%" -m pip install -r "%REQ_FILE%"
    ) else (
        "%PYTHON_EXE%" -m pip install "rapidocr>=3.0.0" onnxruntime opencc-python-reimplemented pillow numpy
    )
    if errorlevel 1 (
        echo [錯誤] 套件自動安裝失敗，請確認網路連線或 pip 設定後再重試。
        pause
        exit /b 1
    )
    echo [完成] 必要套件已安裝完成！
    echo.
)

set "QUIZ_WEB_URL=https://wt1223.github.io/hash-table-quiz-bank/"
"%PYTHON_EXE%" -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8765/health', timeout=1.2)" >nul 2>&1
if not errorlevel 1 (
    echo [提示] 本地 RapidOCR 伺服器（http://127.0.0.1:8765）已在執行中。
    echo 正在直接開啟題庫網頁：%QUIZ_WEB_URL%
    start "" "%QUIZ_WEB_URL%"
    timeout /t 2 /nobreak >nul
    exit /b 0
)

echo 正在啟動 RapidOCR（PP-OCRv5）本地辨識伺服器...
echo 使用 Python：%PYTHON_EXE%
echo 伺服器就緒後（約 3 秒）將自動開啟題庫網頁：%QUIZ_WEB_URL%
echo （若無網路，亦可開啟本地備用網址：http://127.0.0.1:8765/）
echo （使用截圖查題期間請保持此視窗開啟，可縮小至工作列）
echo.

start "" /b "%PYTHON_EXE%" -c "import time, webbrowser; time.sleep(3); webbrowser.open('https://wt1223.github.io/hash-table-quiz-bank/')"
"%PYTHON_EXE%" "%OCR_SERVER%"

echo.
echo OCR 伺服器已停止。
pause
