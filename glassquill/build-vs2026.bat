@echo off
echo Building GlassQuill VS 2026 Edition...
echo.

REM Set compiler flags for VS 2026 features
set CXXFLAGS=/std:c++17 /O2 /GL /EHsc /DWIN32_LEAN_AND_MEAN /DUNICODE /D_UNICODE
set LIBS=user32.lib gdi32.lib opengl32.lib dwmapi.lib ws2_32.lib

REM Build VS 2026 edition
echo Compiling VS 2026 Edition...
cl.exe %CXXFLAGS% src\glassquill-vs2026.cpp %LIBS% /Fe:GlassQuill-VS2026.exe

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✓ GlassQuill VS 2026 Edition built successfully!
    echo.
    echo Features included:
    echo • AI-Powered Development Assistant
    echo • Modern Fluent UI Design
    echo • Enhanced Performance Monitoring
    echo • VS 2026 Compatibility Layer
    echo • Advanced Text Rendering
    echo • Real-time AI Suggestions
    echo • Adaptive Paste Technology
    echo • AI-Assisted Debugging
    echo.
    echo Run: GlassQuill-VS2026.exe
    echo.
) else (
    echo.
    echo ✗ Build failed! Check for errors above.
    echo.
)

pause
