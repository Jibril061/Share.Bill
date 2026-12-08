## Ringkasan Perubahan
<!-- Jelaskan secara singkat apa yang diubah pada PR ini dan mengapa perubahan ini dibutuhkan. -->

## Referensi Tiket
<!-- Gunakan kata kunci Closes agar tiket otomatis berpindah ke Done setelah PR di-merge. -->
Closes #

## Jenis Perubahan
- [ ] Fitur baru / Peningkatan dalam scope MVP (`feat`)
- [ ] Perbaikan bug (`fix`)
- [ ] Perbaikan UI / Aksesibilitas / Responsif (`feat(ui)` / `fix(ui)` / `style`)
- [ ] Penambahan atau perbaikan pengujian (`test`)
- [ ] Konfigurasi CI / Workflow (`ci`)
- [ ] Dokumentasi / Pemeliharaan kode (`docs` / `chore`)

## Langkah Pengujian
<!-- Sebutkan langkah dan perintah yang sudah dijalankan secara lokal sebelum membuka PR. -->
- [ ] `npm run lint` lulus tanpa error
- [ ] `npm test` lulus seluruh test case
- [ ] `npm run build` (`tsc -b && vite build`) lulus tanpa error
- [ ] `npx prettier --check <file_yang_diubah>` lulus tanpa peringatan
- [ ] Diuji manual pada alur terkait (`Home`, `CreateBill`, `NotFound`, responsif desktop dan mobile)

## Bukti / Screenshot (Wajib jika mengubah UI)
<!-- Tempelkan screenshot desktop/mobile atau catat hasil pengecekan jika tidak ada perubahan UI. -->
- Tidak ada perubahan UI / Screenshot terlampir di bawah.

## Checklist Penulis PR
- [ ] Ukuran PR terfokus pada 1 tiket dan tidak mencampur perubahan di luar scope
- [ ] Commit message mengikuti format Conventional Commits (`feat:`, `feat(ui):`, `fix:`, `fix(ui):`, `style:`, `docs:`, `ci:`, `test:`, `chore:`)
- [ ] Tidak mengubah logika perhitungan *Largest Remainder* atau merusak fitur existing tanpa alasan jelas
- [ ] Tidak menyertakan secret, token, password, atau file sementara

## Checklist Reviewer
- [ ] Perubahan sesuai deskripsi dan kriteria penerimaan (Given-When-Then) pada tiket terkait
- [ ] Tidak ada regresi pada fungsi inti Share.Bill (anggota, menu, pajak/diskon, salin WhatsApp, autosave)
- [ ] Kode bersih, mudah dibaca, dan memenuhi aturan aksesibilitas/konsistensi UI
- [ ] Seluruh status check CI pada GitHub Actions berstatus hijau (passed)
