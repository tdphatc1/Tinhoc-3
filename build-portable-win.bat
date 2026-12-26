@echo off
chcp 65001 >nul
setlocal

echo ========================================================
echo   DONG GOI TIN HOC 3 (KNTT) - BAN PORTABLE (.EXE)
echo ========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] May chua cai Node.js. Hay cai Node.js LTS tai https://nodejs.org
  pause
  exit /b 1
)

echo [1/4] Cai dat thu vien web...
call npm install || goto :err

echo [2/4] Bien dich giao dien ung dung...
call npx vite build --base=./ || goto :err

echo [3/4] Sao chep du lieu vao thu muc electron...
if exist "electron\dist" rmdir /s /q "electron\dist"
xcopy /E /I /Y "dist" "electron\dist" >nul || goto :err
if exist "electron\dist\src" rmdir /s /q "electron\dist\src"
if exist "electron\dist\assets\aistudio" rmdir /s /q "electron\dist\assets\aistudio"

echo [4/4] Dong goi file Portable .exe (co the mat 1-3 phut)...
pushd electron
call npm install --no-save electron electron-builder || (popd & goto :err)
set CSC_IDENTITY_AUTO_DISCOVERY=false
call npx electron-builder --config electron-builder.yml --win portable --x64 || (popd & goto :err)
popd

echo.
echo [HOAN TAT] Da xuat file Portable tai thu muc: release\
if exist "release" explorer "release"
pause
exit /b 0

:err
echo.
echo [LOI] Qua trinh dong goi bi gian doan. Vui long kiem tra mang Internet va thu lai.
pause
exit /b 1
