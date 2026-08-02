self.addEventListener('install', (event) => {
    console.log('Service Worker: Installed');
});

self.addEventListener('fetch', (event) => {
    // Mode Bypass: Membiarkan aplikasi mengambil data dari internet seperti biasa.
    // Kode sederhana ini sudah cukup untuk memicu syarat "Add to Homescreen" di browser.
});
