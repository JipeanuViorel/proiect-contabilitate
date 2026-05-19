@echo off
title Proiect Contabilitate si Facturare (Internet)
echo ========================================================
echo   Pornire SERVER INTERNET - Proiect Contabilitate
echo   Pentru: Jipeanu Viorel (Anul 2, Informatica)
echo ========================================================
echo.
echo 1. Se deschide o noua fereastra cu serverul local...
start "Server Local" cmd /c "npm run dev"
echo.
echo 2. Se creeaza legatura directa catre Internet...
echo Te rugam sa astepti cateva secunde.
echo.
echo IMPORTANT: Cauta mai jos in textul care apare un link care
echo se termina in ".trycloudflare.com" (ex: https://nume.trycloudflare.com)
echo.
echo Acela este link-ul pe care il poti da mai departe! 
echo Nu va mai cere nicio confirmare sau parola!
echo ========================================================
echo.
call npx -y cloudflared tunnel --url http://localhost:3000
pause
