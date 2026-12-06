# Laporan Progres & Rencana PR Lanjutan Share.Bill (Tugas 10e)

Dokumen ini memisahkan secara tegas antara **aktivitas yang sudah terbukti pada riwayat Git repository** dengan **template laporan progres harian yang belum diisi** untuk Sprint 2 kelompok **QWERTY**.

---

## Bagian 1: Riwayat Aktivitas yang Memiliki Bukti (Audit Git History)

Data di bawah ini diambil langsung dari `git log --all` pada branch `main` repository `Jibril061/Share.Bill` (diperiksa 6 Desember 2026). Tidak ada aktivitas tambahan yang dikarang.

| Tanggal Commit | Hash | Author Tercatat di Git | Ringkasan Aktivitas (Sesuai Commit Message) |
| :--- | :--- | :--- | :--- |
| 2026-10-11 | `039879b` | Mukhamad Jibril Hidayatullah | Initial Share.Bill SPA skeleton |
| 2026-10-11 | `411e94e` | Mukhamad Jibril Hidayatullah | Add shared navigation header |
| 2026-10-11 | `ab72df4` | Mukhamad Jibril Hidayatullah | Update project README |
| 2026-10-11 | `ad623e4` | Mukhamad Jibril Hidayatullah | Ignore environment files |
| 2026-10-11 | `1b8fc34` | Mukhamad Jibril Hidayatullah | Configure ESLint for Share.Bill |
| 2026-10-18 | `c0bf90c` | Mukhamad Jibril Hidayatullah | feat: add minimal PWA support |
| 2026-10-19 | `79ef3df` | Mukhamad Jibril Hidayatullah | feat: add reusable UI components |
| 2026-10-19 | `b674a4c` | Mukhamad Jibril Hidayatullah | docs: add AP1 tasks 5b and 5c reports |
| 2026-10-25 | `1de4000` | Mukhamad Jibril Hidayatullah | feat: improve Share.Bill usability for AP1 P6 |
| 2026-10-26 | `578a91c` | Mukhamad Jibril Hidayatullah | feat: improve Share.Bill MVP and add AP1 P6 documents |
| 2026-12-03 | `359dcdc` | `--list` *(kesalahan `git config user.name`)* | feat: tambah modul utilitas dan komponen MVP (utils, Footer, OpeningIntro) |
| 2026-12-03 | `c0e02e6` | `--list` *(kesalahan `git config user.name`)* | chore: hapus berkas tugas dari repositori, sisakan kode aplikasi |
| 2026-12-04 | `b8dc088` | Mukhamad Jibril Hidayatullah | feat: refine Share.Bill frontend UI |

**Ringkasan Audit Kolaborasi:**
- Total commit berbukti: 13 commit langsung ke `main`.
- Total Pull Request yang sudah direview & di-merge: **0** (perlu segera dilengkapi pada Sprint 2).
- Catatan: Data aktivitas harian per anggota kelompok sebelum tanggal 6 Desember 2026 tidak tersedia secara terpisah di repository, sehingga tidak dibuat laporan retrospektif fiktif.

---

## Bagian 2: Template Laporan Progres Harian Tim (Untuk Diisi Saat Sprint 2)

> **Petunjuk pengisian:** Salin baris atau blok harian di bawah ini setiap hari kerja tim selama Sprint 2 berdasarkan pekerjaan nyata (sertakan link Issue, branch, atau PR bila ada). Jangan mengisi tanggal atau hasil yang belum benar-benar dikerjakan.

### Format Tabel Ringkas

| Tanggal | Anggota | Yang Dikerjakan (Sertakan Link Tiket/PR) | Rencana Berikutnya | Blocker / Kendala |
| :--- | :--- | :--- | :--- | :--- |
| `[YYYY-MM-DD]` | `[Nama Anggota]` | `[Contoh: Setup board GitHub Projects & input 7 tiket (#1-#7)]` | `[Contoh: Membuat PR #1 untuk Tiket #3]` | `[Tidak ada / Jelaskan kendala]` |
| `[YYYY-MM-DD]` | `[Nama Anggota]` | `[Belum diisi]` | `[Belum diisi]` | `[Belum diisi]` |
| `[YYYY-MM-DD]` | `[Nama Anggota]` | `[Belum diisi]` | `[Belum diisi]` | `[Belum diisi]` |

### Format Log Harian Terstruktur (Alternatif untuk Lampiran PDF)

```markdown
### Laporan Harian - [YYYY-MM-DD]
- **Anggota yang melapor:** [Nama Anggota]
- **Yang dikerjakan:**
  - [Aktivitas nyata + referensi #nomor-tiket / PR]
- **Rencana berikutnya:**
  - [Target aktivitas berikutnya]
- **Blocker:**
  - [Tidak ada / deskripsi hambatan]
```

---

## Bagian 3: Rekomendasi PR Fitur Lanjutan yang Nyata & Relevan

Karena audit Git history menunjukkan **belum ada PR fitur lanjutan yang dibuat, direview, dan di-merge**, berikut satu rekomendasi improvement kecil, nyata, dan aman yang dapat langsung dikerjakan kelompok QWERTY melalui alur **Issue -> Branch -> PR -> CI -> Review -> Merge**:

- **Tiket Rujukan:** Tiket #3 ([UI/PWA] Penyelarasan Tema Deep Navy & Aksesibilitas pada `public/offline.html` dan `manifest.json`).
- **Alasan Pemilihan:**
  1. **Masalah nyata di codebase:** `public/offline.html` dan `public/manifest.json` masih memakai warna hijau lama (`#059669`) dan tipografi generik `Arial`, sehingga tidak konsisten dengan halaman utama (`#162437` & `#0265DC`).
  2. **Scope kecil & aman:** Tidak menyentuh logika perhitungan `src/utils/calculations.ts`, alur `CreateBill.tsx`, maupun eksperimen A/B.
  3. **Mudah direview & diuji:** Reviewer cukup memeriksa diff 2 file publik, menguji halaman `/offline.html` di browser lokal (`npm run dev`), mengecek kontras warna dan target sentuh 44px, serta memastikan CI workflow berstatus hijau sebelum merge.

### Langkah Eksekusi PR Lanjutan oleh Tim
1. Buat Issue #3 di GitHub dari daftar [tiket-sprint-2.md](./tiket-sprint-2.md), isi Assignee & Due Date, lalu tempatkan pada kolom `To Do` -> `In Progress`.
2. Buat branch `feat/3-align-offline-theme` dari `main` setelah perubahan Tugas 10 ini berada di `main`.
3. Perbarui tema warna, kontras, dan ukuran tombol di `public/offline.html` serta `theme_color`/`background_color` di `public/manifest.json`.
4. Jalankan `npm run lint`, `npx prettier --check public/offline.html public/manifest.json`, `npm test`, dan `npm run build` di lokal.
5. Commit menggunakan format `feat(ui): selaraskan tema offline.html dan manifest.json`, push branch, dan buka Pull Request menggunakan template `.github/PULL_REQUEST_TEMPLATE.md` dengan referensi `Closes #3` serta screenshot perbandingan sebelum/sesudah.
6. Pastikan workflow GitHub Actions `CI / verify` berstatus hijau, minta 1 rekan tim memberi Review Approval, lalu merge ke `main` dan verifikasi tiket berpindah ke `Done`.
