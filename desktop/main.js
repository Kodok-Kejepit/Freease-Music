// Freease desktop: jendela sendiri untuk freease.cloud (Chromium bawaan Electron, jadi audio/video YouTube
// diputar sama seperti di Chrome). Data (suka, playlist, riwayat) tersimpan di profil aplikasi ini.
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('node:path');

const URL_AWAL = process.env.FREEASE_URL || 'https://freease.cloud/music';
const ASAL = new URL(URL_AWAL).origin;

if (!app.requestSingleInstanceLock()) app.quit();

function buatJendela() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 360, minHeight: 560,
    backgroundColor: '#0a0a10', title: 'Freease', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, backgroundThrottling: false },
  });
  // Tautan ke situs lain (GitHub, YouTube) dibuka di browser biasa, bukan di jendela aplikasi.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith(ASAL)) return { action: 'allow' };
    void shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith(ASAL)) { e.preventDefault(); void shell.openExternal(url); }
  });
  // Halaman gagal dimuat (internet putus): coba lagi tiap 5 detik.
  win.webContents.on('did-fail-load', (_e, code, _desc, url, isMain) => {
    if (isMain && code !== -3) setTimeout(() => { if (!win.isDestroyed()) void win.loadURL(url || URL_AWAL); }, 5000);
  });
  void win.loadURL(URL_AWAL);
  return win;
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([
    { role: 'appMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' },
  ]) : null);
  // Mikrofon (Freease Smart, cari dengan suara) dan notifikasi hanya diizinkan untuk Freease sendiri.
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => {
    cb(wc.getURL().startsWith(ASAL) && ['media', 'notifications', 'fullscreen', 'clipboard-sanitized-write', 'mediaKeySystem'].includes(perm));
  });
  let win = buatJendela();
  app.on('second-instance', () => { if (win.isMinimized()) win.restore(); win.focus(); });
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) win = buatJendela(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
