# Panduan Kolaborasi Tim, Board GitHub Projects, Pull Request, dan CI Share.Bill

Dokumen ini merupakan panduan resmi kolaborasi tim **Kelompok QWERTY** untuk mata kuliah **Application Project 1 (AP1)** pada repository `https://github.com/Jibril061/Share.Bill`.

---

## Bagian A (Tugas 10a): Setup Board GitHub Projects & Template Tiket

> **Status saat ini:** Template tiket sudah disiapkan di repository pada [.github/ISSUE_TEMPLATE/sprint-ticket.yml](../../.github/ISSUE_TEMPLATE/sprint-ticket.yml). Board **GitHub Projects** harus dibuat melalui antarmuka web GitHub oleh pemilik repository dan **belum dibuat otomatis** oleh perubahan lokal ini.

### 1. Langkah Pembuatan GitHub Projects (UI GitHub)
1. Buka repository `https://github.com/Jibril061/Share.Bill`.
2. Klik tab **Projects** lalu klik **New project**.
3. Pilih template **Board** (tampilan Kanban) dan beri nama `Share.Bill Sprint Board`.
4. Buat atau sesuaikan 5 kolom status persis berikut ini:
   - `Backlog` : daftar ide dan pekerjaan yang sudah disepakati untuk sprint berikutnya tetapi belum dijadwalkan aktif.
   - `To Do` : tiket prioritas Sprint 2 yang siap diambil oleh anggota tim.
   - `In Progress` : tiket yang sedang dikerjakan pada feature branch masing-masing.
   - `Review` : tiket yang sudah memiliki Pull Request terbuka dan menunggu peninjauan rekan tim serta pemeriksaan CI.
   - `Done` : tiket yang PR-nya sudah direview, lulus CI, dan di-merge ke `main`.
5. Tambahkan *custom field* pada Project Settings:
   - **Priority** (`Single select`: `High`, `Medium`, `Low`).
   - **Due Date** (`Date`).
   - Pastikan field bawaan **Assignees** dan **Labels** ditampilkan di kartu board.
6. Hubungkan project dengan repository `Jibril061/Share.Bill` melalui menu **Manage access / Link a repository** agar setiap Issue baru mudah ditambahkan ke board.

### 2. Menggunakan Template Tiket Resmi
Saat membuat Issue baru di tab **Issues -> New issue**, pilih **Tiket Sprint Share.Bill**. Template tersebut memuat field:
- Judul (`title`)
- Deskripsi (`description`)
- Kriteria Penerimaan format **Given-When-Then** (`acceptance_criteria`)
- Kategori / Label yang disarankan (`enhancement`, `bug`, `ci`, `test`, `ui`, `docs`, `qa`)
- Prioritas (`High`, `Medium`, `Low`)
- Dependensi (`dependencies`)
- Due Date (`due_date`)
- Catatan Assignee (`assignee_note`, disertai pengisian field **Assignees** pada sidebar kanan GitHub)

---

## Bagian B (Tugas 10c): Panduan Pull Request & Review Tim

### 1. Audit Riwayat Kolaborasi Saat Ini
Berdasarkan audit Git history (`git log --all` pada tanggal 6 Desember 2026):
- Terdapat **13 commit** pada branch `main` (dari `039879b` pada 2026-10-11 hingga `b8dc088` pada 2026-12-04).
- Terdapat **0 merge commit** dan **0 Pull Request** yang telah direview serta di-merge; seluruh commit terdahulu dilakukan langsung ke `main`.
- Oleh karena itu, **belum ada PR contoh yang memenuhi syarat review kolaboratif** pada riwayat repository saat ini. Commit langsung ke `main` tidak dihitung sebagai PR.

> **Catatan konfigurasi Git:** Pada riwayat commit tercatat 2 commit (`359dcdc` dan `c0e02e6`) dengan nama author `--list`. Setiap anggota tim wajib memastikan `git config user.name` dan `git config user.email` terisi nama lengkap dan email akun GitHub masing-masing sebelum melakukan commit.

### 2. Ukuran PR yang Disarankan
- **1 tiket = 1 Pull Request.** Hindari menggabungkan beberapa fitur atau perbaikan yang tidak saling berkaitan ke dalam satu PR.
- Target ukuran diff ideal: **maksimal ~300 baris perubahan** (di luar lockfile) agar reviewer dapat memeriksa seluruh perubahan dalam 10 hingga 15 menit.
- Jika tugas besar, pecah menjadi beberapa sub-tiket bertahap.

### 3. Konvensi Penamaan Branch & Conventional Commits
- **Format nama branch:** `<tipe>/<nomor-tiket>-<ringkasan-kebab-case>`
  - Contoh: `feat/3-align-offline-theme`, `fix/4-validate-charges-input`, `ci/1-setup-actions`
- **Format Conventional Commits:** `<tipe>(<opsional-scope>): <deskripsi singkat imperative>`
  - `feat:` atau `feat(ui):` penambahan fitur atau penyempurnaan antarmuka dalam scope MVP
  - `fix:` atau `fix(ui):` perbaikan bug logika maupun bug tampilan
  - `style:` perubahan tata letak, styling, atau formatting kode tanpa mengubah perilaku
  - `test:` penambahan atau perbaikan unit test
  - `ci:` perubahan konfigurasi GitHub Actions / workflow CI
  - `docs:` pembaruan dokumentasi
  - `chore:` pemeliharaan kode atau konfigurasi tanpa mengubah perilaku aplikasi

### 4. Struktur Deskripsi PR & Referensi Tiket
Repository sudah dilengkapi template resmi di [.github/PULL_REQUEST_TEMPLATE.md](../../.github/PULL_REQUEST_TEMPLATE.md) yang otomatis muncul saat membuka PR di GitHub. Deskripsi PR wajib memuat:
1. **Ringkasan Perubahan**: apa yang diubah dan alasannya.
2. **Referensi Tiket**: wajib menyertakan `Closes #<nomor-issue>` agar GitHub menautkan PR ke Issue dan memindahkan status ke `Done` setelah merge.
3. **Jenis Perubahan**: centang kategori yang sesuai.
4. **Langkah Pengujian**: daftar perintah (`npm run lint`, `npm test`, `npm run build`) dan skenario manual yang telah diuji.
5. **Bukti / Screenshot**: wajib dilampirkan bila mengubah tampilan UI.

### 5. Checklist Reviewer
Reviewer (rekan anggota kelompok QWERTY selain pembuat PR) memeriksa:
- [ ] Perubahan sesuai deskripsi dan seluruh skenario **Given-When-Then** pada tiket terkait.
- [ ] Ukuran PR terfokus dan tidak menyentuh file yang tidak relevan.
- [ ] Logika perhitungan inti (`src/utils/calculations.ts`), metode *Largest Remainder* (selisih Rp0), autosave `sessionStorage`, dan fitur salin WhatsApp tidak mengalami regresi.
- [ ] Jika ada perubahan UI: kontras warna WCAG AA terjaga, tombol/input nyaman disentuh di mobile, dan fokus keyboard berfungsi.
- [ ] Seluruh pemeriksaan CI pada tab **Checks** berstatus hijau (`passed`).

### 6. Workflow Branch -> PR -> Review -> Merge
1. Pastikan `main` lokal terbaru: `git checkout main && git pull origin main`
2. Buat branch baru dari `main`: `git checkout -b feat/3-align-offline-theme`
3. Kerjakan perubahan, lalu verifikasi lokal:
   - `npm run lint`
   - `npx prettier --check <file_yang_diubah>`
   - `npm test`
   - `npm run build`
4. Commit menggunakan *Conventional Commits* dan push branch ke origin:
   - `git add <file>`
   - `git commit -m "feat(ui): selaraskan tema offline.html dan manifest.json"`
   - `git push -u origin feat/3-align-offline-theme`
5. Buka **Pull Request** di GitHub menuju branch `main`, isi template PR lengkap dengan `Closes #<nomor>`, dan pindahkan kartu Issue ke kolom **Review**.
6. Tunggu status check CI selesai (hijau) dan minta minimal 1 rekan tim melakukan **Review -> Approve** (atau komentar perbaikan jika perlu revisi).
7. Setelah disetujui dan CI hijau, lakukan **Squash and merge** (atau **Merge pull request**), lalu hapus branch fitur dan pastikan Issue berpindah ke kolom **Done**.

### 7. Langkah Membuat PR Contoh Pertama (Untuk Memenuhi 10c & 10e)
Karena belum ada PR yang pernah di-merge di repository, kelompok QWERTY disarankan segera mengeksekusi **Tiket #3** (*Penyelarasan Tema Deep Navy & Aksesibilitas pada `public/offline.html` dan `manifest.json`*) sebagai PR contoh pertama menggunakan alur 7 langkah di atas. Perubahan ini kecil, aman, terlihat hasilnya secara visual, dan tidak berisiko merusak logika kalkulator.

---

## Bagian C (Tugas 10d): Penjelasan CI Dasar & Branch Protection

### 1. Rancangan Workflow CI (`.github/workflows/ci.yml`)
Workflow berjalan otomatis setiap ada **Pull Request ke `main`** dan **push ke `main`** melalui job `verify` pada `ubuntu-latest` (Node.js 24):
1. **Reproducible install:** `npm ci` (mengunci versi dependency sesuai `package-lock.json`).
2. **Linting (blocking):** `npm run lint` (`eslint .`).
3. **Format check pada file PR yang berubah (blocking saat PR):** memeriksa `src/**/*.ts`, `src/**/*.tsx`, `src/**/*.css`, `tests/**/*.ts`, `index.html`, `public/offline.html`, dan `public/manifest.json` yang ditambah/diubah pada PR memakai `git diff -z` dan `npx prettier --check` (aman terhadap spasi pada nama file) agar setiap perubahan baru tetap konsisten.
4. **Full repository format check (advisory sementara):** `npm run format:check` dijalankan dengan `continue-on-error: true`. Alasan: audit menunjukkan terdapat 7 file `src/` lama + `public/offline.html` yang belum sesuai `.prettierrc`; menjadikannya advisory mencegah PR lain gagal karena file lama yang tidak disentuh. Setelah Tiket #1 dan #3 selesai, `continue-on-error: true` dapat dihapus agar menjadi blocking penuh.
5. **Unit test ringan (blocking):** `npm test` menjalankan `node --test "tests/**/*.test.ts"` menggunakan test runner bawaan Node.js v24 tanpa menambah dependency baru. Catatan: `tsconfig.node.json` menyertakan folder `tests` untuk pengecekan tipe modul non-DOM.
6. **Typecheck & build (blocking):** `npm run build` (`tsc -b && vite build`).

> **Catatan jujur:** Workflow `.github/workflows/ci.yml` belum pernah dieksekusi di server GitHub Actions sampai file ini di-push dan diuji pada Pull Request nyata di GitHub.

### 2. Mengaktifkan Branch Protection di GitHub (Tindakan Manual)
Agar CI benar-benar mencegah merge ketika pemeriksaan gagal, pemilik repository perlu mengaktifkan **Branch Protection Rule** di UI GitHub:
1. Buka repository `Jibril061/Share.Bill` -> **Settings** -> **Branches**.
2. Klik **Add branch protection rule** (atau **Add classic branch protection rule**).
3. Pada **Branch name pattern**, isi: `main`.
4. Centang:
   - **Require a pull request before merging** (set *Required number of approvals before merging* ke `1` jika minimal 2 akun kolaborator aktif di repo).
   - **Require status checks to pass before merging** -> centang **Require branches to be up to date before merging** -> cari dan pilih status check `verify` (akan muncul setelah workflow `CI` berjalan minimal satu kali di GitHub Actions).
5. Klik **Create** / **Save changes**.
