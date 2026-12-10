# Share.Bill

Share.Bill adalah aplikasi web untuk membantu pengguna membagi tagihan secara adil berdasarkan pesanan masing-masing anggota tanpa perlu membuat akun.

## Cara Menjalankan

1. Instal dependensi:

```bash
npm install
```

2. Jalankan server pengembangan:

```bash
npm run dev
```

3. Build untuk produksi:

```bash
npm run build
```

## Verifikasi Kualitas Kode

- `npm run lint` — menjalankan pemeriksaan ESLint (`eslint .`). Konfigurasi opsional `.oxlintrc.json` tersedia sebagai referensi tambahan, sedangkan gerbang lint aktif proyek menggunakan ESLint.
- `npm run format:check` — memeriksa konsistensi formatting Prettier pada `src/`, `tests/`, `index.html`, `public/offline.html`, dan `public/manifest.json`.
- `npm test` — menjalankan unit test ringan berbasis `node:test` pada `tests/**/*.test.ts`.
- `npm run build` — menjalankan pemeriksaan TypeScript (`tsc -b`) dan build produksi Vite (`vite build`).

## Tautan Proyek & Dokumentasi Kolaborasi

- **Production URL:** https://share-bill-inky.vercel.app
- **GitHub Projects Board:** https://github.com/users/Jibril061/projects/1
- **Panduan Kolaborasi & PR:** [docs/kolaborasi/panduan-kolaborasi-dan-pr.md](./docs/kolaborasi/panduan-kolaborasi-dan-pr.md)
- **Daftar Tiket Sprint 2:** [docs/kolaborasi/tiket-sprint-2.md](./docs/kolaborasi/tiket-sprint-2.md)
- **Laporan Progres Harian:** [docs/kolaborasi/laporan-progres-harian.md](./docs/kolaborasi/laporan-progres-harian.md)
- **Checklist Bukti & Aksi Manual:** [docs/kolaborasi/checklist-pdf-dan-aksi-manual.md](./docs/kolaborasi/checklist-pdf-dan-aksi-manual.md)
