# SINOVAL UI (React + Vite + Tailwind)

## Menjalankan di VS Code
1. Pasang Node.js 18+ (https://nodejs.org).
2. Buka folder ini di VS Code (File > Open Folder).
3. Buka terminal (Ctrl+`) lalu jalankan:
   ```
   npm install
   npm run dev
   ```
4. Buka alamat yang tampil (biasanya http://localhost:5173).

Build produksi: `npm run build` (hasil di folder `dist`).

## Struktur
- `src/data.js` : data contoh, ikon, menu navigasi
- `src/components/ui.jsx` : komponen dasar (Logo, Card, Tabel, Track, dll.)
- `src/components/Shell.jsx` : sidebar + header setelah login
- `src/pages/` : satu file per halaman
- `src/index.css` : palet warna (variabel CSS) dan gaya dasar
- `tailwind.config.js` : warna merek (teal, cyan, lime) dan font

Catatan: login masih demo (pilih peran Peserta/Master Admin) dan data berupa contoh. Hubungkan ke API Anda di `src/data.js` dan fungsi di tiap halaman.
