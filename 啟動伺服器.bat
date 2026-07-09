@echo off
echo ========================================================
echo 正在啟動圖片排序活動...
echo 為了確保圖片能成功下載，必須透過本機伺服器執行
echo ========================================================
echo.

:: 嘗試使用 npx serve (需要安裝 Node.js)
echo [嘗試方法 1] 使用 npx serve...
npx serve -p 8080 .

:: 如果 npx 失敗，嘗試使用 python
if %errorlevel% neq 0 (
    echo.
    echo [嘗試方法 2] npx 失敗，嘗試使用 Python...
    start http://localhost:8000
    python -m http.server 8000
)

pause
