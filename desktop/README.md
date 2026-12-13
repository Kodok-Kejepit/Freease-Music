# Freease Desktop

Aplikasi Freease untuk Windows, Linux, dan macOS: jendela sendiri untuk [freease.cloud](https://freease.cloud)
(Electron), dengan data (lagu disukai, playlist, riwayat) tersimpan di profil aplikasi.

- Jalankan saat mengembangkan: `npm install` lalu `npm start` (`FREEASE_URL=http://127.0.0.1:8080/music npm start`
  untuk pelayan lokal).
- Bangun: `npx electron-builder --linux` (atau `--win`, `--mac`); hasilnya di `dist/`.
- Rilis dibangun CI (`.github/workflows/build-desktop.yml`) dan ikut diunggah ke halaman Releases bersama APK.

Tautan ke situs lain dibuka di browser biasa. Mikrofon dan notifikasi hanya diizinkan untuk Freease sendiri.
