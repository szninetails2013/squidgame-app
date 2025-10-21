@echo off
REM === Laravel Herd CLI Environment Setup (Specific Versions) ===

REM Set the specific PHP and Node.js versions here 👇
set HERD_PHP_VER=php83
set HERD_NODE_VER=v20.19.3

REM Build full paths
set HERD_PHP=C:\Users\duata\.config\herd\bin\%HERD_PHP_VER%
set HERD_NODE=C:\Users\duata\.config\herd\bin\nvm\%HERD_NODE_VER%

REM Check if PHP directory exists
if exist "%HERD_PHP%" (
    echo Using Herd PHP: %HERD_PHP_VER%
) else (
    echo ERROR: PHP version %HERD_PHP_VER% not found in Herd.
    goto end
)

REM Check if Node directory exists
if exist "%HERD_NODE%" (
    echo Using Herd Node.js: %HERD_NODE_VER%
) else (
    echo ERROR: Node.js version %HERD_NODE_VER% not found in Herd.
    goto end
)

REM Add Herd PHP and Node.js to PATH for current session
set PATH=%HERD_PHP%;%HERD_NODE%;%PATH%
echo Herd PHP and Node.js added to PATH.

REM Start a new CMD session with Herd's environment
cmd /k "echo Laravel Herd CLI environment loaded. && php -v && node -v"

:end