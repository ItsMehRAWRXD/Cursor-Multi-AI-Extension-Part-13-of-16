@echo off
echo Building GlassQuill with Multi-AI support...

where cl >nul 2>nul
if errorlevel 1 (
  echo cl.exe not found. Open x64 Native Tools Command Prompt for VS
  exit /b 1
)

cl /nologo /W3 /EHsc /O2 /DUNICODE /D_UNICODE ^
  src\glassquill-multi-ai.cpp /Fe:GlassQuill-MultiAI.exe ^
  user32.lib gdi32.lib opengl32.lib dwmapi.lib wininet.lib shell32.lib

if errorlevel 1 (
  echo Build failed.
  exit /b 1
)

echo.
echo Built: GlassQuill-MultiAI.exe
echo.
echo Press Ctrl+Space for Multi-AI completion!
