@echo off
rem Powder Line launcher for Windows. Plain batch only: it does NOT need PowerShell (school laptops often block it).
rem It puts a Powder Line icon on the Desktop and opens the game. If anything fails, the game still opens.
setlocal EnableExtensions EnableDelayedExpansion
set "HERE=%~dp0"
set "GAME="
for %%P in ("%HERE%details\index.html" "%HERE%index.html" "%HERE%..\index.html") do if not defined GAME if exist "%%~fP" set "GAME=%%~fP"
if not defined GAME (
  echo.
  echo The game files are not all here yet.
  echo If this came from OneDrive: wait until the green ticks appear on the files, then run this again.
  echo If this came from a zip: right-click the zip, Extract All, then run this from the new folder.
  echo.
  if not defined PL_TEST pause
  exit /b 1
)
for %%I in ("%GAME%") do set "GDIR=%%~dpI"

rem keep the files on this computer (OneDrive may keep them "online only"); harmless anywhere else
attrib +P -U "%HERE%*" /S /D >nul 2>&1

rem find the real Desktop folder (it can live inside OneDrive on school accounts)
set "DESK="
for /f "tokens=2,*" %%A in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\User Shell Folders" /v Desktop 2^>nul') do set "DESK=%%B"
if defined DESK call set "DESK=%DESK%"
if not defined DESK set "DESK=%USERPROFILE%\Desktop"
if defined PL_DESKTOP set "DESK=%PL_DESKTOP%"
if not exist "%DESK%" set "DESK=%USERPROFILE%\Desktop"

set "U=%GAME:\=/%"
set "U=!U: =%%20!"
set "ICON=%GDIR%icon.ico"
(
  echo [InternetShortcut]
  echo URL=file:///!U!
  echo IconFile=!ICON!
  echo IconIndex=0
) > "%DESK%\Powder Line.url" 2>nul
if exist "%DESK%\Powder Line.url" (echo Icon added to your Desktop: Powder Line) else (echo Could not put an icon on the Desktop. That is fine, the game still opens.)

if defined PL_TEST (echo would open: %GAME% & exit /b 0)
start "" "%GAME%"
if errorlevel 1 (
  echo.
  echo Windows would not open the game from here. Open the folder named "details" and double-click index.html instead.
  pause
)
exit /b 0
