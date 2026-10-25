# Panduan Pelaksanaan & Pengisian Tugas 6b: User Test Session Summaries
**Proyek:** Share.Bill (Aplikasi Web Pembagian Tagihan Berbasis Pesanan Kelompok)  
**Kelompok AP1:** QWERTY  
**Anggota Tim:**
- Mukhamad Jibril Hidayatullah
- Daffa Muhamad Ramadhan
- Marchel Yohannes Sihombing

---

## 1. Latar Belakang & Tujuan Dokumen
Dokumen ini disusun untuk memenuhi capaian praktikum **Praktik Terarah B — Tugas 6b (Ringkasan Sesi Uji / User Test Session Summaries)** pada mata kuliah Application Project 1 (AP1), mengacu pada **Modul Mandiri Pertemuan 6: Iterasi Desain Berbasis Umpan Balik Pengguna (Bagian 1)**.

Tujuan utama dari penyiapan artefak di folder ini adalah:
1. Menyediakan kerangka instrumen pengujian kegunaan (*usability testing framework*) yang baku dan terstandarisasi.
2. Memfasilitasi tim mahasiswa dalam menjalankan minimal **3 hingga 5 sesi pengujian empiris nyata** secara terstruktur, objektif, dan terukur.
3. Memastikan pemisahan yang ketat antara **fakta teramati (*observed facts*)**, **kutipan langsung (*verbatim quotes*)**, **interpretasi pengamat (*observer inferences*)**, dan **rekomendasi desain (*action items*)**.

> **PENTING — Integritas Data & Larangan Data Fiktif:**  
> Berkas laporan Word (`.docx`) dan PDF (`.pdf`) pada folder ini disiapkan sebagai **template dokumentasi resmi siap-isi**. Belum ada data peserta, waktu pengerjaan, jumlah salah klik, kutipan verbatim, atau skor survei aktual yang dicantumkan. Seluruh data wajib diisi setelah sesi pengujian pengguna benar-benar dilaksanakan bersama responden nyata.

---

## 2. Struktur Berkas dalam Folder `Tugas 6b/`

| Nama Berkas | Format | Fungsi & Deskripsi |
| :--- | :---: | :--- |
| `AP1_P6_KelompokQWERTY_User_Test_Session_Summaries.docx` | DOCX | Dokumen laporan utama yang dapat disunting langsung di Microsoft Word atau Google Docs setelah data terkumpul. Berisi petunjuk dan 5 lembar ringkasan peserta (P1–P5). |
| `AP1_P6_KelompokQWERTY_User_Test_Session_Summaries.pdf` | PDF | Versi siap-baca dan siap-kumpul dari laporan sesi uji, dengan tata letak rapi, tabel terstruktur, dan pembagian 1 halaman per peserta. |
| `user_test_session_template.md` | Markdown | Template lembar kerja observasi yang dapat disalin (*duplicate*) untuk setiap peserta (`session_P1.md`, `session_P2.md`, dst.) saat mencatat jalannya sesi pengujian. |
| `user_test_data_template.csv` | CSV | Template tabel matriks data tabular untuk tabulasi kuantitatif (waktu, salah klik, status hasil, skor kepuasan, keparahan isu). |
| `README.md` | Markdown | Berkas panduan operasional lengkap ini. |

---

## 3. Protokol Pelaksanaan Pengujian Nyata (3–5 Sesi Peserta)

Untuk memperoleh data yang valid dan memenuhi rubrik penilaian AP1 (minimal 70/100), ikuti 4 tahapan berikut:

### Tahap 1: Persiapan & Rekrutmen (Sebelum Sesi)
1. **Rekrut Responden:** Pilih 3–5 orang sesuai profil target pengguna Share.Bill (mahasiswa atau dewasa muda usia 18–25 tahun yang terbiasa makan bersama dan bertransaksi non-tunai/QRIS).
2. **Jalankan Aplikasi Lokal:**
   ```bash
   npm run dev
   ```
   Pastikan aplikasi berjalan di peramban (biasanya di `http://localhost:5173/`).
3. **Bagi Peran Anggota Kelompok:**
   - **Moderator:** Memandu peserta, membacakan skrip pembuka dan instruksi tugas tanpa mengarahkan (*non-leading*).
   - **Notulis/Observer:** Mencatat waktu pengerjaan (*stopwatch*), menghitung salah klik, mencatat kata-kata persis yang diucapkan peserta, dan merekam ekspresi/keraguan.
4. **Siapkan Berkas Observasi:**
   Salin `user_test_session_template.md` menjadi:
   - `session_P1.md`
   - `session_P2.md`
   - `session_P3.md`
   - *(Opsional: `session_P4.md` dan `session_P5.md` jika menguji 5 peserta)*.

---

### Tahap 2: Pelaksanaan Sesi Pengujian (15–20 Menit per Peserta)
1. **Pembukaan & Informed Consent (2–3 menit):**
   - Bacakan skrip pada bagian 2 berkas `user_test_session_template.md`.
   - Tegaskan bahwa **aplikasi yang sedang diuji, bukan kecerdasan pengguna**.
   - Minta persetujuan peserta (*informed consent*) dan pastikan peserta anonim (P1, P2, P3, dst.).
2. **Jalankan Think-Aloud Protocol:**
   - Instruksikan peserta untuk mengutarakan apapun yang dipikirkan secara lisan selama mengoperasikan antarmuka.
3. **Uji 4 Skenario Tugas Kritis (T1 – T4):**
   - **Tugas 1 (T1) — Navigasi Beranda ke Formulir:** Minta peserta membuka Beranda lalu mencari jalan untuk mulai membuat tagihan (`/create-bill`).
   - **Tugas 2 (T2) — Validasi Nama Tagihan:** Minta peserta mengetik nama tagihan, mengosongkannya, lalu klik di luar input (*blur*) untuk mengamati munculnya validasi galat merah.
   - **Tugas 3 (T3) — Penambahan Anggota & Menu:** Minta peserta memasukkan nama teman yang ikut serta dan menambahkan menu pesanan makanan/minuman beserta harganya.
   - **Tugas 4 (T4) — Eksekusi Hitung & Reset:** Minta peserta mengklik *Hitung Tagihan* untuk memeriksa hasil pembagian biaya per orang, lalu mengklik tombol *Reset Form*.

---

### Tahap 3: Pengumpulan Umpan Balik & Pasca-Uji (3–5 Menit)
1. **Berikan Survei Kepuasan Ringkas:**
   - Minta peserta memberikan skor 1–5 untuk 5 pernyataan kuesioner.
   - Minta nilai *Single Ease Question (SEQ)* skala 1–7.
2. **Tanyakan Pertanyaan Penutup Singkat:**
   - *"Apa hal yang paling membingungkan Anda tadi?"*
   - *"Jika Anda bisa mengubah satu hal di halaman tadi, apa yang ingin Anda ubah?"*
3. **Tutup Sesi & Ucapkan Terima Kasih.**

---

### Tahap 4: Tabulasi Data & Penentuan Skala Keparahan (*Severity*)
Kategorikan setiap kendala yang dialami peserta menggunakan skala keparahan standar Nielsen / Modul 6:
- **0 = Kosmetik:** Masalah estetika minor (misal: warna teks kurang kontras tipis) yang tidak menghambat tugas.
- **1 = Minor:** Pengguna sempat ragu sesaat (1–3 detik) namun berhasil menyelesaikan tugas sendiri.
- **2 = Mayor:** Pengguna mengalami disorientasi, salah klik berulang kali, atau memerlukan waktu lama untuk menemukan elemen.
- **3 = Blokir (*Critical Blocker*):** Pengguna sama sekali gagal menyelesaikan tugas atau menyerah (*task failed*).

Salin data kuantitatif ke dalam `user_test_data_template.csv`.

---

## 4. Cara Memperbarui Laporan Akhir (Word & PDF)

Setelah minimal 3 sesi pengujian selesai dicatat:
1. **Perbarui Dokumen Word (`.docx`):**
   - Buka `AP1_P6_KelompokQWERTY_User_Test_Session_Summaries.docx`.
   - Masukkan data nyata hasil pengujian ke tabel dan kolom untuk lembar P1, P2, P3 (serta P4, P5 jika diuji).
   - Hapus penanda `[Belum Dilaksanakan / Template Siap-Isi]` dan ganti dengan tanggal pelaksanaan nyata.
2. **Perbarui Dokumen PDF (`.pdf`):**
   - Ekspor kembali dari Word (*File -> Export / Save As PDF*), ATAU
   - Jalankan skrip pembangun otomatis yang tersedia di direktori `scratch/` untuk mengompilasi versi PDF berstandar cetak A4.
3. **Verifikasi Kerapian:**
   - Pastikan setiap peserta tetap menempati **1 halaman penuh tersendiri** tanpa pergeseran tata letak atau pemotongan tabel.

---

## 5. Hubungan dengan Tugas Selanjutnya

| Tugas | Luaran (*Deliverable*) | Hubungan dengan Tugas 6b |
| :--- | :--- | :--- |
| **Tugas 6a** | `AP1_P6_KelompokQWERTY_Research_Plan.pdf` | **Pondasi acuan:** Menyediakan skenario tugas (T1–T4), metrik target, dan kriteria keberhasilan. |
| **Tugas 6b** | `AP1_P6_KelompokQWERTY_User_Test_Session_Summaries.pdf` | **Tahap saat ini:** Mengumpulkan data empiris nyata dari 3–5 pengguna ke dalam lembar ringkasan terstruktur. |
| **Tugas 6c** | `AP1_P6_KelompokQWERTY_Findings_Backlog.pdf` | **Tahap berikutnya:** Mengelompokkan isu dari Tugas 6b (*affinity mapping*), merumuskan *How-Might-We (HMW)*, dan menyusun prioritas perbaikan (*ICE / MoSCoW*). |
| **Tugas 6d** | `AP1_P6_KelompokQWERTY_Prototype_Iter1.pdf` | **Implementasi:** Menerapkan revisi desain pada 1–2 layar utama berdasarkan temuan prioritas. |

---

## 6. Pengungkapan Penggunaan AI (*AI Disclosure*)
Penyusunan arsitektur dokumentasi, template instrumen observasi, struktur CSV, dan otomatisasi tata letak laporan pada folder ini dibantu oleh AI Coding Assistant (Antigravity). Seluruh skenario pengujian diverifikasi secara langsung terhadap kode sumber aktual aplikasi Share.Bill oleh Kelompok QWERTY. Seluruh data pengujian, kutipan verbatim, dan temuan aktual **wajib merupakan hasil interaksi riil peserta uji coba manusia**.
