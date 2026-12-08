# Daftar Tiket Prioritas Sprint 2 Share.Bill (Tugas 10b)

Daftar tiket berikut disusun berdasarkan hasil audit kondisi aktual codebase Share.Bill (commit terakhir `b8dc088`), berada di dalam scope MVP, tidak menduplikasi fitur yang sudah selesai, dan siap disalin langsung ke **GitHub Issues** menggunakan template `.github/ISSUE_TEMPLATE/sprint-ticket.yml`.

> **Catatan Placeholder:** Kolom **Assignee** dan **Due Date** ditandai `[Perlu dikonfirmasi tim]` karena pembagian PIC antaranggota kelompok QWERTY serta jadwal internal Sprint 2 belum ditetapkan pada repository.

---

## Ringkasan Daftar Tiket Sprint 2

| No | Judul Tiket | Label | Prioritas | Dependensi | Assignee | Due Date |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | [CI] Penyempurnaan Format Prettier Existing, Penegakan CI Penuh & Branch Protection | `ci`, `chore` | High | Tidak ada | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 2 | [Test] Perluasan Cakupan Unit Test Kasus Tepi Lanjutan & Utilitas | `test` | High | #1 | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 3 | [UI/PWA] Penyelarasan Tema Deep Navy & Aksesibilitas pada offline.html dan manifest.json | `ui`, `enhancement` | Medium | Tidak ada | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 4 | [Enhancement] Validasi Eksplisit Input Pajak, Service Charge, dan Diskon pada CreateBill | `enhancement`, `bug` | Medium | #2 | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 5 | [UX] Indikator Pemulihan Draft sessionStorage pada Halaman CreateBill | `enhancement`, `ui` | Medium | Tidak ada | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 6 | [QA] Pengujian Manual Responsivitas Lintas Perangkat, Keyboard, dan Eksperimen A/B | `qa` | Medium | #3, #4, #5 | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |
| 7 | [Docs/Chore] Pembaruan README Alur Kolaborasi dan Pembersihan Konfigurasi oxlint | `docs`, `chore` | Low | #1 | [Perlu dikonfirmasi tim] | [Perlu dikonfirmasi tim] |

---

## Detail Tiket Siap Salin ke GitHub Issues

### Tiket 1: [CI] Penyempurnaan Format Prettier Existing, Penegakan CI Penuh & Branch Protection
- **Label:** `ci`, `chore`
- **Prioritas:** High
- **Dependensi:** Tidak ada
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Workflow dasar `.github/workflows/ci.yml` sudah disiapkan secara lokal (belum teruji di server GitHub Actions) dengan pemeriksaan format ketat pada file PR yang berubah dan advisory untuk repo penuh. Tiket ini berfokus pada: (1) menguji eksekusi CI pertama kali di GitHub Actions setelah push/PR, (2) merapikan format Prettier 7 file `src/` existing (`Button.tsx`, `FormField.tsx`, `Header.tsx`, `index.css`, `CreateBill.tsx`, `calculations.ts`, `motion.tsx`), (3) menghapus `continue-on-error: true` agar `npm run format:check` bersifat blocking penuh, serta (4) mengaktifkan **Branch Protection Rule** (`verify`) pada branch `main`.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** PR khusus perapihan format telah merapikan 7 file `src/` existing sesuai `.prettierrc` dan `continue-on-error: true` dihapus dari `.github/workflows/ci.yml`,
   - **When** `npm run format:check` dan workflow GitHub Actions `CI` berjalan pada PR menuju `main`,
   - **Then** seluruh tahapan (`npm ci`, `npm run lint`, `npm run format:check`, `npm test`, `npm run build`) lulus dengan status hijau tanpa pengecualian advisory.
2. - **Given** Branch Protection Rule telah diaktifkan pada `main` di Settings GitHub,
   - **When** ada PR dengan pemeriksaan `verify` gagal atau belum disetujui reviewer,
   - **Then** tombol merge ke `main` diblokir oleh GitHub.

---

### Tiket 2: [Test] Perluasan Cakupan Unit Test Kasus Tepi Lanjutan & Utilitas
- **Label:** `test`
- **Prioritas:** High
- **Dependensi:** #1 (agar seluruh pengujian terverifikasi otomatis oleh CI di GitHub Actions)
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Dasar pengujian otomatis ringan (`8` test case pada `tests/calculations.test.ts` berbasis `node:test`) sudah tersedia untuk skenario utama, diskon persentase, diskon melebihi subtotal, anggota tanpa pesanan, dan `formatShareableSummaryText`. Tiket ini berfokus pada penambahan cakupan kasus tepi lanjutan, antara lain: sanitasi nilai negatif pada pajak/layanan/diskon, fallback `assignedMembers` yang tidak valid, pembulatan sisa pada nilai pecahan berulang dengan banyak anggota, serta pengujian utilitas tambahan (dengan memperhatikan bahwa `tsconfig.node.json` hanya mencakup modul non-DOM).

**Acceptance Criteria (Given-When-Then):**
1. - **Given** skenario kasus tepi lanjutan (input pajak/layanan negatif, diskon persentase di atas 100%, serta `assignedMembers` berisi nama tidak terdaftar),
   - **When** `npm test` dijalankan secara lokal maupun di GitHub Actions,
   - **Then** seluruh test case baru lulus, nilai `discrepancy` tetap `0`, dan tidak terjadi pembagian dengan nol.
2. - **Given** file test baru ditambahkan pada folder `tests/**/*.test.ts`,
   - **When** `npm test` dan `npm run build` (`tsc -b`) dijalankan,
   - **Then** test baru otomatis terdeteksi tanpa mengubah script `package.json` dan lulus pemeriksaan TypeScript.

---

### Tiket 3: [UI/PWA] Penyelarasan Tema Deep Navy & Aksesibilitas pada offline.html dan manifest.json
*(Direkomendasikan sebagai PR contoh pertama pada Tugas 10c dan PR fitur lanjutan pada Tugas 10e)*
- **Label:** `ui`, `enhancement`
- **Prioritas:** Medium
- **Dependensi:** Tidak ada
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Saat ini `public/offline.html` dan `public/manifest.json` masih menggunakan warna tema hijau lama (`#059669`), font `Arial`, dan tombol yang belum memenuhi target sentuh minimal 44x44px. Halaman fallback offline dan metadata PWA perlu diselaraskan dengan identitas visual terbaru Share.Bill (Deep Navy `#162437`, Electric Blue `#0265DC`, Slate `#f1f5f9`) serta standar kontras WCAG AA.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** pengguna membuka aplikasi dalam kondisi offline dan Service Worker menyajikan `/offline.html`,
   - **When** halaman fallback offline dirender pada viewport desktop maupun mobile (`375px`),
   - **Then** warna header, aksen tombol utama, dan kontras teks mengikuti palet Deep Navy (`#162437`) dan Electric Blue (`#0265DC`) dengan kontras minimal 4.5:1 serta tombol memiliki tinggi minimal `44px`.
2. - **Given** aplikasi dipasang sebagai PWA menggunakan `public/manifest.json`,
   - **When** manifest dibaca oleh peramban,
   - **Then** nilai `theme_color` dan `background_color` konsisten dengan `#162437` dan `#f1f5f9`.

---

### Tiket 4: [Enhancement] Validasi Eksplisit Input Pajak, Service Charge, dan Diskon pada CreateBill
- **Label:** `enhancement`, `bug`
- **Prioritas:** Medium
- **Dependensi:** #2
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Pada Langkah 4 di `src/pages/CreateBill.tsx`, kolom input manual pajak (`%`), biaya layanan (`%`), dan diskon (`Rp` atau `%`) baru mengandalkan atribut HTML `min`/`max` sehingga pengguna masih bisa mengetik angka negatif, persentase di atas 100%, atau diskon nominal melebihi subtotal tanpa pesan penjelasan di UI. Perlu ditambahkan validasi ringan dan pesan peringatan yang informatif tanpa mengubah rumus pembagian di `calculations.ts`.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** pengguna membuka bagian pengaturan manual Pajak, Service Charge, atau Diskon di halaman `CreateBill`,
   - **When** pengguna memasukkan nilai negatif atau persentase lebih dari `100%` (atau diskon nominal melebihi subtotal),
   - **Then** tampil pesan peringatan yang jelas di bawah kolom terkait dan sistem menjaga nilai efektif perhitungan tetap berada pada rentang yang valid.
2. - **Given** pengguna memilih preset valid (`0%`, `10%`, `11%` atau diskon dalam rentang wajar),
   - **When** kalkulasi otomatis diperbarui,
   - **Then** tidak ada pesan error yang muncul dan hasil pembagian per orang tetap akurat dengan selisih `Rp0`.

---

### Tiket 5: [UX] Indikator Pemulihan Draft sessionStorage pada Halaman CreateBill
- **Label:** `enhancement`, `ui`
- **Prioritas:** Medium
- **Dependensi:** Tidak ada
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Saat ini `CreateBill.tsx` otomatis memulihkan draft tagihan dari `sessionStorage` (`sharebill_active_draft_v2`) ketika halaman dimuat ulang, tetapi tidak memberi tahu pengguna bahwa data yang tampil berasal dari sesi tersimpan sebelumnya. Menambahkan notifikasi status ringkas membantu pengguna memahami kondisi data dan memberi opsi jelas bila ingin memulai sesi baru.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** pengguna telah mengisi nama tagihan, anggota, atau menu pada `/create-bill` lalu melakukan refresh halaman,
   - **When** halaman `CreateBill` selesai dimuat dan draft berhasil dipulihkan dari `sessionStorage`,
   - **Then** muncul banner status ringkas ber-atribut `role="status"` yang menginformasikan bahwa draft terakhir dipulihkan dari peramban serta dapat ditutup oleh pengguna.
2. - **Given** pengguna membuka `/create-bill` dalam kondisi `sessionStorage` kosong atau setelah menekan Reset Form,
   - **When** halaman dimuat,
   - **Then** banner pemulihan draft tidak ditampilkan.

---

### Tiket 6: [QA] Pengujian Manual Responsivitas Lintas Perangkat, Keyboard, dan Eksperimen A/B
- **Label:** `qa`
- **Prioritas:** Medium
- **Dependensi:** #3, #4, #5
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Berdasarkan laporan tahap refinement sebelumnya, verifikasi visual langsung di browser belum dilakukan karena keterbatasan koneksi Chrome DevTools otomatis. Tim perlu menjalankan checklist pengujian manual pada browser nyata (Chrome/Edge/mobile) untuk `Home`, `CreateBill` (`?v=a` dan `?v=b`), `NotFound`, serta mode offline.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** aplikasi dijalankan melalui `npm run dev` atau URL produksi `https://share-bill-inky.vercel.app`,
   - **When** diuji pada lebar layar desktop (`1280px`), tablet (`768px`), dan mobile (`375px`),
   - **Then** seluruh halaman bebas horizontal overflow, seluruh kontrol dapat dijangkau dengan keyboard (`Tab`, `Enter`, `Escape`), dan fokus trap modal reset berfungsi.
2. - **Given** parameter URL `?v=a` dan `?v=b` diakses pada `/create-bill`,
   - **When** pengguna mencoba skenario uji lengkap hingga menyalin ringkasan WhatsApp,
   - **Then** perbedaan perilaku Varian A dan Varian B berjalan sesuai rancangan eksperimen tanpa error konsol dan hasil pengujian terdokumentasi di laporan progres.

---

### Tiket 7: [Docs/Chore] Pembaruan README Alur Kolaborasi dan Pembersihan Konfigurasi oxlint
- **Label:** `docs`, `chore`
- **Prioritas:** Low
- **Dependensi:** #1
- **Assignee:** `[Perlu dikonfirmasi tim]`
- **Due Date:** `[Perlu dikonfirmasi tim]`

**Deskripsi:**
Memperbarui `README.md` agar mencantumkan tautan ke panduan kolaborasi (`docs/kolaborasi/`), daftar script baru (`format:check`, `test`), serta URL produksi, sekaligus memastikan apakah `oxlint` dan `.oxlintrc.json` tetap dipakai sebagai script opsional atau dihapus agar tidak ada konfigurasi linter yang terbengkalai.

**Acceptance Criteria (Given-When-Then):**
1. - **Given** anggota tim atau penguji membuka `README.md` di root repository,
   - **When** membaca bagian pengembangan dan kolaborasi,
   - **Then** tersedia panduan menjalankan `lint`, `format:check`, `test`, `build`, serta tautan ke dokumentasi workflow PR dan board GitHub Projects.
2. - **Given** keputusan tim terkait `oxlint` telah ditetapkan,
   - **When** script dan file konfigurasi diperiksa,
   - **Then** tidak ada file konfigurasi linter yang menganggur tanpa kejelasan penggunaan.
