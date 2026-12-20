@echo off
 title TanahKita.id Local Server
 echo =====================================
 echo       TANAHKITA.ID - LOCAL DEV
 echo =====================================
 where node >nul 2>nul
 if errorlevel 1 (
   echo Node.js belum terpasang. Install Node.js LTS terlebih dahulu.
   pause
   exit /b 1
 )
 node server.mjs
 pause
