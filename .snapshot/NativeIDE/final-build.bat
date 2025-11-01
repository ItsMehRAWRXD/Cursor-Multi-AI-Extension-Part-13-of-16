@echo off
echo Building final Native IDE...

cl /nologo /O2 src\minimal.cpp /Fe:NativeIDE-Final.exe kernel32.lib user32.lib gdi32.lib comctl32.lib

if exist NativeIDE-Final.exe (
    echo ✅ Final Native IDE built!
    echo Features: Agent, Orchestra, Git, Copilot
    echo Starting IDE...
    start NativeIDE-Final.exe
) else (
    echo ❌ Build failed
)
pause