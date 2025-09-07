@echo off
echo Setting up Android development environment...

REM Set Android SDK path (adjust if different)
set ANDROID_HOME=C:\Users\%USERNAME%\AppData\Local\Android\Sdk
set ANDROID_SDK_ROOT=%ANDROID_HOME%

REM Add Android tools to PATH
set PATH=%PATH%;%ANDROID_HOME%\platform-tools
set PATH=%PATH%;%ANDROID_HOME%\tools
set PATH=%PATH%;%ANDROID_HOME%\tools\bin
set PATH=%PATH%;%ANDROID_HOME%\emulator

REM Set Java path
set JAVA_HOME=C:\Program Files\Java\jdk-17

echo Environment variables set for this session.
echo.
echo Next steps:
echo 1. Install Android SDK through Android Studio
echo 2. Create an Android Virtual Device (AVD)
echo 3. Run: npx react-native run-android
echo.
pause

