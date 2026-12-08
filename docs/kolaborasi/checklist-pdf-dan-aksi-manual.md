# Checklist Final PDF Tugas 10 & Daftar Tindakan Manual GitHub

Dokumen ini merangkum seluruh bukti screenshot, tautan, checklist rubrik laporan PDF, serta daftar tindakan manual yang harus dilakukan kelompok **QWERTY** pada antarmuka GitHub sebelum mengumpulkan **Tugas 10**.

---

## 1. Daftar Tindakan Manual di GitHub (Wajib Dilakukan Tim)

Perubahan lokal pada repository tidak secara otomatis membuat board GitHub Projects, Issues, Pull Request, atau mengaktifkan Branch Protection di server GitHub. Lakukan langkah berikut secara berurutan:

1. **Perbaiki konfigurasi author Git lokal semua anggota:**
   - Jalankan `git config user.name "Nama Lengkap"` dan `git config user.email "email@github"` agar tidak muncul author `--list` di commit berikutnya.
2. **Push artefak Tugas 10 ke repository GitHub (`origin/main`):**
   - Tinjau seluruh file baru/perubahan secara lokal terlebih dahulu, lalu commit dan push ke `Jibril061/Share.Bill` setelah Anda menyetujuinya.
3. **Buat Label Kustom & Board GitHub Projects (Tugas 10a):**
   - Pada tab **Issues -> Labels**, tambahkan label kustom yang dipakai tim (karena tidak tersedia secara bawaan di GitHub): `ci`, `test`, `ui`, `qa`, `chore`, dan `docs` (selain `enhancement` dan `bug` yang sudah ada).
   - Buat project `Share.Bill Sprint Board` di tab **Projects** dengan 5 kolom: `Backlog`, `To Do`, `In Progress`, `Review`, `Done`.
   - Aktifkan field **Priority**, **Due Date**, **Labels**, dan **Assignees**.
4. **Input 7 Tiket Prioritas Sprint 2 ke GitHub Issues (Tugas 10b):**
   - Salin 7 tiket dari [tiket-sprint-2.md](./tiket-sprint-2.md) memakai form `.github/ISSUE_TEMPLATE/sprint-ticket.yml`.
   - Konfirmasi dan isi **Assignee** serta **Due Date** nyata untuk masing-masing anggota tim, lalu masukkan seluruh issue ke board `Share.Bill Sprint Board` (kolom `Backlog` / `To Do`).
5. **Jalankan Workflow PR Nyata Pertama / Tiket #3 (Tugas 10c, 10d, 10e):**
   - Buat branch fitur dari `main` (misal `feat/3-align-offline-theme`).
   - Kerjakan perubahan kecil sesuai Tiket #3, commit dengan *Conventional Commits* (`feat(ui): ...`), dan push branch.
   - Buka Pull Request menuju `main` menggunakan `.github/PULL_REQUEST_TEMPLATE.md` dan cantumkan `Closes #<nomor-issue>`.
6. **Verifikasi CI Berjalan di GitHub Actions (Tugas 10d):**
   - Pastikan tab **Checks / Actions** pada PR menjalankan job `CI / verify` (`npm ci`, `lint`, `format:check` file PR, `npm test`, `npm run build`) dan berstatus hijau.
7. **Lakukan Code Review oleh Rekan Tim & Merge PR (Tugas 10c & 10e):**
   - Minta minimal 1 anggota kelompok lain memberikan komentar review dan **Approve** pada PR tersebut.
   - Lakukan merge PR setelah CI hijau dan review disetujui; pastikan tiket otomatis masuk kolom `Done`.
8. **Aktifkan Branch Protection Rule pada `main` (Tugas 10d):**
   - Masuk ke **Settings -> Branches -> Add branch protection rule** untuk `main`.
   - Aktifkan **Require a pull request before merging** dan **Require status checks to pass before merging** dengan memilih status check `verify`.
9. **Isi Laporan Progres Harian Nyata (Tugas 10e):**
   - Catat progres harian tim pada [laporan-progres-harian.md](./laporan-progres-harian.md) sesuai aktivitas nyata yang dikerjakan tim.

---

## 2. Daftar Bukti Screenshot & Link yang Harus Dikumpulkan

### Untuk 10a (Board & Template Tiket)
- **Link:** URL GitHub Projects board (`https://github.com/users/Jibril061/projects/<id>` atau URL project pada repo) dan URL folder `.github/ISSUE_TEMPLATE/`.
- **Screenshot 1:** Tampilan keseluruhan board GitHub Projects yang memperlihatkan 5 kolom (`Backlog`, `To Do`, `In Progress`, `Review`, `Done`) dan kartu tiket di dalamnya.
- **Screenshot 2:** Tampilan form **New Issue -> Tiket Sprint Share.Bill** di UI GitHub yang menampilkan field Deskripsi, Given-When-Then, Prioritas, Due Date, Label, dan Assignee.

### Untuk 10b (Tiket Prioritas Sprint 2)
- **Link:** URL daftar Issues (`https://github.com/Jibril061/Share.Bill/issues`) dan minimal 1-2 link Issue spesifik yang telah terisi Assignee dan Due Date.
- **Screenshot 3:** Daftar 7 Issues Sprint 2 di halaman GitHub Issues (memperlihatkan label dan assignee).
- **Screenshot 4:** Detail 1 Issue yang menampilkan deskripsi dan Acceptance Criteria format **Given-When-Then**.

### Untuk 10c (Panduan PR & PR Contoh)
- **Link:** URL file [panduan-kolaborasi-dan-pr.md](./panduan-kolaborasi-dan-pr.md), [.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md), dan URL Pull Request contoh yang sudah di-merge.
- **Screenshot 5:** Halaman Pull Request contoh (tab *Conversation*) yang memperlihatkan deskripsi PR terisi lengkap, referensi `Closes #...`, komentar review rekan tim, status approval, dan badge **Merged**.
- **Screenshot 6:** Tab *Commits* atau *Files changed* pada PR yang menunjukkan *Conventional Commits* dan ukuran PR yang terfokus.

### Untuk 10d (CI Dasar & Branch Protection)
- **Link:** URL file [.github/workflows/ci.yml](../../.github/workflows/ci.yml) dan URL hasil run GitHub Actions (`https://github.com/Jibril061/Share.Bill/actions/runs/<id>`).
- **Screenshot 7:** Tampilan hasil eksekusi GitHub Actions workflow `CI` berstatus hijau (menampilkan langkah `npm ci`, `lint`, format check, `npm test`, dan `build`).
- **Screenshot 8:** Halaman **Settings -> Branches -> Branch protection rule** untuk `main` yang menampilkan opsi *Require a pull request* dan *Require status checks (`verify`)* aktif.

### Untuk 10e (Laporan Progres & PR Fitur Lanjutan)
- **Link:** URL [laporan-progres-harian.md](./laporan-progres-harian.md) dan URL PR fitur lanjutan yang telah di-merge beserta URL deploy produksi (`https://share-bill-inky.vercel.app`).
- **Screenshot 9:** Tampilan log progres harian tim yang sudah terisi aktivitas nyata dan bukti aplikasi Share.Bill berjalan setelah merge.

---

## 3. Checklist Final Sebelum Ekspor Laporan PDF Tugas 10

- [ ] Identitas tugas lengkap: Mata kuliah AP1, Nama Project (Share.Bill), Kelompok QWERTY, daftar anggota nyata, link repository, dan link produksi Vercel tercantum di halaman sampul.
- [ ] **10a terisi:** Penjelasan 5 kolom GitHub Projects + screenshot board nyata + lampiran isi/screenshot template Issue.
- [ ] **10b terisi:** Penjelasan 7 tiket Sprint 2 lengkap dengan Given-When-Then, label, prioritas, dependensi, assignee nyata, dan due date + screenshot daftar Issues.
- [ ] **10c terisi:** Ringkasan panduan PR tim (ukuran PR, deskripsi, checklist reviewer, pengujian, Conventional Commits, alur branch->merge) + bukti screenshot PR nyata yang sudah direview & di-merge.
- [ ] **10d terisi:** Penjelasan pipeline CI (`.github/workflows/ci.yml`: `npm ci`, `lint`, `format:check`, `npm test`, `build`) + screenshot run GitHub Actions hijau + screenshot Branch Protection Rule pada `main`.
- [ ] **10e terisi:** Riwayat commit nyata + tabel laporan progres harian tim yang terisi berdasarkan bukti + dokumentasi PR fitur lanjutan yang berhasil di-merge.
- [ ] Seluruh link GitHub pada PDF dapat diklik dan mengarah ke resource publik/akses dosen yang valid.
- [ ] Tidak ada klaim palsu, credential/token sensitif, atau screenshot yang dimanipulasi.
