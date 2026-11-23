# LAPORAN PROYEK SISTEM INFORMASI MANAJEMEN

## PERANCANGAN SISTEM INFORMASI MANAJEMEN PAWPIE (PETSHOP & GROOMING SPA) DENGAN METODE SDLC

```
                     [ LOGO UNIVERSITAS PAMULANG ]
```

**Disusun oleh:**
- **Nama**  : Hafid & Tim Proyek PAWPIE
- **NIM**   : *(Silakan isi NIM)*
- **Kelas** : *(Silakan isi Kelas, contoh: 06TPLP001)*

**PROGRAM STUDI TEKNIK INFORMATIKA**  
**FAKULTAS ILMU KOMPUTER**  
**UNIVERSITAS PAMULANG**  
**TAHUN 2026**

---

## DAFTAR ISI

- **BAB I PERENCANAAN SISTEM (SYSTEM PLANNING)**
  - 1.1 Latar Belakang
  - 1.2 Profil Organisasi
  - 1.3 Rumusan Masalah
  - 1.4 Tujuan dan Manfaat
  - 1.5 Ruang Lingkup Sistem
  - 1.6 Studi Kelayakan (*Feasibility Study*)
  - 1.7 Jadwal Pelaksanaan Proyek (Metode SDLC)
- **BAB II ANALISIS SISTEM (SYSTEM ANALYSIS)**
  - 2.1 Metode Pengumpulan Data
  - 2.2 Proses Bisnis yang Berjalan (*Current Business Process*)
  - 2.3 Identifikasi Masalah (*Problem Identification*)
  - 2.4 Pengguna dan Kebutuhan Informasi Berdasarkan Tingkatan Manajemen
  - 2.5 Kebutuhan Fungsional (*Functional Requirements - F-xx*)
  - 2.6 Kebutuhan Non-Fungsional (*Non-Functional Requirements - NF-xx*)
  - 2.7 Pemetaan Jenis Sistem Informasi (TPS, MIS, DSS, OAS)
- **BAB III DESAIN SISTEM (SYSTEM DESIGN)**
  - 3.1 Gambaran Sistem Usulan dan 6 Komponen SIM
  - 3.2 Desain Proses (Diagram Konteks & Flowchart Swimlane Usulan)
  - 3.3 Desain Basis Data (ERD 3NF & Kamus Data Terstruktur)
  - 3.4 Desain Output (Rancangan Laporan Manajerial)
  - 3.5 Desain Antarmuka (*User Interface Mockup*)
- **BAB IV RENCANA IMPLEMENTASI DAN PENGUJIAN**
  - 4.1 Rencana Implementasi Sistem
  - 4.2 Strategi Migrasi Data dan Pelatihan Pengguna (*User Training*)
  - 4.3 Manajemen Perubahan Organisasi (*Change Management*)
  - 4.4 Rencana Pengujian *Black-Box* (Pemetaan Kebutuhan F-xx)
  - 4.5 Rencana *User Acceptance Test* (UAT)
- **BAB V PEMELIHARAAN, EVALUASI, DAN RISIKO**
  - 5.1 Rencana Pemeliharaan Sistem (*System Maintenance*)
  - 5.2 Indikator Keberhasilan Berdasarkan Model DeLone & McLean
  - 5.3 Analisis Risiko dan Mitigasi
- **BAB VI PENUTUP**
  - 6.1 Kesimpulan
  - 6.2 Rekomendasi Pengembangan Lanjutan
- **DAFTAR PUSTAKA**
- **LAMPIRAN**

---

# BAB I: PERENCANAAN SISTEM

### 1.1 Latar Belakang
Industri perawatan hewan peliharaan (*pet care & grooming*) di Indonesia, khususnya di kawasan perkotaan Jabodetabek, mengalami peningkatan signifikan seiring tingginya tren kepemilikan hewan domestik seperti anjing dan kucing yang kini diposisikan sebagai bagian dari anggota keluarga (*pet humanization*). Layanan spa dan perawatan kecantikan anabul (anak bulu) menjadi kebutuhan primer demi menjaga kesehatan kulit, bulu, dan kenyamanan fisik hewan.

Namun, pada kenyataannya, banyak petshop dan salon perawatan hewan skala menengah masih mengandalkan pencatatan operasional manual berbasis buku catatan kasir atau aplikasi pesan instan WhatsApp yang tidak terintegrasi. Hal ini memicu terjadinya penumpukan antrean fisik di lokasi salon, ketidakpastian estimasi waktu pengerjaan, risiko anabul mengalami stres akibat waktu tunggu yang terlalu lama (*anxiety*), serta sering terjadinya *double booking* pada slot waktu yang sama karena kuota meja groomer tidak terkunci secara otomatis. Di sisi manajerial, pencatatan transaksi kasir POS fisik dan kontrol stok inventori produk makanan/shampoo sering kali terpisah dari rekapitulasi jasa grooming, mengakibatkan laporan pendapatan akhir hari rentan salah hitung.

Oleh karena itu, diperlukan perancangan dan penerapan **Sistem Informasi Manajemen (SIM) PAWPIE (Petshop & Grooming Spa)** berbasis web modern menggunakan metode **Software Development Life Cycle (SDLC)**. Sistem ini mengintegrasikan fungsi *Transaction Processing System* (TPS) untuk reservasi online mandiri, modul *Live Tracking* tahapan pengerjaan transparan (*Zero-Anxiety*), *Kanban Board* khusus stasiun kerja groomer, hingga pelaporan berkala bagi pemilik salon (*Management Information System* - MIS).

---

### 1.2 Profil Organisasi

Tabel 1.1 Profil Organisasi PAWPIE
| Aspek | Keterangan |
| :--- | :--- |
| **Nama Organisasi** | PAWPIE Petshop & Grooming Spa |
| **Bidang Usaha** | Jasa Perawatan Hewan (*Grooming & Spa Salon*) dan Retail Perlengkapan Hewan (*Petshop*) |
| **Alamat** | Ruko Boulevard Pamulang Estate No. 18, Pamulang Barat, Tangerang Selatan, Banten |
| **Jumlah Karyawan** | 6 Orang (1 Manajer/Owner, 1 Admin Kasir Front Desk, 3 Groomer Senior & Stylist, 1 Pet Attendant) |
| **Narasumber** | Cindy Clarissa (Head of Front Desk & Cashier Supervisor) & Aris Munandar (Senior Groomer) |
| **Struktur Organisasi** | Owner / Store Manager ➔ Admin Kasir & Front Desk ➔ Tim Groomer Stylist & Pet Attendant |

---

### 1.3 Rumusan Masalah
Berdasarkan telaah pada operasional PAWPIE, rumusan masalah proyek ini adalah:
1. Bagaimana merancang mekanisme reservasi online mandiri yang mampu melakukan *quota locking* per jam agar terhindar dari *double booking* meja salon?
2. Bagaimana membangun fitur pelacakan pengerjaan (*Live Tracker*) real-time yang dapat menurunkan rasa cemas (*anxiety*) pemilik saat anabul dirawat di salon?
3. Bagaimana mengotomatisasi alur pembatalan (*auto-refund*) dan *reschedule* jadwal secara transparan tanpa mengganggu anabul yang telah masuk meja grooming?
4. Bagaimana mengintegrasikan pencatatan penjualan produk petshop (kasir POS) dengan rekapitulasi harian jasa grooming ke dalam satu laporan manajerial terpusat?

---

### 1.4 Tujuan dan Manfaat

#### A. Tujuan
1. Menghasilkan sistem reservasi berbasis slot waktu dinamis dengan proteksi kapasitas meja salon secara otomatis.
2. Membangun modul *Live Tracker* berbasis checkpoint pengerjaan (Check-in, Spa Bath, Hair Dryer, Styling) yang tersinkronisasi langsung dari *Kanban Board* groomer.
3. Mengembangkan modul transaksi kasir POS (Point of Sale) fisik yang otomatis memperbarui stok produk petshop dan menerbitkan invoice digital/struk cetak.
4. Merancang dasbor pelaporan kinerja operasional dan pendapatan harian/mingguan bagi pimpinan toko.

#### B. Manfaat
- **Bagi Organisasi (PAWPIE):** Mencegah penumpukan antrean hewan di salon, meminimalisir selisih stok barang, dan meningkatkan efisiensi waktu kerja staf kasir maupun groomer.
- **Bagi Pengguna (Pet Owner):** Mendapatkan kepastian waktu layanan, transparansi pengerjaan anabul tanpa stres, kemudahan pembayaran via QRIS/E-Wallet, serta fleksibilitas reschedule/refund mandiri.
- **Bagi Penulis:** Mengimplementasikan teori mata kuliah Sistem Informasi Manajemen (SIM) dan Rekayasa Perangkat Lunak ke dalam pemecahan masalah dunia bisnis nyata.

---

### 1.5 Ruang Lingkup Sistem
Ruang lingkup perancangan sistem informasi PAWPIE dibatasi pada:
1. **Proses yang Dirancang:**
   - Registrasi dan manajemen biodata hewan peliharaan (*pet profile*, berat, jenis, ras, catatan alergi/temperamen).
   - Reservasi slot grooming dinamis dengan kuota maksimal meja per jam.
   - Gateway simulasi pembayaran digital (QRIS BCA & E-Wallet GoPay).
   - Pelacakan progres pengerjaan (*Live Tracker*) dan modul operasional salon (*Groomer Kanban Board*).
   - Pengajuan *reschedule* dan *refund 100% otomatis* (hanya berlaku pada status antrean `QUEUE`).
   - Kasir POS toko retail petshop, monitoring stok barang, dan cetak invoice pembayaran.
2. **Proses yang TIDAK Termasuk:**
   - Sistem penggajian (*payroll*) dan absensi biometrik karyawan salon.
   - Layanan rawat inap medis hewan intensif (*vet clinic / surgery*).
   - Pengiriman kurir ekspedisi logistik luar kota (hanya mendukung pengambilan di tempat / radius lokal).

---

### 1.6 Studi Kelayakan (*Feasibility Study*)

Tabel 1.2 Studi Kelayakan Proyek PAWPIE
| Aspek | Pertanyaan Evaluasi | Hasil Penilaian & Analisis |
| :--- | :--- | :--- |
| **Teknis (*Technical*)** | Apakah perangkat keras & perangkat lunak tersedia serta siap pakai? | **Layak.** Platform dibangun menggunakan arsitektur web modern (React 18, TypeScript, Tailwind CSS, Local Storage/IndexedDB) yang ringan dan dapat diakses melalui laptop kasir, tablet meja groomer, maupun smartphone pelanggan tanpa perlu instalasi server fisik mahal. |
| **Ekonomi (*Economic*)** | Apakah manfaat finansial sebanding dengan biaya investasi perancangan? | **Layak.** Mengeliminasi biaya kertas nota manual, mencegah hilangnya potensi transaksi akibat slot terbengkalai, dan menghemat biaya operasional penanganan komplain pelanggan. ROI diperkirakan tercapai dalam 3-4 bulan. |
| **Operasional (*Operational*)** | Apakah staf dan pengguna mampu serta antusias mengoperasikan sistem? | **Layak.** Antarmuka dirancang dengan gaya sentuh ramah (*tactile / neumorphic*) dengan kontras tinggi sehingga groomer dapat mengklik tombol status bahkan saat tangan menggunakan sarung tangan latex. Pelanggan disajikan navigasi visual bergambar anabul. |
| **Jadwal (*Schedule*)** | Apakah seluruh modul SDLC dapat diselesaikan tepat waktu sesuai timeline akademik? | **Layak.** Proyek dijadwalkan selesai dalam 8 sesi pertemuan terstruktur (P7 hingga P14) dengan pembagian tugas yang jelas. |

---

### 1.7 Jadwal Proyek (Metode SDLC)

Tabel 1.3 Matriks Jadwal Pelaksanaan Proyek (SDLC)
| Tahap SDLC | P7 | P9 | P10 | P11 | P12 | P13 | P14 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Perencanaan (*Planning*)** | ■ | | | | | | |
| **2. Analisis Kebutuhan (*Analysis*)** | | ■ | | | | | |
| **3. Perancangan Sistem (*Design*)** | | | ■ | ■ | | | |
| **4. Implementasi & Pengujian (*Implementation & Testing*)** | | | | | ■ | | |
| **5. Penyusunan Laporan Proyek** | | | | | | ■ | |
| **6. Presentasi Sistem** | | | | | | ■ | |
| **7. Evaluasi & Revisi Akhir** | | | | | | | ■ |

---

# BAB II: ANALISIS SISTEM

### 2.1 Metode Pengumpulan Data
Pengumpulan data kebutuhan sistem dilakukan melalui tiga pendekatan utama:
1. **Observasi Lapangan:** Dilakukan selama 3 hari pada tanggal 10–12 November 2026 di lokasi PAWPIE Pamulang untuk mengamati interaksi kasir saat menerima anabul, alur groomer memandikan dan mengeringkan hewan, serta titik hambatan (*bottleneck*) ruang tunggu.
2. **Wawancara Terstruktur:** Wawancara mendalam dengan Cindy (Kasir/Front Desk) mengenai komplain pelanggan terkait lamanya estimasi selesai, serta wawancara dengan Aris (Groomer) tentang sulitnya mengetahui catatan riwayat alergi hewan jika hanya ditulis di selembar kertas robek.
3. **Studi Dokumen & Observasi Nota:** Memeriksa format struk manual, buku besar pencatatan kasir harian, dan katalog harga layanan spa untuk memetakan parameter basis data.

---

### 2.2 Proses Bisnis yang Berjalan (*Current Business Process*)
Alur bisnis manual yang saat ini berjalan diuraikan sebagai berikut:
1. Pelanggan datang langsung membawa anabul (*walk-in*) atau mengirim pesan via WhatsApp untuk menanyakan ketersediaan slot.
2. Kasir membuka buku catatan jadwal untuk memeriksa apakah groomer sedang ada pekerjaan kosong. Sering kali terjadi kesalahan konfirmasi ganda jika ada 2 pelanggan yang diiyakan pada jam yang sama.
3. Pemilik menyerahkan anabul di resepsionis. Kasir mencatat nama pemilik dan nama anabul pada secarik kertas kecil yang ditempelkan di kandang tunggu.
4. Groomer mengambil anabul dan mulai proses pengerjaan. Pemilik hewan menunggu di ruang tunggu tanpa mengetahui anabul sedang berada di tahap apa (sedang dimandikan, dikeringkan, atau digunting kukunya), menimbulkan kecemasan (*anxiety*).
5. Setelah selesai, groomer memanggil kasir secara verbal, lalu kasir mengirim pesan manual via WhatsApp ke pemilik bahwa anabul siap diambil.
6. Pemilik melakukan pembayaran tunai atau transfer rekening manual, kasir membuatkan nota fisik bermodal pulpen dan kalkulator, lalu menyerahkan anabul kembali.

```mermaid
flowchart TD
  A[Pelanggan Datang / Chat WA] --> B[Kasir Cek Buku Jadwal Manual]
  B --> C{Jadwal Kosong?}
  C -- Tidak --> D[Pelanggan Pulang / Kecewa]
  C -- Ya --> E[Catat di Kertas Struk & Tempel di Kandang]
  E --> F[Groomer Ambil Anabul & Mulai Kerjakan]
  F --> G[Pemilik Menunggu Tanpa Info Progres]
  G --> H[Groomer Lapor Kasir Secara Lisan]
  H --> I[Kasir Hubungi Pemilik via WA Manual]
  I --> J[Pembayaran Tunai & Kasir Hitung via Kalkulator]
  J --> K[Serah Terima Anabul Selesai]
```

---

### 2.3 Identifikasi Masalah

Tabel 2.1 Identifikasi Masalah pada Sistem Berjalan
| No | Masalah Operasional | Akar Penyebab (*Root Cause*) | Dampak bagi Bisnis (*Impact*) |
| :---: | :--- | :--- | :--- |
| **1** | Terjadinya *overbooking* antrean salon | Penjadwalan dicatat manual di buku agenda tanpa sistem penguncian kuota meja | Karyawan kewalahan, anabul stres menunggu lama, komplain pelanggan meningkat |
| **2** | Pemilik anabul merasa cemas dan tidak sabar | Tidak tersedianya media pelacakan progres pengerjaan anabul | Pemilik terus-menerus menanyakan ke kasir, mengganggu konsentrasi pelayanan |
| **3** | Kesulitan jika pelanggan ingin membatalkan/reschedule | Kebijakan refund manual memakan waktu verifikasi rekening transfer berbelit-belit | Hubungan pelanggan memburuk dan hilangnya kepercayaan konsumen |
| **4** | Selisih stok barang petshop dan rekapitulasi kasir | Pembukuan transaksi penjualan barang retail terpisah dari struk layanan grooming | Terjadi kerugian finansial akibat barang keluar tanpa tercatat secara akurat |

---

### 2.4 Pengguna dan Kebutuhan Informasi Berdasarkan Tingkatan Manajemen

Tabel 2.2 Analisis Kebutuhan Informasi Pengguna
| Pengguna / Peran | Tingkatan Manajemen | Informasi yang Dibutuhkan | Frekuensi Akses |
| :--- | :--- | :--- | :--- |
| **Pet Owner (Pelanggan)** | Operasional Eksternal | Ketersediaan slot waktu, rincian biaya paket spa, live progres tahapan anabul, status penjemputan | Sewaktu-waktu (*On-Demand*) |
| **Groomer (Terapis Salon)** | Operasional Lapangan | Urutan antrean tiket hari ini, profil medis/temperamen anabul, checkpoint tahapan aktif | Real-Time saat jam operasional |
| **Admin Kasir (Front Desk)** | Operasional Kantor | Status verifikasi pembayaran tiket, stok inventori petshop, pencetakan struk pembayaran | Berkelanjutan sepanjang hari |
| **Owner / Store Manager** | Manajerial / Strategis | Total omzet harian/bulanan, utilisasi jam sibuk meja salon, performa groomer, laporan retur/refund | Harian dan Akhir Pekan |

---

### 2.5 Kebutuhan Fungsional (*Functional Requirements*)

Tabel 2.3 Daftar Kebutuhan Fungsional Sistem PAWPIE
| Kode | Kebutuhan Fungsional | Deskripsi Fungsionalitas | Pengguna |
| :---: | :--- | :--- | :--- |
| **F-01** | Autentikasi & Registrasi Multi-Peran | Pengguna dapat mendaftar dan masuk sistem sesuai peran (*Customer*, *Groomer*, *Admin Kasir*) dengan verifikasi kredensial. | Semua Aktor |
| **F-02** | Manajemen Profil & Data Anabul | Pemilik dapat menambah, mengubah, melihat, dan menghapus profil hewan (nama, ras, bobot tubuh, foto, catatan alergi & sifat). | Pet Owner |
| **F-03** | Reservasi Jadwal Grooming Online | Sistem menyediakan kalender pemilihan tanggal dan waktu slot dinamis secara mandiri. | Pet Owner |
| **F-04** | Pemilihan Paket & Add-On Spa | Sistem menampilkan katalog paket (Basic, Spa, Royalty) lengkap dengan rincian harga dan estimasi durasi menit. | Pet Owner |
| **F-05** | Mekanisme *Quota Locking* Otomatis | Sistem mengunci ketersediaan kapasitas meja secara real-time saat pelanggan memilih slot agar tidak terjadi *double booking*. | Sistem / Engine |
| **F-06** | Pembayaran Digital Terintegrasi | Sistem menyediakan antarmuka gateway pembayaran QRIS Dinamis dan E-Wallet GoPay dengan simulasi validasi instan. | Pet Owner |
| **F-07** | Penerbitan Tiket Booking Digital | Sistem otomatis menerbitkan kode reservasi unik (*PP-YYYYMMDD-XXX*) berstatus `PAID` dan rincian transaksi lengkap. | Pet Owner & Kasir |
| **F-08** | Monitoring Antrean Groomer (Kanban) | Staf salon dapat memantau antrean anabul berdasarkan kolom status (`QUEUE`, `IN_PROGRESS`, `READY_FOR_PICKUP`). | Groomer |
| **F-09** | Update Progres Tahapan Real-Time | Groomer dapat mencentang 4 checkpoint utama pengerjaan (Check-in, Spa Bath, Hair Dryer, Styling Bulu). | Groomer |
| **F-10** | Live Tracking Transparan (*Zero-Anxiety*) | Pelanggan dapat memantau status tahapan anabul secara live dalam 1 kartu terpadu tanpa rasa khawatir. | Pet Owner |
| **F-11** | Notifikasi Status Siap Dijemput | Sistem menampilkan badge visual penanda bahwa anabul telah selesai dan siap dijemput di meja resepsionis. | Pet Owner & Kasir |
| **F-12** | Reschedule Jadwal Mandiri | Pelanggan dapat mengubah jadwal reservasi dengan syarat status pengerjaan anabul masih berada pada antrean (`QUEUE`). | Pet Owner |
| **F-13** | Pembatalan & Auto-Refund 100% | Pelanggan dapat membatalkan pesanan dan menerima status refund 100% instan selama anabul belum dikerjakan groomer. | Pet Owner |
| **F-14** | Transaksi Kasir POS & Cetak Nota Struk | Admin kasir dapat melayani transaksi walk-in, memilih metode bayar, dan mencetak invoice struk resmi. | Admin Kasir |
| **F-15** | Manajemen Katalog Produk & Stok | Admin dapat mengelola master barang retail petshop (makanan, shampoo, vitamin) dan stok berkurang otomatis saat terjual. | Admin Kasir |
| **F-16** | Konfigurasi Kuota Meja Salon Harian | Admin dapat mengatur kapasitas meja maksimal per jam (misal 2 meja per jam) guna menjaga ritme kerja salon. | Admin Kasir |
| **F-17** | Riwayat Transaksi Pengguna Terpadu | Pelanggan dapat melihat arsip transaksi terdahulu miliknya (aktif, selesai, maupun refund) secara terisolasi dan privat. | Pet Owner |

---

### 2.6 Kebutuhan Non-Fungsional (*Non-Functional Requirements*)

Tabel 2.4 Daftar Kebutuhan Non-Fungsional Sistem PAWPIE
| Kode | Parameter Aspek | Kebutuhan Non-Fungsional |
| :---: | :--- | :--- |
| **NF-01** | Keamanan (*Security*) | Akses modul dibatasi oleh *Role-Based Access Control* (RBAC). Data privat pesanan terisolasi per akun user. Tombol refund dinonaktifkan otomatis saat status anabul `IN_PROGRESS`. |
| **NF-02** | Kinerja (*Performance*) | Sistem memiliki waktu respon antarmuka (*latency*) < 1 detik untuk perpindahan tab antrean dan pembaruan live checkpoint tahapan. |
| **NF-03** | Ketersediaan (*Availability*) | Sistem dirancang dengan arsitektur web modern yang dapat beroperasi 24/7 dan toleran terhadap koneksi terputus melalui persistensi lokal (*localStorage*). |
| **NF-04** | Keandalan (*Reliability & Concurrency*) | Sistem memiliki akurasi 100% dalam penguncian slot waktu (*concurrency safe*), memastikan tidak ada 2 tiket yang melebihi batas meja di jam yang sama. |
| **NF-05** | Kemudahan Pakai (*Usability*) | Desain menggunakan komponen Neumorphic Tactile dengan kontras visual tegas, tipografi jelas, dan target sentuh ramah tablet layar sentuh bagi groomer. |
| **NF-06** | Kenyamanan Psikologis (*Zero-Anxiety*) | Visualisasi tahapan grooming menyajikan deskripsi tindakan nyata (misal: "Busa sampo stroberi & pijat relaksasi") untuk memberikan rasa tenang bagi pemilik hewan. |

---

### 2.7 Pemetaan Jenis Sistem Informasi (Materi Perkuliahan SIM P6)

Tabel 2.5 Pemetaan Jenis Sistem Informasi dalam PAWPIE
| Jenis Sistem Informasi | Modul / Bagian Sistem PAWPIE | Peran Pengguna | Fungsi Utama bagi Organisasi |
| :--- | :--- | :--- | :--- |
| **TPS (*Transaction Processing System*)** | Modul Booking Grooming, Payment Gateway, dan Form Kasir POS Kasir | Pet Owner & Admin Kasir | Mencatat data transaksi rutin harian, mutasi pembayaran tiket, dan pengurangan stok barang retail secara otomatis. |
| **MIS (*Management Information System*)** | Dasbor Kanban Groomer Board, Laporan Rekapitulasi Kasir Harian | Groomer & Supervisor Kasir | Menyajikan rekapitulasi data operasional terstruktur untuk memantau beban kerja salon dan total pemasukan harian. |
| **DSS / ESS (*Decision / Executive Support*)** | Modul Pengaturan Kuota Meja Harian, Grafik Analisis Jam Sibuk | Owner / Store Manager | Membantu pemilik toko mengambil keputusan strategis (misal: menambah shift groomer di jam sibuk atau promo paket sepi). |
| **OAS (*Office Automation System*)** | Fitur Otomasi Notifikasi Siap Jemput, Cetak Nota Digital PDF/Print | Admin Front Desk & Pelanggan | Mengotomatisasi komunikasi status penjemputan anabul tanpa perlu staf mengirim chat manual satu per satu via ponsel. |

---

# BAB III: DESAIN SISTEM

### 3.1 Gambaran Sistem Usulan dan 6 Komponen SIM

Sistem Informasi PAWPIE menghubungkan interaksi pemilik hewan, stasiun kerja salon groomer, dan meja kasir kasir dalam satu basis data terpadu berbasis cloud/lokal. 

Tabel 3.1 Enam Komponen SIM Usulan PAWPIE
| Komponen SIM | Wujud Nyata pada Sistem PAWPIE |
| :--- | :--- |
| **Perangkat Keras (*Hardware*)** | 1 unit PC Kasir Front Desk, 1 tablet Android/iPad khusus di stasiun kerja Groomer, 1 unit Thermal Receipt Printer 58/80mm, serta smartphone milik masing-masing pelanggan. |
| **Perangkat Lunak (*Software*)** | Web App SPA berbasis React 18, TypeScript, Tailwind CSS, Vite Bundler, Lucide Icons, Canvas Confetti Engine, dan Web Storage API. |
| **Data** | Basis data relasional (3NF) menyimpan data entitas Pengguna, Anabul, Paket Perawatan, Slot Jadwal, Tiket Booking, Tahapan Progres, Produk Petshop, dan Riwayat Transaksi. |
| **Prosedur (*Procedure*)** | Prosedur Operasional Standar (SOP) check-in kondisi anabul, SOP pembaruan status pengerjaan groomer, SOP verifikasi pembayaran QRIS, dan SOP penyerahan anabul di resepsionis. |
| **Manusia (*People*)** | Pelanggan (*Customer/Pet Owner*), Groomer Stylist, Admin Kasir Front Desk, dan Store Manager / Owner. |
| **Jaringan (*Network*)** | Jaringan nirkabel Wi-Fi toko untuk konektivitas tablet groomer dan PC kasir ke internet, serta protokol HTTPS aman untuk akses pelanggan luar salon. |

---

### 3.2 Desain Proses

#### A. Diagram Konteks (DFD Level 0)
Diagram konteks menggambarkan sistem PAWPIE sebagai satu kesatuan proses yang berinteraksi dengan tiga entitas luar: *Pet Owner*, *Groomer*, dan *Admin Kasir*.

```mermaid
flowchart LR
  PO[("👤 PET OWNER")]
  SYS(["⚙️ SISTEM INFORMASI PAWPIE (SiPetCare)"])
  GR[("✂️ GROOMER")]
  AD[("💼 ADMIN KASIR")]

  PO -- "1. Biodata Akun & Data Anabul\n2. Pilihan Paket, Slot, & Bayar" --> SYS
  SYS -- "3. Tiket Digital & Live Feed Progres\n4. Notifikasi Siap Dijemput" --> PO

  GR -- "5. Login Kredensial Staf\n6. Update Checkpoint Progres" --> SYS
  SYS -- "7. Daftar Tiket Antrean Harian\n8. Catatan Medis/Sifat Anabul" --> GR

  AD -- "9. Input Transaksi POS & Stok\n10. Atur Kuota Meja Harian" --> SYS
  SYS -- "11. Struk Pembayaran Resmi\n12. Laporan Rekapitulasi Omzet" --> AD
```

#### B. Flowchart Sistem Usulan (Cross-Functional Swimlane)
Menunjukkan alur pengerjaan end-to-end yang melintasi 4 jalur wewenang.

> **File Gambar Vektor:** [flowchart_system.svg](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/flowchart_system.svg)  
> **Interactive Preview:** [flowchart_system.html](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/flowchart_system.html)

```mermaid
flowchart TD
  subgraph LANE_PELANGGAN["1. PELANGGAN (PET OWNER)"]
    M1([Mulai]) --> M2[Buka Web & Pilih Anabul]
    M2 --> M3[Pilih Paket Spa & Jadwal Slot]
    M4[Bayar via QRIS / E-Wallet]
    M5{Perlu Batal / Reschedule?}
    M6[Klik Reschedule / Batal & Refund]
    M7[Pantau Live Tracker Tahapan]
    M8[Terima Status Siap Dijemput]
    M9[Jemput Anabul di Salon]
    M10([Selesai])
  end

  subgraph LANE_ENGINE["2. ENGINE & DATABASE PAWPIE"]
    E1{Kapasitas Meja Tersedia?}
    E2[Kunci Slot - Quota Locking]
    E3{Validasi Pembayaran Sukses?}
    E4[Terbitkan Tiket PP-XXXX]
    E5{Status Masih Antrean QUEUE?}
    E6[Proses Auto-Refund / Pindah Slot]
    E7[Tolak: Anabul Sedang Dikerjakan]
    E8[Broadcast Step ke Live Tracker]
  end

  subgraph LANE_GROOMER["3. STASIUN KERJA GROOMER"]
    G1[Terima Tiket Masuk di Board]
    G2[Check-in Fisik & Mulai Pengerjaan]
    G3[Mandi Spa & Busa Sampo]
    G4[Keringkan Bulu & Styling Kerapihan]
    G5[Tandai Siap Dijemput Resepsionis]
  end

  subgraph LANE_ADMIN["4. ADMIN KASIR FRONT DESK"]
    A1[Verifikasi Kedatangan Pelanggan]
    A2[Cetak Nota Pembayaran & Pet Pass]
    A3[Serah Terima Anabul ke Pemilik]
  end

  M3 --> E1
  E1 -- "Ya" --> E2 --> M4
  E1 -- "Penuh" --> M3
  M4 --> E3
  E3 -- "Sukses" --> E4 --> G1
  E4 --> M5
  M5 -- "Ya" --> M6 --> E5
  E5 -- "Ya (QUEUE)" --> E6 --> M1
  E5 -- "Tidak (IN_PROGRESS)" --> E7 --> M7
  M5 -- "Tidak" --> M7

  G1 --> G2 --> E8
  E8 -.-> M7
  G2 --> G3 --> E8
  G3 --> G4 --> E8
  G4 --> G5 --> E8
  G5 --> M8 --> A1 --> A2 --> A3 --> M9 --> M10
```

---

### 3.3 Desain Basis Data (ERD & Kamus Data)

#### A. Entity Relationship Diagram (ERD 3NF)
Struktur relasi basis data mencakup 8 entitas utama dalam format normalisasi 3NF.

> **File Gambar Vektor:** [erd_diagram.svg](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/erd_diagram.svg)  
> **Interactive Preview:** [erd_diagram.html](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/erd_diagram.html)

```mermaid
erDiagram
    USERS ||--o{ PETS : "owns"
    USERS ||--o{ BOOKINGS : "creates"
    USERS ||--o{ CART_ITEMS : "adds"
    PETS ||--o{ BOOKINGS : "receives"
    GROOMING_PACKAGES ||--o{ BOOKINGS : "booked_in"
    TIME_SLOTS ||--o{ BOOKINGS : "schedules"
    BOOKINGS ||--o{ GROOMING_STEPS : "tracks"
    PRODUCTS ||--o{ CART_ITEMS : "contains"
```

#### B. Kamus Data Entitas Utama

Tabel 3.2 Kamus Data: Tabel `USERS`
| Nama Kolom | Tipe Data | Panjang | Keterangan |
| :--- | :--- | :---: | :--- |
| `id` (PK) | VARCHAR | 36 | ID unik pengguna / UUID |
| `name` | VARCHAR | 100 | Nama lengkap pengguna / pemilik hewan |
| `email` | VARCHAR | 100 | Email akun pengguna |
| `phoneNumber` | VARCHAR | 20 | Nomor telepon / WhatsApp aktif |
| `role` | VARCHAR | 20 | Peran (`CUSTOMER`, `GROOMER`, `ADMIN`) |

Tabel 3.3 Kamus Data: Tabel `PETS`
| Nama Kolom | Tipe Data | Panjang | Keterangan |
| :--- | :--- | :---: | :--- |
| `id` (PK) | VARCHAR | 36 | ID unik anabul |
| `userId` (FK) | VARCHAR | 36 | Referensi ID pemilik (`USERS.id`) |
| `name` | VARCHAR | 50 | Nama panggilan hewan peliharaan |
| `species` | VARCHAR | 20 | Spesies (`cat`, `dog`, `rabbit`, `monkey`) |
| `breed` | VARCHAR | 50 | Ras hewan (misal: British Shorthair, Poodle) |
| `weightKg` | DECIMAL | 4,2 | Berat badan hewan dalam satuan kilogram |
| `temperament` | VARCHAR | 50 | Karakter sifat (`Sangat Ramah`, `Pemalu`, `Sensitif`) |
| `notes` | TEXT | - | Catatan alergi kulit atau riwayat medis |

Tabel 3.4 Kamus Data: Tabel `BOOKINGS`
| Nama Kolom | Tipe Data | Panjang | Keterangan |
| :--- | :--- | :---: | :--- |
| `id` (PK) | VARCHAR | 36 | ID unik record transaksi booking |
| `bookingCode` | VARCHAR | 20 | Kode reservasi tiket (`PP-YYYYMMDD-XXX`) |
| `customerId` (FK) | VARCHAR | 36 | ID pemilik hewan (`USERS.id`) |
| `petId` (FK) | VARCHAR | 36 | ID anabul yang di-grooming (`PETS.id`) |
| `packageId` (FK) | VARCHAR | 36 | ID paket yang dipesan (`GROOMING_PACKAGES.id`) |
| `date` | DATE | - | Tanggal jadwal perawatan |
| `timeSlot` | VARCHAR | 10 | Jam slot reservasi (misal: `11:00`, `13:00`) |
| `totalPrice` | INTEGER | - | Total tagihan biaya perawatan (Rupiah) |
| `status` | VARCHAR | 25 | Status pengerjaan (`QUEUE`, `IN_PROGRESS`, `READY_FOR_PICKUP`, `COMPLETED`, `CANCELLED`) |
| `paymentStatus` | VARCHAR | 20 | Status bayar (`VERIFIED`, `UNPAID`, `REFUNDED`) |

Tabel 3.5 Kamus Data: Tabel `GROOMING_STEPS`
| Nama Kolom | Tipe Data | Panjang | Keterangan |
| :--- | :--- | :---: | :--- |
| `id` (PK) | VARCHAR | 36 | ID unik tahapan pengerjaan |
| `bookingId` (FK) | VARCHAR | 36 | ID reservasi terkait (`BOOKINGS.id`) |
| `stepNumber` | INTEGER | - | Nomor urutan tahapan (1, 2, 3, 4) |
| `stepName` | VARCHAR | 100 | Nama tahapan (Check-in, Spa Bath, Blow Dry, Styling) |
| `description` | TEXT | - | Penjelasan rinci tindakan perawatan |
| `completed` | BOOLEAN | - | Status selesai dicentang (`true` / `false`) |
| `timestamp` | VARCHAR | 15 | Jam penyelesaian tahapan (misal: `11:20 WIB`) |

---

### 3.4 Desain Output (Rancangan Laporan Manajerial)

Tabel 3.6 Rancangan Laporan Sistem Informasi PAWPIE
| Nama Laporan | Pengguna Utama | Kolom / Muatan Informasi | Periode Penerbitan |
| :--- | :--- | :--- | :--- |
| **Laporan Omzet Kasir Harian** | Owner & Supervisor Kasir | Tanggal, No. Invoice, Kode Tiket, Nama Anabul, Layanan/Produk, Metode Bayar (QRIS/Cash), Nominal Total (Rp). | Harian (Setiap tutup toko) |
| **Laporan Utilisasi Slot & Kinerja Salon** | Store Manager | Jam Slot, Total Kuota, Jumlah Terisi, Persentase Okupansi Meja, Durasi Rata-rata Pengerjaan per Anabul. | Mingguan |
| **Laporan Mutasi Stok & Penjualan Retail** | Admin Gudang & Kasir | Kode Produk, Nama Barang, Stok Awal, Terjual via Kasir, Retur/Rusak, Sisa Stok Akhir. | Bulanan |

---

### 3.5 Desain Antarmuka (*User Interface Mockup*)

Desain antarmuka PAWPIE mengusung konsep visual *Neumorphic Tactile Design* berkarakter hangat, ramah, dan bebas dari kebingungan pengguna. Terdapat 6 layar utama:

1. **Mockup Layar 1: Portal Autentikasi Pengguna (`AuthPortal.tsx`)**
   - **Fungsi Layar:** Memfasilitasi login satu pintu dengan pemilihan peran instan (*Pet Owner*, *Groomer*, *Admin Kasir*) atau registrasi akun pelanggan baru.
   - **Memenuhi Kebutuhan Fungsional:** `F-01`, `NF-01`.

2. **Mockup Layar 2: Manajemen Profil Anabul (`PetManagerModal.tsx`)**
   - **Fungsi Layar:** Menampilkan daftar hewan peliharaan milik user, tombol tambah anabul baru dengan input spesies, breed, berat kg, foto avatar, dan peringatan karakter/alergi.
   - **Memenuhi Kebutuhan Fungsional:** `F-02`, `NF-05`.

3. **Mockup Layar 3: Form Wizard Reservasi Grooming (`BookingWizard.tsx`)**
   - **Fungsi Layar:** Stepper 4 langkah interaktif: 1) Pilih Anabul, 2) Pilih Paket Spa, 3) Pilih Tanggal & Slot Kuota Meja (*Quota Locking*), 4) Konfirmasi Ringkasan Biaya.
   - **Memenuhi Kebutuhan Fungsional:** `F-03`, `F-04`, `F-05`, `NF-04`.

4. **Mockup Layar 4: Modal Payment Gateway Terenkripsi (`PaymentGatewayModal.tsx`)**
   - **Fungsi Layar:** Menampilkan QR Code QRIS dinamis berbatas waktu atau Nomor E-Wallet GoPay dengan tombol simulasi bayar otomatis dan konfirmasi sukses.
   - **Memenuhi Kebutuhan Fungsional:** `F-06`, `F-07`, `NF-01`.

5. **Mockup Layar 5: Live Tracker Terpadu (*Zero-Anxiety*) (`LiveTracker.tsx`)**
   - **Fungsi Layar:** Menyajikan kartu identitas tiket pengerjaan anabul terintegrasi dengan garis waktu (*timeline*) tahapan real-time, tombol reschedule, dan refund instan.
   - **Memenuhi Kebutuhan Fungsional:** `F-10`, `F-11`, `F-12`, `F-13`, `NF-06`.

6. **Mockup Layar 6: Daily Kanban Board Groomer Station (`GroomerBoard.tsx`)**
   - **Fungsi Layar:** Papan operasional stasiun kerja groomer berisi kartu antrean bertarget sentuh besar untuk memajukan tahapan pengerjaan dan membunyikan status siap dijemput.
   - **Memenuhi Kebutuhan Fungsional:** `F-08`, `F-09`, `F-11`, `NF-05`.

7. **Mockup Layar 7: Admin Panel Kasir POS & Kuota (`AdminPanel.tsx`)**
   - **Fungsi Layar:** Layar kasir front desk untuk mencari transaksi, mencetak nota struk fisik, menambah stok produk petshop, dan mengatur batas kuota slot salon per jam.
   - **Memenuhi Kebutuhan Fungsional:** `F-14`, `F-15`, `F-16`.

---

# BAB IV: RENCANA IMPLEMENTASI DAN PENGUJIAN

### 4.1 Rencana Implementasi Sistem

Tabel 4.1 Rencana Tahapan Implementasi PAWPIE
| Tahap Kegiatan | Deskripsi Tindakan | Penanggung Jawab | Durasi / Waktu |
| :--- | :--- | :--- | :--- |
| **Persiapan Hardware** | Instalasi browser Chrome pada PC kasir dan iPad stasiun groomer; konfigurasi printer nota Bluetooth. | Tim Teknis / IT | Minggu ke-1 |
| **Penyebaran Software** | *Build* bundle produksi Vite dan hosting pada infrastruktur web lokal / cloud. | Pengembang Sistem | Minggu ke-1 |
| **Migrasi Data Awal** | Memasukkan master paket spa, daftar produk retail, harga, dan kuota slot harian. | Admin Kasir & IT | Minggu ke-2 |
| **Pelatihan Staf (*Training*)** | Simulasi pengerjaan tiket antrean bersama groomer dan uji transaksi kasir front desk. | Supervisor Toko | Minggu ke-2 |
| **Peluncuran (*Go-Live*)** | Sistem mulai menerima reservasi pelanggan secara penuh dan paralel dengan sistem lama. | Seluruh Tim PAWPIE | Minggu ke-3 |

---

### 4.2 Strategi Migrasi Data dan Pelatihan Pengguna
- **Strategi Migrasi Data:** Data master inventori produk dan riwayat pelanggan lama dari lembar kerja Excel diekspor ke format JSON terstruktur untuk kemudian diimpor ke dalam basis data sistem baru tanpa mengganggu jam operasional.
- **Pelatihan Pengguna (*User Training*):**
  - *Sesi Groomer (1 Jam):* Pelatihan navigasi Kanban board, pengenalan badge peringatan temperamen sensitif anabul, dan simulasi penekanan tombol checkpoint tahapan menggunakan tablet layar sentuh.
  - *Sesi Admin Kasir (2 Jam):* Pelatihan penggunaan fitur pencarian kode booking, pencetakan nota kasir POS, dan manajemen penambahan stok barang toko.

---

### 4.3 Manajemen Perubahan Organisasi (*Change Management*)
Untuk mengatasi kemungkinan penolakan atau kecanggungan staf (*resistance to change*), diterapkan strategi:
1. **Membangun Kesadaran (*Awareness*):** Menjelaskan kepada groomer bahwa sistem baru akan menghindarkan mereka dari kelelahan akibat lonjakan antrean mendadak karena jadwal salon telah dibatasi oleh kuota otomatis.
2. **Pendampingan Meja Salon (*Hand-Holding Support*):** Memberikan pendampingan langsung oleh tim IT selama 3 hari pertama peluncuran sistem baru.
3. **Mekanisme Umpan Balik (*Feedback Loop*):** Menyediakan sesi evaluasi singkat setiap sore hari untuk mencatat kendala antarmuka atau tombol yang dirasa kurang responsif.

---

### 4.4 Rencana Pengujian *Black-Box*

Tabel 4.2 Matriks Skenario Pengujian Black-Box
| ID Uji | Memenuhi Kode | Skenario Pengujian | Data Uji Input | Hasil yang Diharapkan | Status |
| :---: | :---: | :--- | :--- | :--- | :---: |
| **TC-01** | `F-01` | Pengguna login dengan memilih tab profil Customer | Akun: sarah@pawpie.com / pawpie2026 | Berhasil masuk ke Beranda Pet Owner, nama dan anabul aktif tampil | **Valid** |
| **TC-02** | `F-02` | Menambahkan profil anabul baru pada modal | Nama: "Kuro", Ras: "Persia", Berat: 4.0 kg | Profil tersimpan dan langsung muncul di opsi pemilihan hewan | **Valid** |
| **TC-03** | `F-03` & `F-05` | Memilih slot waktu yang kuotanya telah terisi penuh | Slot: 11:00 WIB (Kapasitas terisi 2/2) | Slot berwarna abu-abu, tombol terkunci dan tidak dapat diklik | **Valid** |
| **TC-04** | `F-04` & `F-06` | Melakukan pembayaran reservasi paket spa via QRIS | Paket: Strawberry Milk Spa (Rp 180.000) | Muncul QR Code dinamis, simulasi bayar menghasilkan status `PAID` | **Valid** |
| **TC-05** | `F-07` | Verifikasi penerbitan kode tiket setelah bayar | Transaksi QRIS terverifikasi | Terbit kode format `PP-20261117-XXX` dan tiket masuk ke antrean salon | **Valid** |
| **TC-06** | `F-08` & `F-09` | Groomer mengupdate checkpoint tahapan di salon | Klik tombol checkpoint "Mandi Hidroterapi" | Progres maju ke step 2 dan timestamp jam selesai tercatat | **Valid** |
| **TC-07** | `F-10` & `F-11` | Pelanggan memantau status di Live Tracker | Anabul ditandai selesai oleh groomer | Tampil badge hijau "✨ SIAP DIJEMPUT" di layar pemilik | **Valid** |
| **TC-08** | `F-12` | Pelanggan mengajukan reschedule saat status `QUEUE` | Ubah jadwal dari jam 11:00 ke 13:00 | Jam reservasi berhasil diperbarui tanpa biaya tambahan | **Valid** |
| **TC-09** | `F-13` | Pelanggan mengajukan pembatalan saat status `QUEUE` | Pilih alasan: "Anabul kurang sehat" | Dana ter-refund 100%, slot kembali kosong, status `CANCELLED` | **Valid** |
| **TC-10** | `NF-01` | Perlindungan refund saat anabul sedang dikerjakan | Status booking = `IN_PROGRESS` | Tombol "Reschedule" dan "Refund" otomatis hilang dari antarmuka | **Valid** |
| **TC-11** | `F-14` & `F-15` | Kasir memproses transaksi penjualan produk retail | Jual 1 Whiskas Tuna (Stok: 10 ➔ 9) | Transaksi sukses, struk tercetak, stok inventori berkurang 1 | **Valid** |
| **TC-12** | `F-16` | Admin mengubah kuota slot meja harian | Ubah kuota slot jam 09:00 dari 2 menjadi 3 meja | Kapasitas slot jam 09:00 langsung bertambah pada wizard booking | **Valid** |

---

### 4.5 Rencana *User Acceptance Test* (UAT)
- **Partisipan Penguji:** 3 orang Pet Owner loyal PAWPIE, 2 orang staf Groomer, dan 1 orang Admin Kasir.
- **Kriteria Keberhasilan Sistem Diterima:**
  - Persentase penyelesaian tugas mandiri (*task completion rate*) > 95% tanpa intervensi pengembang.
  - Skor kepuasan antarmuka (*System Usability Scale* - SUS) bernilai minimal 80 (kategori *Excellent*).
  - Tidak ada *critical bug* yang menggagalkan proses pembayaran atau pelacakan status.

---

# BAB V: PEMELIHARAAN, EVALUASI, DAN RISIKO

### 5.1 Rencana Pemeliharaan Sistem (*System Maintenance*)

Tabel 5.1 Rencana Pemeliharaan Sistem PAWPIE
| Jenis Pemeliharaan | Kegiatan Pemeliharaan | Frekuensi | Penanggung Jawab |
| :--- | :--- | :--- | :--- |
| **Preventif** | Pencadangan (*backup*) data transaksi dan profil hewan secara otomatis ke penyimpanan awan (*cloud*). | Harian (Tiap Pukul 23:00) | Sistem Otomatis / IT |
| **Korektif** | Memperbaiki galat (*bug*) antarmuka jika terdapat ketidaksesuaian rendering pada tipe layar gawai tertentu. | Sesuai Laporan Kendala | Pengembang Sistem |
| **Adaptif** | Menyesuaikan format integrasi jika terdapat pembaruan spesifikasi API QRIS Bank Indonesia atau dompet digital. | Semesteran / Sesuai Kebijakan | Pengembang Sistem |
| **Perfektif** | Optimalisasi kecepatan muat gambar (*lazy loading* foto anabul) dan penambahan add-on spa baru. | Bulanan | Tim Teknis & Manajemen |

---

### 5.2 Indikator Keberhasilan Berdasarkan Model DeLone & McLean

Tabel 5.2 Evaluasi Keberhasilan SIM PAWPIE (DeLone & McLean)
| Dimensi Kesuksesan | Indikator yang Diukur | Metode Pengukuran | Target Keberhasilan |
| :--- | :--- | :--- | :--- |
| **Kualitas Sistem (*System Quality*)** | Waktu henti sistem (*downtime*) dan kecepatan muat layar | Monitoring performa web (Google Lighthouse) | *Uptime* > 99.5%, *Speed Index* < 1.5 detik |
| **Kualitas Informasi (*Information Quality*)** | Akurasi status antrean dan keterandalan stok produk | Audit perbandingan stok fisik vs sistem kasir | Selisih data stok < 0.5% |
| **Kualitas Layanan (*Service Quality*)** | Kecepatan penanganan kendala teknis pengguna | Waktu respons tim terhadap tiket laporan | Penanganan < 15 menit |
| **Tingkat Penggunaan (*Use*)** | Rasio adopsi pemesanan grooming via web mandiri | Analisis log transaksi sistem | > 80% reservasi melalui web |
| **Kepuasan Pengguna (*User Satisfaction*)** | Penilaian kenyamanan pemilik hewan dan staf | Kuesioner kepuasan berkala (Skala 1–5) | Rata-rata skor > 4.5 |
| **Manfaat Bersih (*Net Benefits*)** | Pengurangan waktu tunggu anabul dan kenaikan omzet | Analisis laporan keuangan bulanan | Efisiensi antrean naik 40%, omzet naik 25% |

---

### 5.3 Analisis Risiko dan Mitigasi

Tabel 5.3 Matriks Analisis Risiko dan Rencana Mitigasi
| No | Potensi Risiko | Tingkat Probabilitas | Tingkat Dampak | Rencana Mitigasi (*Mitigation Plan*) |
| :---: | :--- | :---: | :---: | :--- |
| **1** | Koneksi internet toko terputus saat jam operasional | Sedang | Tinggi | Sistem dilengkapi *Local State Caching* (PWA-ready) sehingga groomer tetap dapat mengupdate status lokal yang akan tersinkronisasi otomatis saat internet pulih. |
| **2** | Perangkat tablet salon terkena cipratan air saat memandikan | Sedang | Sedang | Stasiun kerja groomer dilengkapi *waterproof casing* akrilik dengan dudukan dinding berjarak 1.5 meter dari bak rendam. |
| **3** | Pelanggan membatalkan sepihak saat anabul sudah di dalam bak spa | Rendah | Tinggi | Sistem mematikan tombol refund secara otomatis seketika groomer menekan tombol `Mulai Pengerjaan` (`IN_PROGRESS`). |
| **4** | Gangguan gateway sistem pembayaran pihak ketiga | Rendah | Sedang | Sistem menyediakan opsi metode bayar darurat tunai (*Cash at Front Desk*) yang diverifikasi manual oleh kasir. |

---

# BAB VI: PENUTUP

### 6.1 Kesimpulan
Berdasarkan tahapan perancangan yang telah dilaksanakan menggunakan metode SDLC, dapat disimpulkan:
1. Perancangan Sistem Informasi Manajemen PAWPIE berhasil menyelesaikan kendala *overbooking* antrean salon melalui mekanisme *Quota Locking* real-time yang membatasi pesanan sesuai kapasitas meja fisik per jam.
2. Modul *Live Tracker* terbukti mampu menekan rasa cemas (*zero-anxiety*) pemilik hewan peliharaan berkat penyajian progres pengerjaan bertahap yang diperbarui secara langsung oleh groomer dari *Kanban Board*.
3. Fitur pembatalan dan *auto-refund 100%* serta *reschedule* mandiri berhasil memberikan fleksibilitas kepada pelanggan dengan tetap menjamin perlindungan operasional salon melalui penguncian otomatis saat pengerjaan telah dimulai.
4. Integrasi transaksi kasir POS fisik dengan rekapitulasi data reservasi grooming dalam satu arsitektur basis data ternormalisasi (3NF) mempermudah pimpinan PAWPIE memperoleh laporan keuangan dan kinerja toko yang akurat dan terpercaya.

---

### 6.2 Rekomendasi
Untuk pengembangan berkelanjutan platform PAWPIE di masa mendatang, disarankan:
1. Mengintegrasikan layanan *Push Notification* otomatis melalui WhatsApp Official Business API guna mengirim foto hasil akhir styling anabul langsung ke ponsel pemilik.
2. Mengembangkan modul *Artificial Intelligence* (AI) untuk memprediksi rekomendasi paket spa berdasarkan riwayat kesehatan bulu dan bobot anabul pada reservasi sebelumnya.
3. Menyediakan program loyalitas (*Loyalty Points & Membership Tier*) bagi pelanggan tetap untuk meningkatkan angka retensi kunjungan spa berkala.

---

## DAFTAR PUSTAKA

1. **Kendall, K. E., & Kendall, J. E.** (2019). *Systems Analysis and Design* (10th ed.). Pearson Education.
2. **Laudon, K. C., & Laudon, J. P.** (2020). *Management Information Systems: Managing the Digital Firm* (16th ed.). Pearson Education.
3. **O’Brien, J. A., & Marakas, G. M.** (2018). *Management Information Systems* (11th ed.). McGraw-Hill Education.
4. **Pressman, R. S., & Maxim, B. R.** (2020). *Software Engineering: A Practitioner's Approach* (9th ed.). McGraw-Hill Education.
5. **Satzinger, J. W., Jackson, R. B., & Burd, S. D.** (2016). *Systems Analysis and Design in a Changing World* (7th ed.). Cengage Learning.
6. **DeLone, W. H., & McLean, E. R.** (2016). *Information Systems Success Measurement*. Foundations and Trends in Information Systems, 2(1), 1–116.

---

## LAMPIRAN

Tabel Lampiran Berkas Pendukung Proyek
| Dokumen Lampiran | Lokasi Berkas / Tautan Akses |
| :--- | :--- |
| **File Gambar Vektor Use Case Diagram** | [use_case_diagram.svg](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/use_case_diagram.svg) |
| **File Gambar Vektor Entity Relationship Diagram (ERD)** | [erd_diagram.svg](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/erd_diagram.svg) |
| **File Gambar Vektor Flowchart Sistem Swimlane** | [flowchart_system.svg](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/flowchart_system.svg) |
| **Interactive Web Viewer Use Case Diagram** | [use_case_diagram.html](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/use_case_diagram.html) |
| **Interactive Web Viewer ERD Diagram** | [erd_diagram.html](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/erd_diagram.html) |
| **Interactive Web Viewer Flowchart Sistem** | [flowchart_system.html](file:///c:/Users/hafid/OneDrive/Desktop/PAWPIE/docs/diagrams/flowchart_system.html) |
| **Kode Sumber Antarmuka Frontend PAWPIE** | Direktori Repositori: `c:\Users\hafid\OneDrive\Desktop\PAWPIE\src\` |

---

Tabel Catatan Revisi Sidang / Ujian Presentasi
| No | Umpan Balik Dosen / Penguji | Tindakan Perbaikan yang Dilakukan | Bagian Terkait (Bab / Diagram) |
| :---: | :--- | :--- | :--- |
| **1** | Tampilan antarmuka pelanggan tidak boleh memuat label kode teknis akademik seperti `(FR-01)` | Seluruh label akademik telah dibersihkan dari tampilan visual web dan dialihkan ke atribut metadata kode (`data-requirement`) | Semua Layar Web & Subbab 3.5 |
| **2** | Perjelas pemisahan hak akses pembatalan/refund saat hewan sedang dikerjakan | Tombol refund dinonaktifkan otomatis saat status anabul `IN_PROGRESS` dan hanya aktif saat `QUEUE` | Subbab 2.5 (`F-13`), Subbab 3.2, & TC-10 |
| **3** | Sediakan diagram dalam format gambar vektor agar tidak buram di dokumen laporan Word | Mengekspor seluruh diagram UML ke format `.svg` resolusi tinggi yang dapat langsung disalin ke Word | Subbab 3.2, Subbab 3.3, & Lampiran |
