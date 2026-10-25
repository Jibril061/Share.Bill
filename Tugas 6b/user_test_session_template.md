# Template Lembar Observasi Sesi Pengujian Pengguna (User Test Session)
**Proyek:** Share.Bill (Aplikasi Web Split Bill Pesanan Kelompok)  
**Kelompok AP1:** QWERTY  
**Kode Dokumen:** Tugas 6b — Praktik Terarah B (Modul Mandiri Pertemuan 6)  

---

> **Petunjuk Penggunaan:**  
> Salin (*duplicate*) berkas ini untuk setiap peserta yang diuji (misal: `session_P1.md`, `session_P2.md`, dst.). Isi setiap bagian secara objektif berdasarkan pengamatan langsung selama sesi pengujian berlangsung. **Jangan mengarang data atau mengisi angka/kutipan fiktif.**

---

## 1. Metadata Sesi & Profil Peserta Anonim

| Parameter | Data Hasil Pengujian |
| :--- | :--- |
| **ID Peserta** | `P[X]` *(misal: P1 / P2 / P3 / P4 / P5)* |
| **Tanggal & Waktu Sesi** | `[YYYY-MM-DD, HH:MM WIB]` |
| **Durasi Sesi Total** | `[... menit]` *(Estimasi 15–20 menit)* |
| **Peran Penguji** | Moderator: `[Nama]` \| Notulis/Observer: `[Nama]` |
| **Lokasi / Mode Pengujian** | `[Tatap muka langsung / Daring via Google Meet / Zoom]` |
| **Perangkat yang Digunakan** | `[Laptop / PC Desktop / Tablet / Smartphone]` |
| **Sistem Operasi & Layar** | `[Windows 11 / macOS / Linux / Android / iOS]` — `[Resolusi Layar, misal: 1920x1080]` |
| **Peramban Web (Browser)** | `[Google Chrome / Mozilla Firefox / Microsoft Edge / Safari] (Versi: ...)` |
| **Karakteristik / Profil** | Usia: `[18–25 tahun]` \| Status: `[Mahasiswa / Dewasa Muda]` \| Frekuensi Split Bill: `[Sering / Kadang-kadang]` |

### Pernyataan Persetujuan Peserta (*Informed Consent*)
- [ ] Peserta telah membaca/mendengarkan pengantar pengujian.
- [ ] Peserta memahami bahwa yang dievaluasi adalah **antarmuka aplikasi Share.Bill**, bukan kepintaran atau kecakapan pribadi peserta.
- [ ] Peserta menyetujui sesi dicatat/diamati secara sukarela dan dapat menghentikan sesi kapan saja.
- [ ] Anonimitas terjamin: tidak ada nama lengkap, nomor HP, surel, atau data sensitif yang disimpan.

---

## 2. Skrip Pembuka Moderator (*Moderator Briefing Script*)

> *"Halo [Panggilan Peserta], terima kasih banyak atas kesediaan Anda meluangkan waktu hari ini.*  
> *Kami dari Tim Pengembang Share.Bill sedang mengembangkan aplikasi pembagian tagihan makan bersama. Hari ini kami ingin menguji prototipe awal aplikasi ini.*  
>  
> *Perlu kami tegaskan bahwa **kami sedang menguji aplikasi kami, bukan menguji kemampuan Anda**. Tidak ada jawaban yang salah atau tindakan yang keliru. Jika ada hal yang membuat Anda bingung, itu murni kelemahan desain kami yang harus kami perbaiki.*  
>  
> *Selama mencoba aplikasi, kami memohon Anda untuk **berpikir dengan suara keras (think-aloud protocol)**. Ceritakan apa yang Anda lihat, apa yang Anda cari, apa yang Anda pikirkan saat mengklik sesuatu, dan apa yang membingungkan Anda.*  
>  
> *Apakah ada pertanyaan sebelum kita mulai?"*

---

## 3. Catatan Observasi Berbasis Skenario Tugas (T1 – T4)

### Tugas 1 (T1): Navigasi dari Beranda ke Formulir Buat Tagihan
* **Konteks & Instruksi Pengguna:**  
  *"Anda membuka aplikasi Share.Bill untuk pertama kalinya setelah makan bersama teman-teman. Silakan perhatikan Beranda sebentar, lalu temukan cara untuk mulai membuat sesi tagihan baru."*
* **Kriteria Keberhasilan (Target 6a):** Tiba di halaman `/create-bill` dalam waktu ≤ 15 detik tanpa bantuan moderator; salah klik = 0.
* **Hasil Pengujian Aktual:**
  - Status: `[ ] Berhasil (≤ 15s)   [ ] Parsial (> 15s / ada ragu)   [ ] Gagal   [ ] Belum Diuji`
  - Waktu Penyelesaian (*Time-on-Task*): `[... detik]`
  - Jumlah Kesalahan / Salah Klik (*Error Count*): `[... kali]`
  - Tingkat Keparahan Kendala (*Severity*): `[ ] 0 (Kosmetik)   [ ] 1 (Minor)   [ ] 2 (Mayor)   [ ] 3 (Blokir)`
* **Perilaku & Kendala yang Diamati:**  
  *(Catat: Apakah peserta membaca card langkah? Apakah tombol 'Buat Tagihan Sekarang' langsung terlihat? Di mana kursor pertama kali diarahkan?)*  
  `[Tulis observasi objektif di sini]`
* **Kutipan Verbatim Peserta:**  
  > `"[Tuliskan kata-kata persis yang diucapkan peserta saat mengerjakan T1]"`

---

### Tugas 2 (T2): Pengisian & Validasi Input Nama Tagihan
* **Konteks & Instruksi Pengguna:**  
  *"Sekarang Anda berada di formulir Buat Tagihan. Coba isi nama sesi tagihan ini, kemudian kosongkan kembali teks tersebut dan klik di luar area input untuk melihat apa yang terjadi pada antarmuka."*
* **Kriteria Keberhasilan (Target 6a):** Sukses mengisi teks, lalu mengenali pesan galat merah (*'Nama tagihan wajib diisi.'*) saat fokus berpindah (*blur*) dalam waktu ≤ 25 detik tanpa disorientasi.
* **Hasil Pengujian Aktual:**
  - Status: `[ ] Berhasil (≤ 25s)   [ ] Parsial   [ ] Gagal   [ ] Belum Diuji`
  - Waktu Penyelesaian (*Time-on-Task*): `[... detik]`
  - Jumlah Kesalahan / Salah Klik (*Error Count*): `[... kali]`
  - Tingkat Keparahan Kendala (*Severity*): `[ ] 0 (Kosmetik)   [ ] 1 (Minor)   [ ] 2 (Mayor)   [ ] 3 (Blokir)`
* **Perilaku & Kendala yang Diamati:**  
  *(Catat: Apakah peserta menyadari border input berubah merah dan pesan error muncul? Apakah teks helper terbaca?)*  
  `[Tulis observasi objektif di sini]`
* **Kutipan Verbatim Peserta:**  
  > `"[Tuliskan kata-kata persis yang diucapkan peserta saat mengerjakan T2]"`

---

### Tugas 3 (T3): Penambahan Anggota & Daftar Menu Pesanan
* **Konteks & Instruksi Pengguna:**  
  *"Lihat bagian Anggota Tagihan dan Daftar Menu Pesanan. Silakan masukkan nama teman Anda yang ikut makan bersama, lalu klik '+ Tambah Anggota'. Setelah itu, masukkan satu menu pesanan makanan atau minuman beserta harganya, lalu klik '+ Tambah Menu'."*
* **Kriteria Keberhasilan (Target MVP):** Berhasil menambahkan minimal 1 nama anggota ke dalam daftar chip dan 1 menu pesanan ke dalam tabel dalam waktu ≤ 30 detik tanpa bantuan moderator; salah klik ≤ 1.
* **Hasil Pengujian Aktual:**
  - Status: `[ ] Berhasil (≤ 30s)   [ ] Parsial   [ ] Gagal   [ ] Belum Diuji`
  - Waktu Penyelesaian (*Time-on-Task*): `[... detik]`
  - Jumlah Kesalahan / Salah Klik (*Error Count*): `[... kali]`
  - Tingkat Keparahan Kendala (*Severity*): `[ ] 0 (Kosmetik)   [ ] 1 (Minor)   [ ] 2 (Mayor)   [ ] 3 (Blokir)`
* **Perilaku & Kendala yang Diamati:**  
  *(Catat: Apakah peserta menemukan kolom nama anggota dengan mudah? Apakah pengetikan harga menu lancar? Apakah chip anggota dan baris tabel menu langsung diperhatikan?)*  
  `[Tulis observasi objektif di sini]`
* **Kutipan Verbatim Peserta:**  
  > `"[Tuliskan kata-kata persis yang diucapkan peserta saat mengerjakan T3]"`

---

### Tugas 4 (T4): Eksekusi Hitung Tagihan & Aksi Reset Formulir
* **Konteks & Instruksi Pengguna:**  
  *"Sekarang klik tombol 'Hitung Tagihan' di bagian bawah dan perhatikan hasil rincian biaya yang muncul. Setelah selesai mencermati, klik tombol 'Reset Form' dan amati respon antarmuka."*
* **Kriteria Keberhasilan (Target MVP):** Berhasil memicu munculnya kartu Hasil Perhitungan Tagihan dengan pembagian biaya per orang yang akurat, serta tombol *'Reset Form'* berhasil mengosongkan seluruh formulir dan memunculkan umpan balik hijau dalam ≤ 20 detik.
* **Hasil Pengujian Aktual:**
  - Status: `[ ] Berhasil (≤ 20s)   [ ] Parsial   [ ] Gagal   [ ] Belum Diuji`
  - Waktu Penyelesaian (*Time-on-Task*): `[... detik]`
  - Jumlah Kesalahan / Salah Klik (*Error Count*): `[... kali]`
  - Tingkat Keparahan Kendala (*Severity*): `[ ] 0 (Kosmetik)   [ ] 1 (Minor)   [ ] 2 (Mayor)   [ ] 3 (Blokir)`
* **Perilaku & Kendala yang Diamati:**  
  *(Catat: Apakah peserta langsung memahami rincian total dan tagihan per orang? Apakah peserta memperhatikan notifikasi sukses saat formulir direset?)*  
  `[Tulis observasi objektif di sini]`
* **Kutipan Verbatim Peserta:**  
  > `"[Tuliskan kata-kata persis yang diucapkan peserta saat mengerjakan T4]"`

---

## 4. Survei Kepuasan Ringkas Pasca-Uji (*Post-Test Survey*)

*Instrumen diberikan segera setelah skenario selesai (Skala Likert 1–5: 1 = Sangat Sulit/Tidak Jelas, 5 = Sangat Mudah/Sangat Jelas):*

| No | Pernyataan Survei | Skor (1–5) | Keterangan / Komentar Peserta |
| :---: | :--- | :---: | :--- |
| **Q1** | Menemukan tombol navigasi untuk membuat tagihan baru dari Beranda. | `[ ... ]` | `[Catatan alasan skor]` |
| **Q2** | Kejelasan pesan galat (*error*) merah saat nama tagihan kosong. | `[ ... ]` | `[Catatan alasan skor]` |
| **Q3** | Kemudahan menambahkan nama anggota dan menu pesanan berharga. | `[ ... ]` | `[Catatan alasan skor]` |
| **Q4** | Kejelasan rincian hasil perhitungan tagihan dan pembagian per orang. | `[ ... ]` | `[Catatan alasan skor]` |
| **Q5** | Kejelasan umpan balik ketika formulir direset (*Reset Form*). | `[ ... ]` | `[Catatan alasan skor]` |

### Single Ease Question (SEQ)
> *"Secara keseluruhan, seberapa mudah atau sulit menyelesaikan alur eksplorasi awal Share.Bill hari ini?"*  
> Skala 1 (Sangat Sulit) hingga 7 (Sangat Mudah): **`[ ... / 7 ]`**

---

## 5. Catatan Pengamat & Interpretasi (*Observer Reflections*)

### Fakta Teramati (*Objective Facts*)
- `[Catat fakta perilaku, keraguan kursor, ekspresi mimik muka, atau jeda waktu tanpa asumsi]`

### Interpretasi Pengamat (*Subjective Interpretation*)
- `[Catat hipotesis mengapa peserta mengalami kesulitan pada titik tertentu]`

### Temuan Awal & Rekomendasi Perubahan (*Initial Insights & Action Items*)
1. **Temuan Awal:** `[Ringkasan temuan kritis]`
2. **Potensi Perbaikan Desain (Tugas 6c/6d):** `[Ide solusi konkret yang dapat dimasukkan ke backlog prioritas]`

---

## 6. Penutupan Sesi (*Debriefing Script*)
> *"Sesi pengujian telah selesai. Umpan balik yang Anda berikan sangat berharga bagi kami untuk menyempurnakan Share.Bill pada iterasi berikutnya. Terima kasih banyak atas waktu dan bantuannya!"*
