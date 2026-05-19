@echo off
title Proiect Contabilitate si Facturare (Local)
echo ========================================================
echo   Pornire SERVER LOCAL - Proiect Contabilitate
echo   Pentru: Jipeanu Viorel (Anul 2, Informatica)
echo ========================================================
echo.
echo Serverul se porneste...
echo O fereastra de browser se va deschide automat la http://localhost:3000
echo.
echo Lasa aceasta fereastra deschisa cat timp folosesti programul!
echo Pentru a opri, inchide aceasta fereastra neagra.
echo.
start http://localhost:3000
npm run dev
pause
