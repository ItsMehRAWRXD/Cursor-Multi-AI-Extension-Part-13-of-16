@echo off
echo Building IDE with hotkeys...

cl /nologo /O2 src\minimal.cpp /Fe:NativeIDE-Hotkeys.exe kernel32.lib user32.lib gdi32.lib comctl32.lib

if exist NativeIDE-Hotkeys.exe (
    echo ✅ IDE with hotkeys built!
    echo.
    echo Hotkeys:
    echo   Ctrl+A - Agent Mode
    echo   Ctrl+O - Orchestra
    echo   Ctrl+G - Git
    echo   Ctrl+C - Copilot
    echo   F5     - Compile
    echo.
    start NativeIDE-Hotkeys.exe
) else (
    echo ❌ Build failed
)
pause