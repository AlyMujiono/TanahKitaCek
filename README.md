# TanahKita.id — Local Development

Paket ini menjalankan file HTML TanahKita.id melalui server lokal Node.js tanpa framework atau dependency npm tambahan.

## Persyaratan
- Node.js (disarankan versi LTS)
- Browser modern
- Koneksi internet untuk memuat library CDN, font, peta/tile, geocoding, dan foto eksternal.

## Cara menjalankan di Windows

**Opsi 1 — paling mudah**
1. Ekstrak folder `TanahKita-Local`.
2. Klik dua kali `START-WINDOWS.bat`.
3. Buka `http://127.0.0.1:4173` di browser.
4. Untuk berhenti, kembali ke jendela terminal dan tekan `Ctrl + C`.

**Opsi 2 — melalui VS Code Terminal**

```bash
cd TanahKita-Local
node --version
npm run dev
```

Lalu buka `http://127.0.0.1:4173`.

## Catatan fitur
- Data iklan tambahan, favorit, status, dan zona ZNT disimpan di `localStorage` browser. Data tersebut hanya ada di browser/perangkat yang sama; belum tersinkron ke server/database.
- Peta jalan memakai OpenStreetMap; layer satelit memakai Esri. Keduanya memerlukan internet.
- Pencarian lokasi menggunakan layanan Nominatim OpenStreetMap dan memerlukan internet serta mengikuti kebijakan pemakaian layanan tersebut.
- Street View eksternal dapat dibuka tanpa API key. Tampilan Street View yang tertanam di halaman memerlukan Google Maps Embed API key yang valid dan API/billing yang sesuai. Key disimpan di localStorage browser.
- Form jadwal survei saat ini hanya menampilkan konfirmasi di browser; belum mengirim data ke email, WhatsApp, atau backend.
- Tailwind, Leaflet, Pannellum, shpjs, Lucide, font, dan beberapa foto dimuat dari CDN/URL eksternal.

## Struktur
- `index.html` — aplikasi TanahKita.id asli.
- `server.mjs` — server HTTP lokal menggunakan Node.js built-in.
- `START-WINDOWS.bat` — shortcut untuk menjalankan server di Windows.
- `package.json` — perintah `npm run dev` / `npm start`.


## Data ZNT Purbalingga 2026

Folder `data/` berisi `purbalingga-znt-2026.geojson`, hasil konversi dari shapefile sumber Purbalingga. Aplikasi memuat 769 zona secara otomatis saat dibuka dan mengarahkan peta ke area Purbalingga. Data dikonversi dari DGN 1995 / Indonesia TM-3 zone 49.1 (EPSG:23835) ke WGS84 (EPSG:4326) agar kompatibel dengan Leaflet. Atribut penting seperti nilai ZNT, rentang nilai, penggunaan, jumlah sampel, luas, dan tahun tetap disertakan.

Layer `ZNT Purbalingga 2026` dapat dinyalakan/dimatikan melalui kontrol layer di kanan atas peta. Klik poligon untuk melihat detail nilai ZNT.

## Impor SHP atau GeoJSON milik sendiri

- **SHP:** klik menu Digitasi ZNT & GIS → Impor SHP. Pilih satu file `.zip` yang berisi satu set shapefile dengan nama dasar yang sama: `.shp`, `.shx`, `.dbf`, dan `.prj` (disarankan sertakan `.cpg`). Jangan memilih file `.shp` sendirian. Library browser `shpjs` membaca ZIP dan mengubahnya menjadi layer peta.
- **GeoJSON:** klik Impor GeoJSON lalu pilih `.geojson` atau `.json`.
- Layer hasil impor ditampilkan terpisah dari layer ZNT Purbalingga dan digitasi manual. Klik fitur untuk melihat atributnya.
- Impor SHP/GeoJSON melalui browser memerlukan koneksi internet untuk memuat library `shpjs` dari CDN.

**Catatan data:** nilai dan atribut ditampilkan sesuai file sumber yang diberikan. Verifikasi otoritas, tahun penilaian, metode, dan kelayakan penggunaan resmi data ZNT sebelum dipublikasikan atau dipakai sebagai dasar transaksi/penilaian.
