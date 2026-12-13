// Penanda untuk halaman web: dibuka dari aplikasi desktop (dipakai untuk menyembunyikan ajakan "pasang aplikasi").
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('freeaseDesktop', { platform: process.platform, version: '2.1.1' });
