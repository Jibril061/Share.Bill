# Laporan Progres & Rencana PR Lanjutan Share.Bill (Tugas 10e)

Dokumen ini mencatat riwayat aktivitas yang **benar-benar terbukti pada repository Git dan GitHub**, progres harian terverifikasi pada Sprint 2, serta format template harian untuk dilanjutkan oleh seluruh anggota kelompok **QWERTY**.

---

## Bagian 1: Riwayat Aktivitas yang Memiliki Bukti (Audit Git & GitHub)

Data di bawah ini diambil langsung dari `git log --all` serta GitHub REST/CLI API pada repository `Jibril061/Share.Bill` (diperiksa 9 Desember 2026).

| Tanggal | Commit / Artefak | Kontributor | Ringkasan Aktivitas Terbukti |
| :--- | :--- | :--- | :--- |
| 2026-10-11 | `039879b` - `1b8fc34` (5 commit) | Mukhamad Jibril Hidayatullah | Inisialisasi skeleton SPA Share.Bill, header navigasi, README, `.gitignore`, dan ESLint. |
| 2026-10-18 | `c0bf90c` | Mukhamad Jibril Hidayatullah | Penambahan dukungan PWA dasar (`manifest.json`, `sw.js`, `offline.html`). |
| 2026-10-19 | `79ef3df`, `b674a4c` | Mukhamad Jibril Hidayatullah | Penambahan komponen UI reusable dan dokumen tugas 5b & 5c. |
| 2026-10-25 s.d. 10-26 | `1de4000`, `578a91c` | Mukhamad Jibril Hidayatullah | Peningkatan usability MVP Share.Bill dan dokumen AP1 P6. |
| 2026-12-03 | `359dcdc`, `c0e02e6` | `--list` *(akun `@marchelmlg548-tech`)* | Penambahan modul utilitas perhitungan, Footer, serta pembersihan berkas tugas lama. |
| 2026-12-03 s.d. 12-04 | `b8dc088` | Mukhamad Jibril Hidayatullah | Refinement UI frontend Share.Bill, kontras WCAG AA, target sentuh 44px, dan aksesibilitas. |
| 2026-12-04 | `610ed16`, `0e4222d` | `--list` / Marchel Yohannes Sihombing | Integrasi perbaikan UI refined dengan perbaikan fungsional MVP dan konfigurasi `vercel.json`. |
| 2026-12-04 | `0b5f53f` | Daffa Muhamad Ramadhan *(author Git: `Daffa`, `@Daffa-ramadhan`)* | Peningkatan validasi input biaya (pajak, layanan, diskon) pada `CreateBill`. |
| 2026-12-06 | `918238f` & CI Run `#47672872197` | Mukhamad Jibril Hidayatullah (`@Jibril061`) | Penambahan template Issue/PR, `.github/workflows/ci.yml`, `tests/calculations.test.ts` (8 test), dokumentasi kolaborasi, serta CI Run #1 (`push`, `success`, 57 detik). |
| 2026-12-06 | `122e541`, Issue `#1`, PR `#2`, CI Run `#47675840879` | Mukhamad Jibril Hidayatullah (`@Jibril061`) | Implementasi Tiket #3 (`public/offline.html` & `public/manifest.json`) pada branch `feat/3-align-offline-theme`, pembuatan Issue `#1`, pembukaan PR `#2` (`Closes #1`), dan verifikasi CI Run #2 (`pull_request`, `success`, 22 detik). |
| 2026-12-07 | Issues `#1`, `#3`–`#8`, PR `#2` (`940e161`), CI Run `#47680474961`, Branch Protection `main`, & [Share.Bill Sprint 2 Board](https://github.com/users/Jibril061/projects/1) | Mukhamad Jibril Hidayatullah (`@Jibril061`) *(dengan AI-Assisted Code Review)* | Pembuatan label Sprint 2 & 6 Issue sisa (`#3`–`#8`), AI-Assisted Code Review pada PR `#2`, squash-merge PR `#2` (`940e161`, menutup Issue `#1`), verifikasi CI Run #3 pasca-merge (`47680474961`, `success`, 24 detik total / job `verify` 21 detik), aktivasi Branch Protection `main` (`protected: true`, wajib `verify`), pembuatan `Share.Bill Sprint 2 Board` publik 5 kolom (`Backlog`, `To Do`, `In Progress`, `Review`, `Done`) + custom field `Priority` & `Due Date`, serta penempatan Issue `#1` (`Done`), `#3`–`#4` (`To Do`), dan `#5`–`#8` (`Backlog`). |
| 2026-12-08 s.d. 12-09 | PR `#9` (`fix/sprint2-validation`), CI Run `#48089508052` & `#48107167183`, Perbaikan Prettier/CI Lokal | Marchel Yohannes Sihombing (`@marchelmlg548-tech`) & Mukhamad Jibril Hidayatullah (`@Jibril061`) | Marchel membuka PR `#9` (3 commit: `fa9b52c`, `ded8388`, `cf485ba`) untuk integrasi validasi CreateBill; CI awal `#48089508052` gagal di gate Prettier PR sebelum diperbaiki via `cf485ba` hingga CI Run `#48107167183` lulus `Success` (83 detik); `Jibril061` ditunjuk sebagai requested reviewer pada 9 Desember; **Peer Review: Completed by the QWERTY Team** secara internal; serta perbaikan lokal Prettier (`.gitattributes` LF, 7 file terformat tanpa ubah logika, `ci.yml` strict `format:check`, dan sinkronisasi docs) diverifikasi lulus tanpa push ke remote. |

---

## Bagian 2: Log Progres Harian Terverifikasi (Sprint 2)

Tabel berikut merangkum progres harian nyata yang memiliki bukti commit, Issue, PR, eksekusi CI, atau konfigurasi GitHub API pada periode Sprint 2:

| Tanggal | Anggota | Yang Dikerjakan (Done) | Rencana Berikutnya (Next) | Blocker / Kendala |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-03 | Marchel Yohannes Sihombing (`@marchelmlg548-tech`) | Menambahkan modul utilitas perhitungan & Footer (`359dcdc`) serta membersihkan berkas tugas lama (`c0e02e6`). | Integrasi perbaikan MVP dan konfigurasi deploy Vercel. | Konfigurasi `git config user.name` lokal masih tertulis `--list`. |
| 2026-12-04 | Mukhamad Jibril Hidayatullah, Marchel Yohannes Sihombing, & Daffa Muhamad Ramadhan | Refinement UI & aksesibilitas (`b8dc088`), integrasi perbaikan MVP + `vercel.json` (`0e4222d`), dan validasi input biaya (`0b5f53f`). | Menyiapkan workflow kolaborasi tim, Issue/PR template, dan CI GitHub Actions. | Seluruh perubahan masih diintegrasikan langsung ke `main` sebelum branch protection aktif. |
| 2026-12-06 | Mukhamad Jibril Hidayatullah (`@Jibril061`) | Push artefak kolaborasi & CI (`918238f`), CI Run #1 hijau; implementasi Tiket #3 pada branch `feat/3-align-offline-theme` (`122e541`), buka Issue `#1` & PR `#2`, dan CI Run #2 (`pull_request`) hijau. | Review PR `#2`, pembuatan 6 Issue sisa Sprint 2, merge ke `main`, dan aktivasi Branch Protection Rule. | Membutuhkan penyelesaian review/merge PR `#2` serta pembuatan board GitHub Projects. |
| 2026-12-07 | Mukhamad Jibril Hidayatullah (`@Jibril061`) | Memberi label Issue `#1`, membuat 6 Issue Sprint 2 baru (`#3`–`#8`) berformat Given-When-Then, memposting AI-Assisted Code Review pada PR `#2`, squash-merge PR `#2` (`940e161`) yang menutup Issue `#1`, CI Run #3 (`47680474961`) lulus `success` (24 detik total / job `verify` 21 detik), mengaktifkan Branch Protection pada `main` (`protected: true`, wajib `verify`), membuat & menautkan `Share.Bill Sprint 2 Board` (`https://github.com/users/Jibril061/projects/1`, `PUBLIC`, `BOARD_LAYOUT`) dengan 5 kolom (`Backlog`, `To Do`, `In Progress`, `Review`, `Done`) + field `Priority` & `Due Date`, serta menempatkan `#1` ke `Done`, `#3`–`#4` ke `To Do`, dan `#5`–`#8` ke `Backlog`. | Penetapan Assignee dan Due Date pada kartu `#3`–`#8` bersama anggota kelompok QWERTY, lalu mengeksekusi implementasi & PR lanjutan (`#3`–`#8`). | Assignee & Due Date belum ditetapkan; belum ada formal GitHub approval. |
| 2026-12-08 s.d. 12-09 | Marchel Yohannes Sihombing (`@marchelmlg548-tech`) & Mukhamad Jibril Hidayatullah (`@Jibril061`) | Marchel membuka PR `#9` (`fix/sprint2-validation -> main`, 3 commit `fa9b52c`, `ded8388`, `cf485ba`) untuk validasi CreateBill & perbaikan Prettier sehingga CI `#48107167183` lulus (83 detik). `Jibril061` diminta sebagai reviewer PR `#9`. **Reviewed by the QWERTY Team** secara internal, dan perbaikan lokal Prettier + strict CI `format:check` + dokumentasi lulus `lint`, `format:check`, `8/8 test`, `build`. | Review formal & keputusan merge PR `#9` di GitHub, commit/PR perbaikan Prettier & CI lokal setelah PR `#9` selesai, serta pengisian Assignee/Due Date Issues `#3`–`#8`. | PR `#9` masih `OPEN` (`reviews: []` di GitHub API); perbaikan Prettier/CI baru tersedia lokal (belum di-push); Assignee/Due Date masih `[Perlu dikonfirmasi tim]`. |

### Template Entri Harian Tambahan (Untuk Diisi Anggota Tim)

```markdown
### Laporan Harian - [YYYY-MM-DD]
- **Anggota yang melapor:** [Nama Anggota]
- **Yang dikerjakan (Done):**
  - [Aktivitas nyata + referensi #nomor-tiket / PR]
- **Rencana berikutnya (Next):**
  - [Target aktivitas berikutnya]
- **Blocker:**
  - [Tidak ada / deskripsi hambatan]
```

---

## Bagian 3: Status Fitur Lanjutan melalui Pull Request (`PR #2`)

- **Issue Terkait:** Issue `#1` ([Align offline page and PWA manifest with Share.Bill theme](https://github.com/Jibril061/Share.Bill/issues/1), status: **Closed** pada `2026-12-06T17:39:50Z` / `2026-12-07 00:39:50 WIB`).
- **Pull Request:** PR `#2` ([feat(ui): align offline page and PWA manifest with Share.Bill theme](https://github.com/Jibril061/Share.Bill/pull/2), `feat/3-align-offline-theme -> main`, squash-merge commit `940e1615b8f0560f8a9c038c9e5d450cbf4d72f5` pada `2026-12-06T17:39:49Z` / `2026-12-07 00:39:49 WIB`, branch fitur otomatis dihapus).
- **Cakupan Perubahan:** `public/offline.html` dan `public/manifest.json` (+201 / -83 baris): penyelarasan tema Deep Navy (`#162437`) dan Electric Blue (`#0265DC`), kontras WCAG AA (`5.39:1` s.d. `15.65:1` pada 10 pasangan warna), skip link, `:focus-visible`, dan tombol minimal 44px.
- **Tinjauan & Verifikasi:** Melalui **AI-Assisted Code Review** transparan ([komentar PR #2](https://github.com/Jibril061/Share.Bill/pull/2#issuecomment-7461798602)) dengan temuan minor non-blocking (`/logo/sharebill-logo.png` disarankan masuk `PRECACHE_ASSETS` pada `public/sw.js` di iterasi berikut), seluruh pemeriksaan otomatis (`verify` Run `#47675840879`, Vercel Preview, dan CI pasca-merge `main` Run `#47680474961`) berstatus **Success**.
- **Catatan Transparansi (Internal vs. Formal GitHub Review):** Tinjauan kolaboratif internal kelompok (**Peer Review: Completed by the QWERTY Team**) membedakan status kerja tim secara internal dari status formal pada API GitHub: PR `#2` hanya memiliki komentar AI-Assisted Code Review tanpa *formal human approval* di GitHub (`0` formal approvals), sedangkan PR `#9` masih berstatus `OPEN` menunggu persetujuan formal reviewer `@Jibril061` di GitHub.
