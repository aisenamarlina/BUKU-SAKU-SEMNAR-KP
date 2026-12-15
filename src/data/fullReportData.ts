import type { FullReportData } from '../types/handbook';

export const FULL_REPORT_DATA: FullReportData = {
  "title": "Rancang Bangun Sistem MEDIKARA Berbasis Web untuk Pengelolaan Administrasi dan Logistik Non-Medis di Klinik Baiturrahman Garut",
  "subtitle": "Laporan Kerja Praktik Lengkap (Bab I–V & Daftar Pustaka)",
  "authors": "Ai Sena Marlina (2307017) & Allisa Nurgandini (2307012)",
  "institution": "Program Studi Sistem Informasi · Fakultas Ilmu Komputer · Institut Teknologi Garut",
  "year": "2026",
  "abstractText": "Pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut sebelumnya masih dilakukan secara manual dan belum terintegrasi. Kondisi tersebut menimbulkan kendala dalam pencatatan, pencarian dokumen, pemantauan persediaan barang, serta pengelolaan aset dan inventaris. Berdasarkan permasalahan tersebut, kerja praktik ini bertujuan untuk merancang dan membangun Sistem Informasi MEDIKARA Baiturrahman berbasis web sebagai sarana pendukung pengelolaan administrasi dan logistik non-medis secara terpusat. Pembangunan sistem menerapkan metode Waterfall yang meliputi tahapan analisis kebutuhan, perancangan sistem, implementasi, integrasi dan pengujian, serta deployment. Sistem dibangun menggunakan ReactJS dan Vite pada bagian frontend, Backend/API sebagai penghubung pengolahan data, serta PostgreSQL sebagai basis data. Hasil pembangunan berupa aplikasi berbasis web yang menyediakan fitur pengelolaan surat masuk dan surat keluar, penomoran surat otomatis, sertifikat dan piagam, arsip digital, gudang umum, peminjaman dan pengembalian barang, aset dan inventaris, laporan, serta pengaturan sistem. Pengujian dilakukan menggunakan metode Black Box Testing terhadap 71 skenario. Pada pengujian awal, sebanyak 67 skenario memperoleh status PASS dan 4 skenario memperoleh status FAIL. Setelah dilakukan evaluasi, perbaikan, dan pengujian ulang, seluruh skenario berhasil memperoleh status PASS dengan persentase kesesuaian sebesar 100%. Sistem selanjutnya berhasil diterapkan melalui platform Vercel sehingga dapat diakses menggunakan alamat website. Dengan demikian, Sistem Informasi MEDIKARA Baiturrahman dapat digunakan sebagai sarana pendukung untuk membantu pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut secara lebih terstruktur dan terpusat.",
  "keywords": [
    "Sistem Informasi",
    "Administrasi Non-Medis",
    "Manajemen"
  ],
  "pdfUrl": "/assets/aistudio/Laporan_KP_v9_f0ec9540.pdf",
  "chapters": [
    {
      "key": "1",
      "label": "Bab 1",
      "romanLabel": "BAB I",
      "title": "Pendahuluan",
      "pageRange": "hal. 1–8",
      "summary": "Memaparkan latar belakang permasalahan pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut, tujuan pekerjaan, ruang lingkup 7 modul sistem, lokasi dan waktu pelaksanaan kerja praktik, serta sistematika penulisan laporan.",
      "subsections": [
        {
          "id": "bab1-1.1",
          "code": "1.1",
          "title": "Latar Belakang",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Klinik Baiturrahman merupakan fasilitas pelayanan kesehatan tingkat pertama yang berlokasi di Jalan Merdeka Nomor 217, Tarogong Kaler, Kabupaten Garut, Jawa Barat. Klinik ini beroperasi selama 24 jam, termasuk pada hari libur nasional dan hari raya, dengan mengusung moto “Melayani dengan Ilmu dan Hati” (Klinik Baiturrahman, 2025). Aktivitas pelayanan yang berlangsung secara terus- menerus tersebut tidak hanya membutuhkan kesiapan tenaga medis, tetapi juga didukung oleh pengelolaan administrasi dan operasional yang teratur. Dalam pelaksanaan kerja praktik, pengelolaan tersebut mencakup persuratan, penerbitan sertifikat dan piagam, pengarsipan dokumen digital, pengelolaan aset tetap atau inventaris, serta pengelolaan barang pada gudang umum. Pengelolaan administrasi dan operasional yang baik membutuhkan pencatatan data yang terstruktur dan mudah ditelusuri. Pada pengelolaan persuratan, data yang perlu dicatat meliputi nomor surat, tanggal, pengirim atau tujuan, perihal, keterangan, dokumen pendukung, dan status surat (Armaijn et al., 2024; Masruroh et al., 2024). Pengelolaan aset tetap juga membutuhkan pencatatan identitas barang, kategori, lokasi penempatan, nilai perolehan, kondisi, serta riwayat perpindahan aset antar-ruangan (Adhi & Pantjarani, AruWibowo, 2024; Ardiyanto & Prismana, 2022). Sementara itu, pengelolaan gudang umum memerlukan pencatatan data barang, ketersediaan stok, transaksi barang masuk dan keluar, serta aktivitas peminjaman dan pengembalian barang. Pengelolaan data tersebut diperlukan agar informasi dapat diperoleh secara cepat, akurat, dan terdokumentasi dengan baik. Namun, berdasarkan identifikasi kondisi di lapangan, pengelolaan pada beberapa bagian tersebut masih dilakukan secara terpisah dan sebagian menggunakan metode konvensional berupa buku pencatatan maupun berkas dokumen. Kondisi tersebut menimbulkan beberapa kendala dalam kegiatan operasional, seperti pencarian arsip surat dan dokumen yang membutuhkan waktu lebih lama, risiko terjadinya duplikasi nomor surat keluar, kesulitan dalam memantau ketersediaan barang di gudang, serta kesulitan menelusuri riwayat perpindahan dan kondisi aset antar-ruangan. Pengelolaan yang belum terintegrasi juga menyebabkan informasi dari setiap bagian belum tersimpan dalam satu sumber data yang terpusat sehingga proses pemantauan dan pengelolaan data menjadi kurang efisien."
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan kajian penelitian terdahulu, pengelolaan data yang masih dilakukan secara terpisah maupun menggunakan metode konvensional dapat memengaruhi proses pencatatan, penelusuran informasi, pengendalian persediaan, dan pengelolaan aset. (Alvianto & Situmorang, 2022) serta (Mardivta & Herdiansyah, 2022) menunjukkan bahwa pengelolaan data yang terstruktur melalui sistem informasi dapat mendukung proses pengelolaan dan pemantauan data secara lebih baik. Selain itu, (Amartya et al., 2022) serta (Hazanah et al., 2022) menunjukkan bahwa penerapan sistem informasi berbasis web dapat membantu mengintegrasikan data, memudahkan akses informasi, dan mendukung pengelolaan data secara terpusat. Hasil kajian tersebut menunjukkan bahwa sistem informasi berbasis web dapat digunakan sebagai pendekatan dalam mendukung pengelolaan administrasi dan operasional yang membutuhkan pencatatan serta pengelolaan data secara terstruktur."
            },
            {
              "type": "paragraph",
              "text": "Kajian terhadap penelitian terdahulu juga menunjukkan bahwa sistem informasi umumnya dibangun untuk memenuhi kebutuhan tertentu, seperti pengelolaan persuratan, inventaris, atau persediaan barang. Berdasarkan kondisi tersebut, kerja praktik ini berfokus pada pembangunan sistem yang mengintegrasikan beberapa kebutuhan administrasi dan operasional non-medis dalam satu platform sesuai dengan kebutuhan Klinik Baiturrahman. Integrasi tersebut mencakup pengelolaan surat masuk dan surat keluar, sertifikat dan piagam, arsip digital, aset tetap atau inventaris, serta gudang umum. Penggabungan beberapa modul dalam satu sistem diharapkan dapat mengurangi pemisahan data dan membantu petugas dalam melakukan pencatatan, pencarian, pemantauan, serta pengelolaan informasi secara terpusat."
            },
            {
              "type": "paragraph",
              "text": "Sebagai solusi atas permasalahan tersebut, dalam kerja praktik ini dibangun Sistem Informasi MEDIKARA Baiturrahman (Manajemen Elektronik Dokumen, Inventaris Aset, Klinik, dan Logistik Gudang Baiturrahman) berbasis web. Sistem ini dirancang sebagai platform terpusat untuk membantu petugas dalam mengelola persuratan, sertifikat dan piagam, arsip digital, aset tetap atau inventaris, serta gudang umum. Sistem juga menyediakan fitur penomoran surat otomatis, penyimpanan dokumen digital, pencatatan aset, pengelolaan stok barang, peminjaman dan pengembalian barang, serta penyusunan laporan. Dengan demikian, data yang sebelumnya dikelola secara terpisah dapat disimpan dan dikelola melalui satu sistem sehingga lebih terstruktur dan mudah ditelusuri. Pembangunan Sistem Informasi MEDIKARA Baiturrahman menerapkan metode Waterfall melalui tahapan analisis kebutuhan, perancangan sistem, implementasi, integrasi dan pengujian, serta deployment. Pada tahap implementasi, antarmuka sistem dibangun menggunakan ReactJS dengan Vite, sedangkan pengelolaan data menggunakan PostgreSQL melalui layanan backend/API yang menghubungkan aplikasi dengan basis data. PostgreSQL digunakan untuk mendukung penyimpanan dan pengelolaan data pada modul persuratan, sertifikat dan piagam, arsip digital, aset dan inventaris, serta gudang umum. Dengan dibangunnya Sistem Informasi MEDIKARA Baiturrahman, diharapkan pengelolaan administrasi dan operasional non-medis di Klinik Baiturrahman dapat dilakukan secara lebih terstruktur, efisien, dan mudah ditelusuri."
            }
          ]
        },
        {
          "id": "bab1-1.2",
          "code": "1.2",
          "title": "Tujuan Pekerjaan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Tujuan utama dari pekerjaan yang dilaksanakan selama Kerja Praktik di Klinik Baiturrahman adalah untuk melakukan perancangan dan pembangunan (rancang bangun) Sistem Informasi MEDIKARA Baiturrahman (Manajemen Elektronik Dokumen, Inventaris Aset, Klinik, dan Logistik Gudang Baiturrahman) berbasis web. Pekerjaan ini dilakukan untuk menjawab kebutuhan pengelolaan administrasi dan operasional non-medis yang meliputi persuratan, sertifikat dan piagam, arsip digital, aset tetap atau inventaris, serta gudang umum. Hasil akhir dari pekerjaan ini adalah sebuah aplikasi web yang dapat digunakan sebagai platform terpusat dalam mengelola data administrasi dan operasional non-medis di Klinik Baiturrahman. Sistem ini diharapkan dapat membantu petugas dalam melakukan pencatatan, penyimpanan, pencarian, dan pemantauan data secara lebih terstruktur, serta mengurangi ketergantungan pada pencatatan manual dan dokumen yang tersebar."
            }
          ]
        },
        {
          "id": "bab1-1.3",
          "code": "1.3",
          "title": "Ruang Lingkup Pekerjaan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Ruang lingkup Kerja Praktik ini difokuskan pada perancangan dan pembangunan aplikasi web Sistem Informasi MEDIKARA Baiturrahman (Manajemen Elektronik Dokumen, Inventaris Aset, Klinik, dan Logistik Gudang Baiturrahman) untuk mendukung pengelolaan administrasi dan operasional non- medis di Klinik Baiturrahman Garut. Sistem yang dibangun memiliki satu hak akses utama, yaitu Admin/Petugas, yang bertanggung jawab dalam pengelolaan data pada sistem. Cakupan fungsional sistem meliputi beberapa modul utama, yaitu:"
            },
            {
              "type": "paragraph",
              "text": "1. Dashboard, untuk menampilkan ringkasan informasi pengelolaan administrasi dan operasional."
            },
            {
              "type": "paragraph",
              "text": "2. Manajemen Persuratan, untuk mengelola surat masuk dan surat keluar serta penomoran surat secara otomatis."
            },
            {
              "type": "paragraph",
              "text": "3. Sertifikat dan Piagam, untuk mengelola data dan dokumen sertifikat serta piagam."
            },
            {
              "type": "paragraph",
              "text": "4. Arsip Digital, untuk menyimpan dan mengelola dokumen secara digital agar mudah dicari dan ditelusuri."
            },
            {
              "type": "paragraph",
              "text": "5. Gudang Umum, untuk mengelola data barang, stok, peminjaman, dan pengembalian barang."
            },
            {
              "type": "paragraph",
              "text": "6. Aset Tetap/Inventaris, untuk mencatat data aset, kondisi, lokasi penempatan, serta informasi inventaris."
            },
            {
              "type": "paragraph",
              "text": "7. Laporan, untuk menyusun dan menampilkan laporan pengelolaan surat masuk, surat keluar, sertifikat, gudang umum, serta aset dan inventaris."
            },
            {
              "type": "paragraph",
              "text": "8. Pengaturan Sistem, yang mencakup pengelolaan konfigurasi aplikasi serta pencadangan dan pemulihan data dalam format JSON. Sistem ini dibatasi pada pengelolaan administrasi dan operasional non- medis sehingga tidak mencakup pelayanan medis klinis, rekam medis elektronik (Electronic Medical Record), farmasi, antrean pasien, maupun billing. Proses pembangunan sistem meliputi analisis kebutuhan proses bisnis, pemodelan sistem menggunakan Unified Modeling Language (UML), perancangan basis data, serta perancangan antarmuka pengguna dan pengalaman pengguna (UI/UX) menggunakan Figma. Implementasi sistem menggunakan ReactJS dan Vite pada sisi frontend, sedangkan PostgreSQL digunakan sebagai sistem manajemen basis data. Komunikasi antara frontend dan basis data dilakukan melalui layanan backend atau API yang dibangun untuk mengelola proses pertukaran data secara terstruktur."
            },
            {
              "type": "paragraph",
              "text": "Pengujian sistem dilakukan menggunakan Black Box Testing pada lingkungan peramban web untuk memastikan fungsi yang dibangun dapat berjalan sesuai dengan kebutuhan. Perangkat keras yang digunakan berupa laptop, sedangkan perangkat lunak yang digunakan meliputi Visual Studio Code, Git, Figma, Draw.io, PostgreSQL, serta peramban web."
            },
            {
              "type": "table",
              "title": "Tabel 1.1 — Pembagian Kerja",
              "headers": [
                "No.",
                "Jenis Pekerjaan",
                "Personel",
                "Perangkat",
                "Hasil"
              ],
              "rows": [
                [
                  "1.",
                  "Analisis Kebutuhan dan Perancangan Pemodelan serta UI/UX Implementasi",
                  "Tim KP",
                  "Figma, Draw.io, Laptop, Browser PostgreSQL,",
                  "Dokumen analisis kebutuhan, pemodelan UML (Use Case, Activity, dan Sequence Diagram), rancangan basis data dan navigasi, serta prototipe UI/UX Struktur basis data PostgreSQL, konfigurasi"
                ],
                [
                  "2",
                  "Basis Data dan Arsitektur Backend",
                  "Tim KP",
                  "Vercel, Visual Studio Code",
                  "backend/API, deployment aplikasi, serta koneksi antara aplikasi dengan basis data"
                ],
                [
                  "3.",
                  "Pembangunan Frontend, Penomoran Dinamis, dan Integrasi Modul",
                  "Tim KP",
                  "ReactJS, Vite, Visual Studio Code, Git",
                  "Kode sumber antarmuka, fungsi penomoran otomatis surat dan sertifikat, serta integrasi data antarmodul"
                ],
                [
                  "4.",
                  "Pengujian Fungsional dan Dokumentasi Sistem",
                  "Tim KP",
                  "Black Box Testing, Browser, Visual Studio Code",
                  "Hasil pengujian fungsional, buku panduan operasional sistem, serta Laporan Kerja Praktik"
                ]
              ]
            }
          ]
        },
        {
          "id": "bab1-1.4",
          "code": "1.4",
          "title": "Tempat dan Waktu Kerja",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Kegiatan Kerja Praktik ini dilaksanakan di Klinik Baiturrahman, sebuah fasilitas pelayanan kesehatan tingkat pertama yang beralamat di Jalan Merdeka Nomor 217, Tarogong Kaler, Kabupaten Garut, Jawa Barat 44151. Pada bagian ini dijelaskan profil instansi tempat pelaksanaan Kerja Praktik serta waktu dan bentuk pelaksanaan kegiatan."
            },
            {
              "type": "paragraph",
              "text": "1. Profil Klinik Baiturrahman Klinik Baiturrahman merupakan fasilitas pelayanan kesehatan tingkat pertama yang beroperasi selama 24 jam, termasuk pada hari libur nasional dan hari raya, dengan mengusung moto “Melayani dengan Ilmu dan Hati”."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_logo_klinik.png",
              "title": "Logo Klinik Baiturrahman Garut",
              "caption": "Gambar 1.1 — Logo Klinik Baiturrahman Garut (hal. 6)"
            },
            {
              "type": "paragraph",
              "text": "Dalam struktur organisasi, kegiatan Kerja Praktik ditempatkan pada bagian Kasi Data dan Sistem Informasi Manajemen (SIM). Bagian tersebut memiliki tanggung jawab dalam pengelolaan persuratan, penerbitan sertifikat dan piagam, pengarsipan dokumen digital, pengelolaan aset tetap atau inventaris, serta pengelolaan barang pada gudang umum. Visi Mewujudkan Rumah Sakit Swasta yang berkualitas, profesional, mandiri, dan terjangkau di wilayah Kabupaten Garut. Misi"
            },
            {
              "type": "paragraph",
              "text": "a. Memberikan kualitas pelayanan kesehatan terpadu dan terbaik kepada seluruh lapisan masyarakat."
            },
            {
              "type": "paragraph",
              "text": "b. Memberikan pelayanan kesehatan yang terjangkau."
            },
            {
              "type": "paragraph",
              "text": "c. Menyediakan fasilitas kesehatan yang lengkap dan modern."
            },
            {
              "type": "paragraph",
              "text": "2. Waktu Pelaksanaan Kerja Praktik Kegiatan Kerja Praktik dilaksanakan pada 01 September sampai dengan 01 Oktober 2026 dengan menggunakan skema hybrid, yaitu kegiatan secara langsung di lokasi (on-site) dan secara jarak jauh (work from home). Pelaksanaan kegiatan berdasarkan skema kerja tersebut meliputi: • On-site, digunakan untuk melakukan observasi proses kerja, wawancara kebutuhan sistem, pengumpulan informasi, serta koordinasi dengan pihak Klinik Baiturrahman. • Work from home, digunakan untuk melakukan analisis kebutuhan, perancangan sistem, pembangunan aplikasi, pengujian, perbaikan, dan penyusunan dokumentasi laporan. Selama pelaksanaan Kerja Praktik, mahasiswa diwajibkan untuk menunjukkan sikap profesional, mematuhi ketentuan dan peraturan yang berlaku di lingkungan Klinik Baiturrahman, serta mengikuti jadwal kerja yang telah ditetapkan. Mahasiswa juga diharapkan menjaga etika kerja dan menghormati struktur organisasi yang berlaku. Hal tersebut bertujuan agar pelaksanaan Kerja Praktik dapat memberikan pengalaman dalam menerapkan ilmu yang diperoleh selama perkuliahan sekaligus membentuk sikap tanggung jawab dan profesionalitas dalam lingkungan kerja."
            }
          ]
        },
        {
          "id": "bab1-1.5",
          "code": "1.5",
          "title": "Sistematika Penulisan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Laporan kerja praktik ini disusun dengan sistematika sebagai berikut :"
            },
            {
              "type": "paragraph",
              "text": "1. PENDAHULUAN, berisi latar belakang, tujuan pekerjaan, ruang lingkup pekerjaan, tempat dan waktu kerja, serta sistematika penulisan;"
            },
            {
              "type": "paragraph",
              "text": "2. LANDASAN TEORI, berisi kutipan konsep, teori dan metode terkait tujuan pekerjaan yang bersumber dari sejumlah pustaka;"
            },
            {
              "type": "paragraph",
              "text": "3. METODOLOGI PEKERJAAN, berisi penjelasan tentang tahapan kerja berikut aktivitas dan teknik yang digunakan, serta pelaksana pekerjaan, waktu, tempat, dan sumber daya yang digunakan, dengan memperhatikan landasan teori;"
            },
            {
              "type": "paragraph",
              "text": "4. HASIL DAN PEMBAHASAN, berisi penjelasan tentang hasil pekerjaan, pengetahuan dan keterampilan empiris yang diperoleh, serta bagaimana kearifan lokal diperhatikan di dalam pekerjaan dengan merujuk kepada pustaka;"
            },
            {
              "type": "paragraph",
              "text": "5. KESIMPULAN DAN SARAN, berisi ringkasan penelitian berdasarkan hasil dan pembahasan, serta rekomendasi pekerjaan terkait kelemahan kemampuan mahasiswa atau hambatan di tempat kerja."
            }
          ]
        }
      ]
    },
    {
      "key": "2",
      "label": "Bab 2",
      "romanLabel": "BAB II",
      "title": "Landasan Teori",
      "pageRange": "hal. 9–40",
      "summary": "Menguraikan landasan konsep rancang bangun sistem informasi berbasis web, metode pengembangan Waterfall, proses bisnis administrasi dan logistik non-medis klinik, pemodelan UML, metode Black Box Testing, serta perangkat lunak dan teknologi pendukung.",
      "subsections": [
        {
          "id": "bab2-2.1",
          "code": "2.1",
          "title": "Rancang Bangun",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Rancang bangun merupakan proses yang dilakukan untuk menghasilkan suatu sistem berdasarkan kebutuhan dan permasalahan yang telah diidentifikasi. Proses tersebut mencakup kegiatan menerjemahkan kebutuhan pengguna ke dalam rancangan sistem yang kemudian diwujudkan menjadi aplikasi yang dapat digunakan. Dalam pembangunan sistem informasi berbasis web, rancang bangun dilakukan secara sistematis agar fungsi yang dihasilkan sesuai dengan kebutuhan pengguna dan tujuan sistem. (ZamZami et al., 2024) menunjukkan bahwa proses rancang bangun sistem informasi berbasis web dapat dilakukan melalui tahapan pengembangan yang terstruktur dengan menggunakan metode Waterfall. Rancang bangun juga perlu disesuaikan dengan karakteristik organisasi dan kebutuhan pengguna. (Winarno et al., 2023) menerapkan rancang bangun sistem informasi berbasis web pada lingkungan klinik dengan memperhatikan kebutuhan proses pelayanan dan konsultasi. Hal tersebut menunjukkan bahwa rancang bangun tidak hanya berfokus pada pembuatan aplikasi, tetapi juga mempertimbangkan permasalahan dan proses kerja yang terdapat pada objek penerapan sistem. Tujuan rancang bangun adalah menghasilkan sistem yang dapat digunakan untuk membantu menyelesaikan permasalahan yang terdapat pada suatu organisasi melalui pemanfaatan teknologi informasi. Sistem yang dibangun diharapkan dapat mendukung proses kerja, membantu pengelolaan data, serta menyediakan informasi sesuai dengan kebutuhan pengguna. (Pradesan, 2022) menunjukkan bahwa pembangunan sistem informasi berbasis web ditujukan untuk menghasilkan sistem terkomputerisasi yang dapat membantu proses pengelolaan kegiatan secara lebih sistematis dan terstruktur. Dengan demikian, tujuan rancang bangun dalam konteks sistem informasi tidak hanya menghasilkan perangkat lunak yang dapat dijalankan, tetapi juga menghasilkan sistem yang sesuai dengan kebutuhan dan permasalahan pada objek penerapan. Kesesuaian antara kebutuhan pengguna dengan fungsi sistem menjadi salah satu aspek penting agar sistem yang dibangun dapat digunakan untuk mendukung aktivitas organisasi. Proses rancang bangun sistem informasi dilakukan melalui beberapa tahapan yang saling berkaitan. Tahapan tersebut umumnya meliputi analisis kebutuhan, perancangan sistem, implementasi, dan pengujian. (Pradesan, 2022) menerapkan tahapan analisis kebutuhan, perancangan, implementasi, dan pengujian dalam pembangunan sistem informasi manajemen proyek berbasis web menggunakan metode Waterfall. Setiap tahap digunakan sebagai dasar untuk melanjutkan proses pada tahap berikutnya sehingga pembangunan sistem dapat dilakukan secara terstruktur. Pada penelitian (ZamZami et al., 2024), proses pengembangan sistem informasi berbasis web juga menggunakan metode Waterfall yang dilakukan secara berurutan. Tahapan tersebut digunakan untuk menerjemahkan kebutuhan sistem ke dalam proses perancangan hingga menghasilkan sistem yang dapat digunakan. Dalam laporan ini, tahapan rancang bangun tersebut menjadi dasar pelaksanaan pembangunan Sistem Informasi MEDIKARA Baiturrahman. Pada tahap analisis kebutuhan, dilakukan identifikasi terhadap permasalahan, kebutuhan pengguna, serta kebutuhan sistem yang akan dibangun. Hasil analisis tersebut kemudian digunakan pada tahap perancangan sistem untuk menentukan rancangan proses, basis data, dan antarmuka yang sesuai dengan kebutuhan. Selanjutnya, tahap implementasi dilakukan dengan merealisasikan rancangan yang telah dibuat menjadi aplikasi yang dapat digunakan. Setelah sistem dibangun, dilakukan tahap pengujian untuk memeriksa fungsi sistem dan memastikan bahwa sistem dapat berjalan sesuai dengan kebutuhan yang telah ditentukan. Pada penelitian (ZamZami et al., 2024), proses pengembangan sistem informasi berbasis web juga menggunakan metode Waterfall yang dilakukan secara berurutan. Dalam penelitian ini, tahapan tersebut menjadi dasar dalam proses pembangunan Sistem Informasi MEDIKARA Baiturrahman. Pada kerja praktik di Klinik Baiturrahman Garut, konsep rancang bangun diterapkan dalam pembangunan Sistem Informasi MEDIKARA Baiturrahman (Manajemen Elektronik Dokumen, Inventaris Aset, Klinik, dan Logistik Gudang Baiturrahman) berbasis web. Sistem ini dibangun untuk mendukung pengelolaan administrasi dan logistik non-medis yang meliputi persuratan, sertifikat dan piagam, arsip digital, aset tetap dan inventaris, serta gudang umum. Ruang lingkup tersebut disesuaikan dengan kebutuhan pengelolaan data administrasi dan operasional non- medis di lingkungan Klinik Baiturrahman. Penerapan rancang bangun Sistem Informasi MEDIKARA Baiturrahman dilakukan dengan mengidentifikasi kebutuhan pengelolaan administrasi dan logistik non-medis, kemudian menerjemahkannya ke dalam rancangan sistem, implementasi aplikasi, dan pengujian. Sistem dibangun menggunakan ReactJS dan Vite pada sisi frontend, PostgreSQL sebagai basis data, serta backend/API sebagai penghubung antara frontend dengan basis data. Perancangan antarmuka dilakukan menggunakan Figma, sedangkan pengujian dilakukan menggunakan Black Box Testing untuk memastikan fungsi sistem berjalan sesuai dengan kebutuhan. Melalui proses tersebut, rancang bangun Sistem Informasi MEDIKARA Baiturrahman diarahkan untuk menghasilkan satu sistem berbasis web yang dapat mengintegrasikan beberapa kebutuhan administrasi dan logistik non-medis dalam satu platform. Sistem ini diharapkan dapat membantu Admin/Petugas dalam melakukan pencatatan, penyimpanan, pencarian, dan pemantauan data secara lebih terstruktur sesuai dengan kebutuhan operasional Klinik Baiturrahman."
            }
          ]
        },
        {
          "id": "bab2-2.2",
          "code": "2.2",
          "title": "Sistem Informasi Berbasis Web",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Sistem merupakan sekumpulan unsur atau komponen yang saling berhubungan dan bekerja sama untuk mencapai tujuan tertentu. Setiap komponen memiliki fungsi yang saling mendukung sehingga membentuk suatu kesatuan. Dalam pengolahan data, sistem dapat digunakan untuk mengatur proses kerja agar berjalan secara terstruktur. Informasi merupakan hasil pengolahan data yang telah disusun sehingga memiliki makna dan dapat digunakan untuk mendukung suatu kegiatan atau pengambilan keputusan. Informasi yang baik perlu disajikan secara jelas, relevan, dan sesuai dengan kebutuhan penggunanya. Oleh karena itu, pengolahan data perlu dilakukan secara teratur agar informasi yang dihasilkan dapat dimanfaatkan dengan tepat. Sistem informasi merupakan kesatuan komponen yang saling berhubungan untuk mengumpulkan, mengolah, menyimpan, dan menyajikan data menjadi informasi yang dibutuhkan. Sistem informasi dapat membantu kegiatan operasional melalui pengelolaan data yang terstruktur. Salah satu penerapannya adalah sistem informasi pengarsipan surat berbasis web yang digunakan untuk mengelola pencatatan, penyimpanan, dan pencarian dokumen secara terkomputerisasi (Masruroh et al., 2024). Sistem informasi berbasis web merupakan sistem informasi yang diakses melalui peramban (web browser) dengan memanfaatkan teknologi web dan jaringan. Sistem ini memungkinkan pengguna menjalankan fungsi aplikasi tanpa harus memasang aplikasi khusus pada setiap perangkat. Secara umum, sistem informasi berbasis web melibatkan antarmuka pengguna (frontend), bagian pemrosesan aplikasi (backend), dan basis data untuk menyimpan informasi. Ketiga komponen tersebut bekerja sama dalam memproses permintaan pengguna dan menyajikan hasil sesuai fungsi sistem. Sistem informasi berbasis web memiliki beberapa manfaat, antara lain mempermudah akses informasi, membantu penyimpanan data secara terstruktur, mempercepat pencarian dokumen, serta mendukung penyusunan laporan. Penerapannya dapat disesuaikan dengan kebutuhan organisasi, misalnya untuk pengarsipan surat, pengelolaan data pegawai, inventaris barang, maupun administrasi lainnya. Penelitian (Masruroh et al., 2024). membahas sistem e-Arsip berbasis website untuk mengelola surat masuk dan surat keluar di SDN 4 Sumberanyar. Penelitian tersebut menunjukkan penerapan sistem web dalam membantu proses administrasi persuratan dan pengarsipan."
            },
            {
              "type": "paragraph",
              "text": "Berbasis Website (Masruroh et al., 2024) Penelitian relevan lainnya oleh (Masruroh et al., 2024). merancang sistem informasi e-Arsip surat masuk dan surat keluar berbasis web untuk membantu pengelolaan administrasi surat. Sistem tersebut menyediakan fasilitas pengelolaan surat secara digital sehingga proses pencatatan dan pencarian dokumen dapat dilakukan secara lebih terstruktur. Tampilan pada Gambar 2.1 memperlihatkan antarmuka dashboard sebagai halaman utama untuk mengakses fungsi-fungsi sistem. Penelitian ini menjadi referensi bahwa sistem informasi berbasis web dapat dimanfaatkan untuk mendukung pengelolaan administrasi dan pengarsipan dokumen secara digital."
            }
          ]
        },
        {
          "id": "bab2-2.3",
          "code": "2.3",
          "title": "Metode Waterfall",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Metode Waterfall merupakan salah satu model pengembangan perangkat lunak dalam Software Development Life Cycle (SDLC) yang memiliki tahapan secara sistematis dan berurutan. Model ini menggambarkan proses pengembangan yang mengalir dari satu tahap ke tahap berikutnya, sehingga setiap tahap memiliki hasil yang menjadi dasar bagi pelaksanaan tahap selanjutnya. Metode Waterfall umumnya digunakan ketika kebutuhan perangkat lunak telah didefinisikan dengan jelas dan perubahan kebutuhan relatif terbatas (Saravanos & Curinga, 2023). Gambar tahapan metode Waterfall dapat dilihat pada Gambar 2.2."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_waterfall.png",
              "title": "Diagram Metode Waterfall",
              "caption": "Gambar 2.2 — Tahapan Metode Pengembangan Waterfall (hal. 13)"
            },
            {
              "type": "paragraph",
              "text": "(Saravanos & Curinga, 2023) Berdasarkan Gambar 2.2, metode Waterfall terdiri atas lima tahapan utama yang dilaksanakan secara berurutan. Setiap tahapan memiliki aktivitas dan keluaran yang mendukung proses pengembangan perangkat lunak. Tahapan metode Waterfall dijelaskan sebagai berikut."
            },
            {
              "type": "paragraph",
              "text": "1. Analisis Kebutuhan (Requirement Analysis) : Tahap analisis kebutuhan merupakan proses mengidentifikasi kebutuhan pengguna dan spesifikasi perangkat lunak. Kegiatan pada tahap ini meliputi pengumpulan informasi, analisis permasalahan, identifikasi kebutuhan fungsional dan nonfungsional, serta penyusunan kebutuhan sistem. Hasil analisis digunakan sebagai dasar dalam menentukan rancangan perangkat lunak yang akan dibangun (Saravanos & Curinga, 2023)."
            },
            {
              "type": "paragraph",
              "text": "2. Perancangan Sistem (System Design) : Tahap perancangan sistem dilakukan untuk menerjemahkan kebutuhan yang telah diidentifikasi ke dalam rancangan teknis. Perancangan dapat mencakup arsitektur perangkat lunak, pemodelan proses, struktur basis data, hubungan antarkomponen, serta rancangan antarmuka pengguna. Hasil dari tahap ini menjadi pedoman dalam proses implementasi sistem (Saravanos & Curinga, 2023)."
            },
            {
              "type": "paragraph",
              "text": "3. Implementasi (Implementation) : Tahap implementasi merupakan proses menerjemahkan rancangan sistem ke dalam bentuk kode program menggunakan bahasa pemrograman dan teknologi yang sesuai. Pada tahap ini, setiap komponen perangkat lunak dibangun berdasarkan spesifikasi dan rancangan yang telah ditentukan. Hasil implementasi selanjutnya dipersiapkan untuk proses integrasi dan pengujian guna memastikan setiap komponen dapat berfungsi sesuai kebutuhan (Saravanos & Curinga, 2023)."
            },
            {
              "type": "paragraph",
              "text": "4. Pengujian (Testing) : Tahap pengujian bertujuan untuk memastikan perangkat lunak berjalan sesuai dengan kebutuhan dan spesifikasi yang telah ditentukan. Pengujian dilakukan dengan menyusun skenario, memberikan masukan, mengamati hasil aktual, serta membandingkannya dengan hasil yang diharapkan. Apabila ditemukan kesalahan atau ketidaksesuaian, dilakukan perbaikan dan pengujian ulang untuk memastikan fungsi sistem berjalan sebagaimana mestinya (Saravanos & Curinga, 2023)."
            },
            {
              "type": "paragraph",
              "text": "5. Pemeliharaan (Maintenance) : Tahap pemeliharaan dilakukan setelah perangkat lunak diterapkan dan digunakan. Kegiatan pemeliharaan dapat berupa perbaikan kesalahan, penyesuaian terhadap perubahan kebutuhan, serta pemeliharaan fungsi agar perangkat lunak tetap dapat digunakan."
            },
            {
              "type": "paragraph",
              "text": "Pelaksanaan pemeliharaan disesuaikan dengan permasalahan dan kebutuhan yang muncul selama penggunaan perangkat lunak (Saravanos & Curinga, 2023). Metode Waterfall memiliki karakteristik berupa tahapan pengembangan yang berurutan, keluaran yang terdokumentasi pada setiap tahap, serta pelaksanaan pekerjaan berdasarkan perencanaan yang telah ditentukan. Kelebihan metode ini terletak pada alur kerja yang jelas sehingga proses pengembangan lebih terstruktur dan mudah dipantau. Namun, perubahan kebutuhan ketika proses pengembangan telah berjalan dapat memerlukan penyesuaian terhadap hasil dari tahapan sebelumnya. Oleh karena itu, penerapan metode Waterfall perlu mempertimbangkan kejelasan kebutuhan dan ruang lingkup pengembangan perangkat lunak (Saravanos & Curinga, 2023). Dalam penerapannya, tahapan metode Waterfall dapat disesuaikan dengan ruang lingkup dan kebutuhan pengembangan sistem. Pada pembangunan Sistem Informasi MEDIKARA Baiturrahman, tahapan pengujian dilaksanakan bersama proses integrasi untuk memastikan keterhubungan antara frontend, Backend/API, dan basis data PostgreSQL serta kesesuaian fungsi sistem dengan kebutuhan yang telah ditentukan. Selanjutnya, tahap deployment dilakukan sebagai proses penerapan aplikasi ke lingkungan web agar sistem dapat diakses dan digunakan oleh Admin/Petugas. Sementara itu, tahap pemeliharaan (maintenance) belum menjadi bagian dari ruang lingkup pelaksanaan Kerja Praktik karena pekerjaan difokuskan sampai sistem berhasil diterapkan dan diperiksa kesiapan penggunaannya."
            }
          ]
        },
        {
          "id": "bab2-2.4",
          "code": "2.4",
          "title": "Administrasi dan Logistik Non-Medis",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Administrasi non-medis merupakan kegiatan administrasi yang mendukung operasional organisasi kesehatan, tetapi tidak berkaitan langsung dengan pelayanan medis kepada pasien. Kegiatannya meliputi pengelolaan dokumen, surat-menyurat, arsip, aset, inventaris, gudang, dan laporan. Seluruh kegiatan tersebut memerlukan pencatatan yang teratur agar data mudah disimpan, dikelola, dan ditemukan kembali. Kegiatan administrasi non-medis meliputi persuratan (surat masuk dan keluar), dokumentasi (sertifikat, piagam, dan arsip), logistik (persediaan barang dan gudang), aset (aset tetap dan inventaris), serta pelaporan (rekapitulasi kegiatan dan data). Penelitian mengenai sistem administrasi klinik menunjukkan bahwa pengelolaan secara manual dapat menghambat proses pencarian dan pengolahan data (Septiana et al., 2022). Permasalahan administrasi manual meliputi dokumen sulit ditemukan, risiko kehilangan atau kerusakan, ketidaksesuaian data stok dan aset, serta penyusunan laporan yang membutuhkan waktu. Oleh karena itu, sistem informasi diperlukan untuk mengintegrasikan pengelolaan administrasi dan logistik agar pencatatan, penyimpanan, pencarian, dan pelaporan data lebih terstruktur."
            },
            {
              "type": "subheading",
              "code": "2.4.1",
              "title": "Manajemen Persuratan"
            },
            {
              "type": "paragraph",
              "text": "Manajemen persuratan merupakan kegiatan penerimaan, pencatatan, penyimpanan, pengelolaan, dan pencarian surat dalam suatu organisasi. Surat masuk dan surat keluar perlu dikelola secara teratur agar informasi dan dokumen dapat ditemukan kembali dengan mudah (Desnanjaya et al., 2022) menjelaskan bahwa pengelolaan persuratan secara terstruktur dapat membantu proses pencatatan dan pencarian dokumen. Secara umum, persuratan dibedakan menjadi surat masuk dan surat keluar. Surat masuk merupakan surat yang diterima organisasi dari pihak lain, sedangkan surat keluar merupakan surat yang dibuat dan dikeluarkan oleh organisasi untuk disampaikan kepada pihak tertentu. Pengelolaan keduanya memerlukan pencatatan informasi yang teratur agar surat dapat diketahui keberadaan dan riwayatnya."
            },
            {
              "type": "subheading",
              "code": "2.4.1.1",
              "title": "Surat Masuk"
            },
            {
              "type": "paragraph",
              "text": "Surat masuk adalah surat yang diterima oleh suatu organisasi atau instansi dari pihak internal maupun eksternal untuk disampaikan kepada pihak yang berkepentingan. Pengelolaan surat masuk meliputi penerimaan, pencatatan, disposisi, penyimpanan, dan pencarian kembali apabila diperlukan (Azizah, Farah & Kuswantoro, 2021). Data yang umumnya dicatat pada surat masuk meliputi nomor surat, nomor agenda, tanggal surat, tanggal diterima, asal surat, perihal, dan keterangan. Contoh surat masuk yang digunakan di Klinik Baiturrahman ditunjukkan pada Gambar 2.3."
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Gambar 2.3, surat tersebut merupakan salah satu dokumen yang diterima oleh Klinik Baiturrahman dan memiliki informasi yang digunakan dalam proses pencatatan surat masuk. Pada Sistem Informasi MEDIKARA Baiturrahman, surat masuk dikelola melalui pencatatan nomor agenda, nomor surat, pengirim, perihal, tanggal surat, tanggal diterima, dan sifat surat. Dokumen surat juga dapat diunggah dan dicari kembali berdasarkan informasi yang telah dicatat."
            },
            {
              "type": "subheading",
              "code": "2.4.1.2",
              "title": "Surat Keluar"
            },
            {
              "type": "paragraph",
              "text": "Surat keluar adalah surat yang dibuat dan dikeluarkan oleh suatu organisasi untuk disampaikan kepada pihak internal maupun eksternal. Pengelolaan surat keluar meliputi pembuatan, pencatatan, penomoran, penyimpanan, dan distribusi surat (Azizah & Kuswantoro, 2021). Data surat keluar dapat mencakup nomor surat, tanggal, tujuan, perihal, isi surat, dan pengesahan. Contoh surat keluar yang digunakan di Klinik Baiturrahman ditunjukkan pada Gambar 2.4."
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Gambar 2.4, surat tersebut merupakan salah satu dokumen yang dibuat dan dikeluarkan oleh Klinik Baiturrahman untuk keperluan administrasi. Pada Sistem Informasi MEDIKARA Baiturrahman, surat keluar dikelola melalui pembuatan surat, penomoran otomatis, penyimpanan dokumen, dan pencarian data. Sistem juga mencegah penggunaan nomor surat yang sama serta menyediakan keluaran dokumen dalam format PDF dan Microsoft Word."
            },
            {
              "type": "subheading",
              "code": "2.4.1.3",
              "title": "Jenis Surat Keluar"
            },
            {
              "type": "paragraph",
              "text": "Jenis surat keluar dapat dibedakan berdasarkan tujuan, isi, dan kebutuhan administrasi organisasi. Setiap jenis surat memiliki fungsi yang berbeda sehingga format dan informasi yang digunakan dapat disesuaikan dengan kebutuhan. Jenis surat keluar yang digunakan sebagai kebutuhan pengelolaan administrasi Klinik Baiturrahman ditunjukkan pada Tabel 2.1."
            },
            {
              "type": "table",
              "title": "Tabel 2.1 — Jenis Surat Keluar",
              "headers": [
                "No.",
                "Jenis Surat",
                "Fungsi"
              ],
              "rows": [
                [
                  "1",
                  "Surat Keputusan",
                  "Menetapkan keputusan, kebijakan, pengangkatan, atau ketentuan tertentu."
                ],
                [
                  "2",
                  "Surat Keterangan",
                  "Memberikan keterangan atau pernyataan resmi mengenai suatu hal."
                ],
                [
                  "3",
                  "Surat Balasan",
                  "Memberikan tanggapan terhadap surat atau permohonan dari pihak lain."
                ],
                [
                  "4",
                  "Surat Undangan",
                  "Mengundang pihak tertentu untuk mengikuti kegiatan, rapat, evaluasi, atau koordinasi."
                ],
                [
                  "5",
                  "Surat Tugas",
                  "Memberikan penugasan kepada pegawai atau pihak tertentu."
                ],
                [
                  "6",
                  "Surat Perintah",
                  "Memberikan perintah resmi untuk melaksanakan pekerjaan tertentu."
                ],
                [
                  "7",
                  "Surat Perjalanan Dinas",
                  "Menjadi dokumen penugasan untuk melaksanakan perjalanan dinas."
                ],
                [
                  "8",
                  "Surat Edaran",
                  "Menyampaikan informasi atau ketentuan kepada beberapa pihak."
                ],
                [
                  "9",
                  "Surat Kuasa",
                  "Memberikan kewenangan kepada pihak tertentu untuk melakukan tindakan atas nama pemberi kuasa."
                ],
                [
                  "10",
                  "Surat Peringatan",
                  "Memberikan peringatan resmi terkait pelaksanaan kewajiban atau kedisiplinan."
                ],
                [
                  "11",
                  "Surat Izin Kegiatan",
                  "Mengajukan atau memberikan izin berkaitan dengan pelaksanaan kegiatan."
                ],
                [
                  "12",
                  "Surat Perjanjian Kerja Sama",
                  "Mendokumentasikan kesepakatan kerja sama antara pihak-pihak terkait."
                ],
                [
                  "13",
                  "Surat Ketetapan",
                  "Menetapkan suatu hasil atau ketentuan tertentu."
                ],
                [
                  "14",
                  "Surat Tagihan",
                  "Menyampaikan permintaan pembayaran atau penagihan."
                ],
                [
                  "15",
                  "Surat Pemberitahuan",
                  "Menyampaikan informasi mengenai kegiatan, jadwal, atau ketentuan."
                ],
                [
                  "16",
                  "Surat Permohonan",
                  "Mengajukan permintaan kepada pihak tertentu."
                ],
                [
                  "17",
                  "Surat Rekomendasi",
                  "Memberikan rekomendasi resmi terhadap seseorang atau suatu keperluan."
                ],
                [
                  "18",
                  "Surat Panggilan",
                  "Memanggil pihak tertentu untuk keperluan administratif."
                ],
                [
                  "19",
                  "Nota Dinas",
                  "Menyampaikan komunikasi resmi secara internal."
                ],
                [
                  "20",
                  "Memorandum Internal",
                  "Menyampaikan informasi, arahan, atau instruksi secara internal."
                ],
                [
                  "21",
                  "Pengumuman",
                  "Menyampaikan informasi kepada pihak atau kelompok tertentu."
                ],
                [
                  "22",
                  "Telaahan Staf",
                  "Menyampaikan hasil analisis dan rekomendasi staf kepada pimpinan."
                ],
                [
                  "23",
                  "Berita Acara",
                  "Mendokumentasikan kegiatan, kejadian, atau serah terima."
                ],
                [
                  "24",
                  "Notula Rapat",
                  "Mendokumentasikan pembahasan dan hasil rapat."
                ],
                [
                  "25",
                  "Daftar Hadir",
                  "Mencatat pihak yang mengikuti suatu kegiatan."
                ],
                [
                  "26",
                  "Surat Biasa dan Surat Lain-lain",
                  "Digunakan untuk kebutuhan korespondensi umum."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 2.1, setiap jenis surat memiliki fungsi yang berbeda. Contoh jenis surat keluar yang digunakan di Klinik Baiturrahman dapat ditunjukkan pada Gambar 2.5."
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Gambar 2.5, dokumen tersebut merupakan salah satu jenis surat yang digunakan dalam kegiatan administrasi Klinik Baiturrahman. Bentuk dan isi surat dapat berbeda berdasarkan tujuan penggunaannya, tetapi tetap memiliki unsur administratif yang menjadi identitas dokumen."
            },
            {
              "type": "paragraph",
              "text": "Pada Sistem Informasi MEDIKARA Baiturrahman, jenis surat digunakan sebagai dasar dalam pembuatan surat keluar. Sistem menyediakan pilihan jenis surat dan menyesuaikan formulir berdasarkan jenis yang dipilih. Data surat disimpan dalam basis data sehingga dapat dicari, diperbarui, dan digunakan kembali sesuai kebutuhan administrasi."
            },
            {
              "type": "subheading",
              "code": "2.4.2",
              "title": "Pengelolaan Sertifikat dan Piagam"
            },
            {
              "type": "paragraph",
              "text": "Sertifikat dan piagam merupakan dokumen yang dapat digunakan sebagai bukti keikutsertaan, penghargaan, pencapaian, atau kegiatan tertentu. Dokumen tersebut perlu disimpan dengan baik karena dapat digunakan kembali sebagai bukti administratif. Penelitian mengenai pengelolaan dokumen sertifikat dan piagam menunjukkan bahwa proses penyimpanan secara digital dapat membantu pengelolaan dokumen agar lebih mudah digunakan dan ditelusuri (Narulita et al., 2025)."
            },
            {
              "type": "subheading",
              "code": "2.4.2.1",
              "title": "Sertifikat"
            },
            {
              "type": "paragraph",
              "text": "Sertifikat adalah dokumen yang diberikan sebagai bukti tertulis bahwa seseorang telah mengikuti, menyelesaikan, atau memenuhi suatu kegiatan atau persyaratan tertentu. Informasi yang terdapat pada sertifikat dapat meliputi nomor sertifikat, nama penerima, jenis kegiatan, tanggal, dan pihak yang menerbitkan (Narulita et al., 2025). Pada Sistem Informasi MEDIKARA Baiturrahman, data sertifikat dapat dicatat berdasarkan nomor sertifikat, nama penerima, kegiatan, tanggal penerbitan, dan dokumen pendukung. Sistem juga menyediakan pengelolaan nomor sertifikat sehingga setiap dokumen memiliki identitas yang dapat ditelusuri"
            },
            {
              "type": "subheading",
              "code": "2.4.2.2",
              "title": "Piagam"
            },
            {
              "type": "paragraph",
              "text": "Piagam merupakan dokumen penghargaan atau pengakuan yang diberikan kepada seseorang atau pihak tertentu atas suatu pencapaian, kontribusi, atau keikutsertaan dalam kegiatan. Pengelolaan piagam memerlukan pencatatan informasi seperti nomor, nama penerima, kegiatan atau penghargaan, tanggal, dan pihak yang menerbitkan (Narulita et al., 2025). Pada Sistem Informasi MEDIKARA Baiturrahman, data piagam dikelola dengan mencatat informasi penerima, kegiatan atau penghargaan, tanggal penerbitan, nomor dokumen, serta dokumen digital. Data tersebut dapat dicari kembali melalui sistem sehingga memudahkan proses administrasi."
            },
            {
              "type": "subheading",
              "code": "2.4.3",
              "title": "Arsip Digital"
            },
            {
              "type": "paragraph",
              "text": "Arsip digital merupakan arsip yang disimpan dan dikelola dalam bentuk digital dengan bantuan teknologi informasi. Pengelolaan arsip secara digital dapat membantu proses penyimpanan, pengelompokan, pencarian, dan temu kembali dokumen. (Sumarno & Suliyati, 2021) menunjukkan bahwa pengelolaan arsip digital berbasis web dapat mendukung proses pengelolaan arsip secara lebih cepat dan efisien. Data arsip dapat dikelompokkan berdasarkan jenis dokumen, nomor dokumen, tanggal, kategori, dan keterangan. Pengelompokan tersebut memudahkan proses pencarian dan pengelolaan dokumen. Pada Sistem Informasi MEDIKARA Baiturrahman, arsip digital digunakan untuk menyimpan dokumen administrasi non-medis dalam bentuk file. Dokumen dapat dilengkapi dengan informasi identitas seperti nama dokumen, kategori, nomor, tanggal, dan keterangan. Sistem menyediakan fasilitas pencarian agar dokumen dapat ditemukan berdasarkan informasi yang telah dicatat."
            },
            {
              "type": "subheading",
              "code": "2.4.4",
              "title": "Manajemen Gudang"
            },
            {
              "type": "paragraph",
              "text": "Manajemen gudang merupakan kegiatan yang berkaitan dengan penyimpanan, pencatatan, pengendalian, dan pemantauan barang. Pengelolaan gudang membutuhkan informasi stok yang teratur agar jumlah dan ketersediaan barang dapat diketahui. Penelitian (Setiawan et al., 2024) menunjukkan bahwa sistem manajemen gudang berbasis web dapat membantu pemantauan stok dan pengelolaan inventaris secara lebih terstruktur. Peminjaman merupakan kegiatan ketika barang dikeluarkan sementara untuk digunakan oleh pihak tertentu, sedangkan pengembalian merupakan proses pencatatan ketika barang yang dipinjam dikembalikan. Pencatatan kedua kegiatan tersebut diperlukan agar riwayat penggunaan barang dapat diketahui. Pada Sistem Informasi MEDIKARA Baiturrahman, manajemen gudang difokuskan pada gudang umum untuk kebutuhan operasional non-medis. Data yang dikelola meliputi data barang, jumlah stok, peminjaman, dan pengembalian barang."
            },
            {
              "type": "subheading",
              "code": "2.4.5",
              "title": "Aset Tetap dan Inventaris"
            },
            {
              "type": "paragraph",
              "text": "Aset merupakan sumber daya yang dimiliki atau dikuasai organisasi dan digunakan untuk mendukung kegiatan operasional. Inventaris merupakan kegiatan pencatatan barang yang dimiliki atau digunakan oleh organisasi. Pengelolaan aset dan inventaris secara terkomputerisasi dapat membantu pencatatan identitas, kondisi, serta keberadaan barang secara lebih terstruktur (Nugroho, 2022)."
            },
            {
              "type": "paragraph",
              "text": "Kondisi aset dapat dikelompokkan berdasarkan keadaan fisiknya. Dalam pengelolaan inventaris, kondisi aset dapat digunakan untuk membedakan aset yang masih dapat digunakan dengan aset yang membutuhkan perbaikan atau penggantian."
            },
            {
              "type": "paragraph",
              "text": "Pada Sistem Informasi MEDIKARA Baiturrahman, data aset dan inventaris dikelola melalui data kode aset, nama aset, kategori, lokasi, jumlah, tahun perolehan, dan kondisi aset. Kondisi aset dikelompokkan menjadi Baik, Rusak Ringan, dan Rusak Berat."
            },
            {
              "type": "subheading",
              "code": "2.4.6",
              "title": "Laporan dan Dashboard"
            },
            {
              "type": "paragraph",
              "text": "Laporan merupakan penyajian data yang telah diolah menjadi informasi untuk menggambarkan kondisi, aktivitas, atau hasil suatu proses. Dalam sistem informasi, laporan dapat disusun berdasarkan periode, kategori, maupun jenis data tertentu sehingga informasi dapat digunakan sebagai bahan dokumentasi, pemantauan, dan evaluasi kegiatan organisasi (Herlina et al., 2022)."
            },
            {
              "type": "paragraph",
              "text": "Dashboard merupakan tampilan informasi yang menyajikan ringkasan data melalui indikator, tabel, maupun grafik dalam satu halaman. Dashboard berfungsi sebagai media pemantauan yang membantu pengguna memperoleh gambaran umum mengenai kondisi data secara cepat tanpa harus memeriksa setiap data secara terpisah (Herlina et al., 2022). menunjukkan bahwa penyajian indikator melalui dashboard dapat membantu pemantauan layanan administrasi."
            },
            {
              "type": "paragraph",
              "text": "Dashboard dan laporan memiliki fungsi yang saling melengkapi. Dashboard digunakan untuk menampilkan informasi secara ringkas sebagai kebutuhan pemantauan, sedangkan laporan menyajikan informasi secara lebih terperinci berdasarkan periode atau kategori tertentu untuk mendukung dokumentasi dan evaluasi."
            },
            {
              "type": "paragraph",
              "text": "Pada Sistem Informasi MEDIKARA Baiturrahman, dashboard menampilkan ringkasan data administrasi dan logistik non-medis, seperti jumlah surat masuk, surat keluar, sertifikat dan piagam, kondisi stok barang, serta data aset dan inventaris. Sementara itu, fitur laporan menyediakan rekapitulasi surat masuk dan keluar, data barang, transaksi gudang, serta aset dan inventaris yang dapat digunakan sebagai bahan dokumentasi dan pemantauan kegiatan administrasi di Klinik Baiturrahman."
            },
            {
              "type": "subheading",
              "code": "2.4.7",
              "title": "Pengaturan Sistem"
            },
            {
              "type": "paragraph",
              "text": "Pengaturan sistem merupakan bagian yang digunakan untuk mengelola konfigurasi aplikasi, seperti identitas organisasi, parameter aplikasi, format dokumen, dan kebutuhan operasional. Pengaturan ini memungkinkan sistem menyesuaikan informasi dan aturan organisasi tanpa mengubah struktur utama aplikasi. Dalam sistem informasi, konfigurasi digunakan untuk menyimpan informasi yang digunakan secara berulang oleh aplikasi. Pengelolaan konfigurasi secara terpusat dapat menjaga konsistensi informasi pada halaman sistem maupun dokumen yang dihasilkan. Pada Sistem Informasi MEDIKARA Baiturrahman, pengaturan sistem digunakan untuk mengelola identitas Klinik Baiturrahman, meliputi nama klinik, logo, alamat, informasi kontak, dan nomor izin. Informasi tersebut digunakan sebagai identitas pada tampilan sistem maupun dokumen yang dihasilkan aplikasi. Pengaturan sistem juga mencakup format penomoran dokumen, khususnya surat keluar. Penomoran yang terstruktur diperlukan agar setiap surat memiliki identitas berbeda dan mudah ditelusuri. (Rohmad Khoirudin & Putri, 2022) menunjukkan bahwa sistem informasi pengarsipan surat berbasis web dapat membantu pengelolaan surat masuk, surat keluar, kategori surat, dan dashboard dalam satu sistem. Selain itu, MEDIKARA menyediakan fasilitas backup dan restore data. Backup digunakan untuk membuat salinan data sebagai cadangan, sedangkan restore digunakan untuk mengembalikan data dari file cadangan. Dalam implementasinya, MEDIKARA menggunakan format JSON sebagai media penyimpanan data cadangan. Pengaturan sistem juga mendukung konsistensi informasi dalam pembuatan dokumen. Identitas klinik dan format dokumen yang telah dikonfigurasi dapat digunakan pada bagian sistem yang membutuhkan sehingga informasi yang dihasilkan tetap sesuai dengan pengaturan yang telah ditentukan."
            }
          ]
        },
        {
          "id": "bab2-2.5",
          "code": "2.5",
          "title": "Unified Modeling Language (UML)",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Unified Modeling Language (UML) merupakan bahasa pemodelan yang digunakan untuk menggambarkan struktur, perilaku, dan interaksi dalam suatu sistem perangkat lunak. UML digunakan sebagai alat bantu dalam proses analisis dan perancangan sistem sehingga kebutuhan dan rancangan sistem dapat digambarkan sebelum masuk ke tahap implementasi. (Voutama, 2022) menjelaskan bahwa UML digunakan untuk membantu proses perancangan sistem dengan menggambarkan struktur aktor, aktivitas, proses, dan mekanisme dari sistem yang dirancang. UML memiliki beberapa jenis diagram yang digunakan untuk menggambarkan aspek yang berbeda dalam suatu sistem. (Voutama, 2022) mengelompokkan diagram UML ke dalam Structure Diagram, Behavior Diagram, dan Interaction Diagram. Pengelompokan tersebut digunakan untuk menunjukkan struktur sistem, perilaku sistem, serta interaksi yang terjadi dalam sistem."
            },
            {
              "type": "paragraph",
              "text": "(Voutama, 2022) Berdasarkan Gambar 2.6, diagram UML dikelompokkan menjadi tiga kategori, yaitu Structure Diagram, Behavior Diagram, dan Interaction Diagram. Structure Diagram digunakan untuk menggambarkan struktur atau susunan sistem, Behavior Diagram digunakan untuk menggambarkan perilaku sistem, sedangkan Interaction Diagram digunakan untuk menggambarkan interaksi yang terjadi antara objek atau bagian dalam sistem."
            },
            {
              "type": "paragraph",
              "text": "Dalam pembangunan sistem informasi, pemilihan diagram UML disesuaikan dengan kebutuhan pemodelan. Penelitian (Sunarsa et al., 2024) menggunakan empat diagram UML, yaitu Use Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram untuk merancang sistem informasi berbasis website. Keempat diagram tersebut digunakan untuk menggambarkan fungsionalitas, alur aktivitas, interaksi antarobjek, serta hubungan antar kelas dalam sistem Dalam pembangunan Sistem Informasi MEDIKARA Baiturrahman, tidak seluruh jenis diagram UML digunakan. Diagram yang digunakan disesuaikan dengan kebutuhan pemodelan sistem, yaitu Use Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram."
            },
            {
              "type": "subheading",
              "code": "2.5.1",
              "title": "Use Case Diagram"
            },
            {
              "type": "paragraph",
              "text": "Use Case Diagram merupakan diagram yang digunakan untuk menggambarkan fungsi-fungsi yang terdapat dalam suatu sistem berdasarkan interaksi antara aktor dengan sistem. Diagram ini memberikan gambaran mengenai pihak-pihak yang berinteraksi dengan sistem serta fungsi yang dapat dilakukan oleh masing-masing aktor. Dengan demikian, Use Case Diagram dapat digunakan untuk menunjukkan kebutuhan fungsional sistem dari sudut pandang pengguna (Voutama, 2022)."
            },
            {
              "type": "paragraph",
              "text": "Use Case Diagram terdiri atas aktor, use case, dan hubungan yang menghubungkan aktor dengan fungsi yang tersedia pada sistem. Hubungan tersebut dapat menunjukkan interaksi langsung maupun keterkaitan antaruse case dalam menjalankan suatu fungsi. Simbol-simbol yang digunakan dalam Use Case Diagram ditunjukkan pada Tabel 2.2."
            },
            {
              "type": "table",
              "title": "Tabel 2.2 — Simbol Use Case Diagram",
              "headers": [
                "Nama Elemen",
                "Deskripsi"
              ],
              "rows": [
                [
                  "Actor",
                  "Menspesifikasikan himpunan peran yang pengguna mainkan ketika berinteraksi dengan use case."
                ],
                [
                  "Dependency",
                  "Hubungan di mana perubahan yang terjadi pada suatu elemen mandiri (independent) akan memengaruhi elemen yang tidak mandiri."
                ],
                [
                  "Generalization",
                  "Hubungan di mana objek anak (descendent) berbagi perilaku dan struktur data dari objek induk yang berada di atasnya (ancestor)."
                ],
                [
                  "Include",
                  "Menspesifikasikan bahwa use case sumber secara eksplisit menyertakan perilaku use case target."
                ],
                [
                  "Extend",
                  "Menspesifikasikan bahwa use case target memperluas perilaku dari use case sumber pada suatu titik yang diberikan."
                ],
                [
                  "Association",
                  "Apa yang menghubungkan antara objek satu dengan objek lainnya."
                ],
                [
                  "System",
                  "Menspesifikasikan paket yang menampilkan sistem secara terbatas."
                ],
                [
                  "Use Case",
                  "Deskripsi dari urutan aksi-aksi yang ditampilkan sistem yang menghasilkan suatu hasil yang terukur bagi suatu aktor."
                ],
                [
                  "Collaboration",
                  "Interaksi aturan-aturan dan elemen lain yang bekerja sama untuk menyediakan perilaku yang lebih besar dari jumlah elemen-elemennya (sinergi)."
                ],
                [
                  "Note",
                  "Elemen fisik yang ada saat aplikasi dijalankan dan mencerminkan suatu sumber daya komputasi."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 2.2, simbol-simbol tersebut digunakan untuk menggambarkan aktor, fungsi sistem, serta hubungan interaksi yang terjadi antara pengguna dengan sistem."
            },
            {
              "type": "subheading",
              "code": "2.5.2",
              "title": "Activity Diagram"
            },
            {
              "type": "paragraph",
              "text": "Activity Diagram merupakan diagram yang digunakan untuk menggambarkan alur aktivitas atau proses yang berlangsung dalam suatu sistem. Diagram ini menunjukkan urutan kegiatan mulai dari kondisi awal, proses yang dilakukan, percabangan berdasarkan kondisi tertentu, hingga proses berakhir. Activity Diagram dapat digunakan untuk menggambarkan proses yang dilakukan oleh pengguna maupun sistem secara berurutan sehingga alur suatu fungsi dapat dipahami dengan lebih jelas (Voutama, 2022). Dalam pemodelan sistem, Activity Diagram juga dapat menunjukkan pembagian aktivitas berdasarkan pihak yang terlibat melalui penggunaan swimlane. Selain itu, adanya percabangan memungkinkan suatu proses memiliki lebih dari satu kemungkinan alur berdasarkan kondisi yang terjadi. Simbol-simbol yang digunakan dalam Activity Diagram ditunjukkan pada Tabel 2.3."
            },
            {
              "type": "table",
              "title": "Tabel 2.3 — Simbol Activity Diagram",
              "headers": [
                "Nama Elemen",
                "Deskripsi"
              ],
              "rows": [
                [
                  "swimlane",
                  "Menggambarkan objek mana yang bertanggung jawab untuk aktivitas tertentu"
                ],
                [
                  "Initial Node",
                  "Titik yang mengawali activity diagram"
                ],
                [
                  "Transition",
                  "Menunjukkan kegiatan apa berikutnya setelah suatu kegiatan sebelumnya."
                ],
                [
                  "Activity",
                  "Menggambarkan sebuah pekerjaan tugas dalam workflow"
                ],
                [
                  "Decision",
                  "Suatu titik/point pada activity diagram yang mengindikasikan suatu kondisi dimana ada kemungkinan perbedaan transisi."
                ],
                [
                  "Activity",
                  "Titik yang mengakhiri activity diagram"
                ],
                [
                  "Final Node",
                  ""
                ],
                [
                  "Fork Node",
                  "Menggambarkan pembagian aktivitas"
                ],
                [
                  "Join Node",
                  "Menggabungkan kembali pembagian aktivitas."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 2.3, simbol-simbol Activity Diagram digunakan untuk menggambarkan rangkaian aktivitas dan alur proses dari awal hingga akhir secara sistematis."
            },
            {
              "type": "subheading",
              "code": "2.5.3",
              "title": "Sequence Diagram"
            },
            {
              "type": "paragraph",
              "text": "Sequence Diagram merupakan diagram yang digunakan untuk menggambarkan urutan interaksi antara aktor, objek, dan sistem dalam menjalankan suatu proses. Diagram ini menunjukkan pesan atau komunikasi yang terjadi berdasarkan urutan waktu sehingga dapat diketahui bagaimana suatu proses dijalankan dari awal hingga menghasilkan keluaran. Sequence Diagram digunakan untuk memperjelas komunikasi antarbagian yang terlibat dalam suatu fungsi sistem (Voutama, 2022)."
            },
            {
              "type": "paragraph",
              "text": "Penggambaran Sequence Diagram dilakukan dengan menempatkan aktor dan objek secara horizontal, sedangkan interaksi atau pesan yang terjadi digambarkan secara vertikal berdasarkan urutan proses. Dengan demikian, diagram ini dapat memberikan gambaran mengenai objek yang terlibat, pesan yang dikirimkan, serta respons yang dihasilkan selama suatu proses berlangsung. Simbol-simbol yang digunakan dalam Sequence Diagram ditunjukkan pada Tabel 2.4."
            },
            {
              "type": "table",
              "title": "Tabel 2.4 — Simbol Sequence Diagram",
              "headers": [
                "Nama Elemen",
                "Deskripsi"
              ],
              "rows": [
                [
                  "Actor",
                  "Merupakan orang atau sistem lain atau proses diluar sistem yang dibuat, yang berhubungan dengan sistem yang dibuat. Aktor belum tentu orang, walaupun memiliki simbol bergambar orang."
                ],
                [
                  "Objek",
                  "Merupakan objek yang melakukan interaksi pesan."
                ],
                [
                  "Lifeline",
                  "Merupakan garis hidup objek yang menerangkan kehidupan objek."
                ],
                [
                  "Activation",
                  "Merupakan simbol yang menyatakan bahwa objek dalam keadaan berinteraksi dan keadaan aktif, dan semua yang berhubungan dengan waktu aktif merupakan tahapan yang di lakukan selama dalam keadaan aktif. Pesan tipe Merupakan pernyataan satu objek membuat create objek lain. Pesan tipe Merupakan pernyataan satu objek memanggil call metode atau operasi pada objek lain atau diri sendiri. Pesan tipe Merupakan pernyataan bahwa objek return menjalankan metode atau operasi yang memberi hasil suatu pengembalian atau keluaran ke objek tertentu. Pesan tipe Merupakan pernyataan bahwa satu objek destoy mengakhiri hidup dari objek lain, jika ada create lebih baik ada destroy."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 2.4, simbol-simbol Sequence Diagram digunakan untuk menggambarkan urutan komunikasi dan interaksi antara aktor dengan objek dalam menjalankan suatu proses sistem."
            },
            {
              "type": "subheading",
              "code": "2.5.4",
              "title": "Class Diagram"
            },
            {
              "type": "paragraph",
              "text": "Class Diagram merupakan diagram yang digunakan untuk menggambarkan struktur suatu sistem berdasarkan class yang terdapat di dalamnya. Diagram ini menunjukkan class beserta atribut dan operasi yang dimiliki serta hubungan antara satu class dengan class lainnya. Class Diagram dapat digunakan untuk memberikan gambaran mengenai struktur data dan hubungan antarbagian dalam sistem secara terorganisasi (Voutama, 2022)."
            },
            {
              "type": "paragraph",
              "text": "Class Diagram terdiri atas beberapa komponen utama, seperti class, atribut, operasi, dan hubungan antarkelas. Hubungan tersebut dapat berupa association, generalization, aggregation, maupun composition sesuai dengan struktur yang dibutuhkan dalam sistem. Penggunaan Class Diagram membantu menggambarkan struktur sistem secara lebih rinci sebagai dasar dalam proses perancangan dan pembangunan sistem. Simbol-simbol yang digunakan dalam Class Diagram ditunjukkan pada Tabel 2.5."
            },
            {
              "type": "table",
              "title": "Tabel 2.5 — Simbol Class Diagram",
              "headers": [
                "Nama Elemen",
                "Deskripsi"
              ],
              "rows": [
                [
                  "Class (kelas)",
                  "Merupakan kelas yang ada pada struktur sistem. Memiliki atribut dan operasi dalam kelas."
                ],
                [
                  "Interface (antarmuka)",
                  "Merupakan kemiripan dengan kelas tetapi memiliki metode yang dideklarasikan tanpa isi dan tanpa atribut kelas."
                ],
                [
                  "Generalization",
                  "Merupakan relasi antara kelas bermakna generalisasi- spesialisasi (umum ke khusus)."
                ],
                [
                  "Association",
                  "Antarkelas (umum), biasanya dilengkapi dengan multiplicity."
                ],
                [
                  "Directed association",
                  "Merupakan relasi antara kelas bermakna satu kelas digunakan oleh kelas yang lain, biasanya dilengkapi dengan multiplicity."
                ],
                [
                  "Dependency",
                  "Merupakan relasi kebergantungan (dependency) antara kelas"
                ],
                [
                  "Aggregation",
                  "Merupakan relasi antara kelas bermakna semua bagian (whole- part)"
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 2.5, simbol-simbol Class Diagram digunakan untuk menggambarkan struktur class, atribut, operasi, serta hubungan antarclass yang terdapat dalam sistem."
            }
          ]
        },
        {
          "id": "bab2-2.6",
          "code": "2.6",
          "title": "Black Box Testing",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Black Box Testing merupakan metode pengujian perangkat lunak yang digunakan untuk mengetahui kesesuaian fungsi sistem berdasarkan masukan yang diberikan dan keluaran yang dihasilkan. Pengujian dilakukan tanpa melihat atau menganalisis kode sumber maupun proses internal yang digunakan oleh sistem. Fokus pengujian terletak pada perilaku sistem ketika menerima suatu input, sehingga dapat diketahui apakah fungsi yang tersedia telah berjalan sesuai dengan kebutuhan yang telah ditetapkan (Putri et al., 2024). Pengujian dilakukan dengan menentukan kondisi atau data uji pada fungsi tertentu, kemudian mengamati respons yang diberikan oleh sistem. Hasil yang diperoleh selanjutnya dibandingkan dengan keluaran yang seharusnya dihasilkan. Melalui proses tersebut, kesalahan pada fungsi, validasi masukan, maupun keluaran sistem dapat diketahui sehingga dapat dilakukan perbaikan terhadap bagian yang belum sesuai (Mintarsih, 2023). Dalam pelaksanaannya, pengujian Black Box dapat dilakukan dengan menyusun test case pada setiap fungsi yang akan diuji. Test case berisi kondisi pengujian, data masukan, hasil yang diharapkan, dan hasil aktual dari sistem. Penyusunan test case dilakukan berdasarkan kebutuhan fungsional sistem sehingga pengujian dapat dilakukan secara terarah dan setiap fungsi penting dapat diperiksa (Mintarsih, 2023). Tahapan pengujian Black Box dalam penelitian ini meliputi:"
            },
            {
              "type": "paragraph",
              "text": "1. Menentukan fungsi yang diuji, yaitu memilih fitur-fitur sistem yang akan diperiksa berdasarkan kebutuhan fungsional."
            },
            {
              "type": "paragraph",
              "text": "2. Menentukan kondisi pengujian, yaitu menetapkan data atau kondisi yang diberikan pada setiap fungsi."
            },
            {
              "type": "paragraph",
              "text": "3. Melaksanakan pengujian, yaitu menjalankan fungsi dengan data yang telah ditentukan dan mengamati respons sistem."
            },
            {
              "type": "paragraph",
              "text": "4. Membandingkan hasil, yaitu mencocokkan hasil aktual dengan hasil yang telah ditetapkan sebagai keluaran yang diharapkan."
            },
            {
              "type": "paragraph",
              "text": "5. Mencatat hasil pengujian, yaitu mendokumentasikan hasil setiap test case untuk mengetahui fungsi yang berhasil maupun yang masih mengalami kesalahan."
            }
          ]
        },
        {
          "id": "bab2-2.7",
          "code": "2.7",
          "title": "Perangkat Lunak dan Alat Pendukung",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Perangkat lunak dan alat pendukung merupakan bagian yang membantu proses perancangan, pembangunan, pengujian, dan penerapan sistem informasi. Setiap perangkat memiliki fungsi yang berbeda, mulai dari penulisan kode program, perancangan antarmuka, pembuatan diagram, pengelolaan basis data, hingga penerapan aplikasi agar dapat diakses melalui jaringan internet. Perangkat lunak dan alat pendukung yang digunakan dalam pembangunan Sistem Informasi MEDIKARA Baiturrahman dijelaskan sebagai berikut."
            },
            {
              "type": "subheading",
              "code": "2.7.1",
              "title": "Visual Studio Code"
            },
            {
              "type": "paragraph",
              "text": "Visual Studio Code merupakan source code editor yang digunakan untuk menulis, mengedit, dan mengelola kode program dalam proses pengembangan perangkat lunak. Visual Studio Code memiliki dukungan terhadap berbagai bahasa pemrograman serta menyediakan fitur tambahan melalui extension sehingga dapat disesuaikan dengan kebutuhan pengembangan aplikasi. Penggunaan Visual Studio Code dalam proses pembangunan aplikasi berbasis perangkat lunak dibahas dalam penelitian (Hidayah et al., 2024)."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.7, Visual Studio Code menyediakan area untuk menulis kode program, panel navigasi berkas, serta beberapa fasilitas pendukung pengembangan perangkat lunak. Antarmukanya memungkinkan pengembang mengelola berkas dan kode dalam satu lingkungan kerja. Visual Studio Code juga mendukung penggunaan extension untuk menambahkan kemampuan tertentu, seperti dukungan bahasa pemrograman, debugging, pengelolaan kode, serta integrasi dengan berbagai alat pengembangan. Fitur tersebut menjadikan Visual Studio Code dapat digunakan untuk berbagai kebutuhan pengembangan perangkat lunak."
            },
            {
              "type": "subheading",
              "code": "2.7.2",
              "title": "Draw.io"
            },
            {
              "type": "paragraph",
              "text": "Draw.io merupakan perangkat lunak yang digunakan untuk membuat diagram dan representasi visual dari suatu sistem. Perangkat ini menyediakan berbagai bentuk, simbol, dan konektor yang dapat digunakan untuk menggambarkan hubungan antarobjek dalam sebuah diagram. Penggunaan Draw.io sebagai perangkat untuk membuat representasi visual dan diagram dibahas dalam penelitian (Marthiawati et al., 2024)."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.8, Draw.io menyediakan area kerja untuk menyusun diagram serta berbagai simbol yang dapat ditempatkan sesuai kebutuhan. Setiap objek dapat dihubungkan menggunakan garis atau konektor sehingga hubungan antarbagian dapat divisualisasikan dengan lebih jelas. Draw.io dapat digunakan untuk membuat berbagai jenis diagram, seperti flowchart, diagram jaringan, diagram UML, serta bentuk pemodelan lainnya. Penggunaan diagram secara visual membantu penyajian struktur dan alur suatu sistem agar lebih mudah dipahami."
            },
            {
              "type": "subheading",
              "code": "2.7.3",
              "title": "Figma"
            },
            {
              "type": "paragraph",
              "text": "Figma merupakan perangkat lunak desain berbasis digital yang digunakan untuk membuat rancangan antarmuka dan prototipe aplikasi. Figma menyediakan fasilitas untuk menyusun elemen antarmuka seperti teks, tombol, warna, gambar, tata letak, serta komponen lainnya. (Okty Dea Pratama & Suwarni, 2022) menggunakan Figma dalam perancangan prototipe User Interface dan User Experience (UI/UX), termasuk untuk menentukan layout, alur kerja, warna, dan fungsi menu."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.9, Figma menyediakan workspace untuk menyusun berbagai elemen visual dalam sebuah rancangan antarmuka. Elemen tersebut dapat diatur berdasarkan ukuran, posisi, warna, tipografi, dan struktur halaman. Figma juga mendukung pembuatan prototype yang memungkinkan hubungan antarhalaman atau komponen divisualisasikan seperti alur penggunaan aplikasi. Dengan demikian, rancangan antarmuka dapat digunakan sebagai gambaran awal sebelum masuk ke tahap implementasi."
            },
            {
              "type": "subheading",
              "code": "2.7.4",
              "title": "Microsoft Edge"
            },
            {
              "type": "paragraph",
              "text": "Microsoft Edge merupakan peramban web yang digunakan untuk mengakses dan menjalankan aplikasi berbasis web. Sebagai peramban, Microsoft Edge berfungsi menerjemahkan dan menampilkan berbagai elemen halaman web sehingga dapat digunakan oleh pengguna. Penelitian mengenai perbandingan kinerja peramban web mencakup Microsoft Edge sebagai salah satu peramban yang diuji berdasarkan penggunaan CPU, RAM, dan GPU (Mohamed & Ismail, 2022)."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.10, Microsoft Edge menyediakan antarmuka untuk membuka halaman web, mengelola tab, melakukan pencarian, serta mengakses berbagai layanan berbasis web. Microsoft Edge juga menyediakan fasilitas pendukung untuk proses pengembangan dan pengujian aplikasi web. Peramban modern dapat digunakan untuk melihat Tampilan aplikasi pada lingkungan pengguna sekaligus memeriksa kompatibilitas dan respons halaman web."
            },
            {
              "type": "subheading",
              "code": "2.7.5",
              "title": "JavaScript"
            },
            {
              "type": "paragraph",
              "text": "JavaScript merupakan bahasa pemrograman yang banyak digunakan dalam pengembangan aplikasi web untuk memberikan kemampuan interaktif pada halaman. JavaScript dapat digunakan untuk mengatur perilaku elemen antarmuka, mengolah data, menjalankan logika program, serta berkomunikasi dengan layanan yang berada di sisi backend. JavaScript juga menjadi salah satu teknologi yang digunakan dalam pengembangan antarmuka berbasis React dan Vite (Rizzi et al., 2025)."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.11, JavaScript digunakan sebagai bahasa pemrograman yang memungkinkan halaman web tidak hanya menampilkan informasi statis, tetapi juga memberikan respons terhadap interaksi pengguna. JavaScript memiliki konsep seperti variabel, fungsi, objek, event, array, dan asynchronous programming. Bahasa ini juga dapat digunakan bersama berbagai library dan framework untuk membangun aplikasi web dengan struktur dan kebutuhan yang berbeda."
            },
            {
              "type": "subheading",
              "code": "2.7.6",
              "title": "ReactJS"
            },
            {
              "type": "paragraph",
              "text": "ReactJS merupakan library JavaScript yang digunakan untuk membangun antarmuka pengguna pada aplikasi web. ReactJS menggunakan pendekatan berbasis komponen sehingga antarmuka dapat dibentuk dari bagian-bagian yang dapat digunakan kembali. Penelitian (Bastian et al., 2023) membahas ReactJS sebagai salah satu teknologi yang digunakan dalam pengembangan aplikasi web interaktif dan membandingkannya dengan VueJS dari aspek kinerja, produktivitas, ekosistem, dan fleksibilitas. ReactJS juga menggunakan konsep Virtual DOM untuk membantu mengelola perubahan Tampilan antarmuka. Ketika terjadi perubahan data atau state, ReactJS melakukan pembaruan pada bagian antarmuka yang diperlukan. Pendekatan tersebut mendukung pembangunan aplikasi web yang bersifat interaktif."
            },
            {
              "type": "subheading",
              "code": "2.7.7",
              "title": "Vite"
            },
            {
              "type": "paragraph",
              "text": "Vite merupakan perangkat pengembangan yang digunakan untuk mendukung proses pembangunan aplikasi web berbasis JavaScript. Vite berperan sebagai build tool dan menyediakan development server yang membantu proses pengembangan aplikasi secara lebih cepat. Penggunaan React Vite dalam pengembangan antarmuka aplikasi web dibahas oleh (Rizzi et al., 2025). Salah satu bagian penting dari Vite adalah development server yang menyediakan proses pemuatan ulang selama pengembangan ketika terjadi perubahan pada kode. Vite juga melakukan proses build untuk menghasilkan berkas aplikasi yang telah dipersiapkan untuk digunakan pada lingkungan produksi."
            },
            {
              "type": "subheading",
              "code": "2.7.8",
              "title": "PostgreSQL"
            },
            {
              "type": "paragraph",
              "text": "PostgreSQL merupakan sistem manajemen basis data relasional atau Relational Database Management System (RDBMS) yang bersifat open source. PostgreSQL digunakan untuk menyimpan, mengelola, dan mengambil data secara terstruktur melalui bahasa SQL. Sebagai sistem basis data relasional, PostgreSQL mengorganisasikan data ke dalam tabel yang memiliki hubungan antarentitas (Trillo-Montero et al., 2023)."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.12, PostgreSQL memiliki identitas visual berupa logo kepala gajah yang menjadi ciri khas sistem basis data tersebut. PostgreSQL mendukung berbagai tipe data, relasi antar tabel, query SQL, indeks, transaksi, serta mekanisme untuk menjaga integritas data. Fitur tersebut memungkinkan PostgreSQL digunakan untuk pengelolaan data pada aplikasi yang membutuhkan penyimpanan data secara terstruktur."
            },
            {
              "type": "subheading",
              "code": "2.7.9",
              "title": "Vercel"
            },
            {
              "type": "paragraph",
              "text": "Vercel merupakan platform berbasis cloud yang digunakan untuk melakukan deployment dan hosting aplikasi web. Platform ini menyediakan fasilitas untuk mempublikasikan aplikasi melalui lingkungan cloud sehingga aplikasi dapat diakses melalui jaringan internet. Penelitian (Sinlae et al., 2024) membahas penggunaan Vercel dalam deployment aplikasi web dengan pendekatan serverless."
            },
            {
              "type": "paragraph",
              "text": "Seperti ditunjukkan pada Gambar 2.13, Vercel menyediakan antarmuka untuk mengelola proyek dan proses deployment aplikasi. Platform ini dapat dihubungkan dengan repository kode sehingga perubahan pada kode dapat digunakan sebagai dasar untuk melakukan deployment. Vercel juga mendukung konsep serverless yang memungkinkan aplikasi web dijalankan tanpa pengelolaan server secara langsung oleh pengembang. Pendekatan tersebut menyederhanakan proses deployment karena pengelolaan infrastruktur dilakukan oleh platform."
            },
            {
              "type": "subheading",
              "code": "2.7.10",
              "title": "Backend/API"
            },
            {
              "type": "paragraph",
              "text": "Backend merupakan bagian dari aplikasi yang menangani proses pengolahan data dan logika aplikasi yang berjalan di sisi server. Sementara itu, Application Programming Interface (API) merupakan mekanisme yang memungkinkan suatu aplikasi atau komponen perangkat lunak saling berkomunikasi dan bertukar data. Dalam aplikasi web, API dapat digunakan sebagai penghubung antara bagian frontend dan backend. Penelitian (Pratama & Farisi, 2025) membahas backend RESTful API sebagai bagian penting dalam pengembangan aplikasi web modern serta melakukan pengujian terhadap kinerja API menggunakan beberapa metode pengujian beban. API dapat menggunakan beberapa metode HTTP seperti GET, POST, PUT, dan DELETE untuk menjalankan operasi terhadap data. Penggunaan API dengan pola REST juga memungkinkan pemisahan antara bagian antarmuka dan bagian pengolahan data sehingga masing-masing bagian dapat dikembangkan secara lebih terstruktur."
            }
          ]
        }
      ]
    },
    {
      "key": "3",
      "label": "Bab 3",
      "romanLabel": "BAB III",
      "title": "Metodologi Pekerjaan",
      "pageRange": "hal. 41–50",
      "summary": "Menjelaskan rencana pelaksanaan kerja praktik secara terstruktur meliputi Work Breakdown Structure (WBS), rincian aktivitas tiap tahap Waterfall dalam Diagram Alur Aktivitas, serta kebutuhan sumber daya manusia, perangkat keras, dan perangkat lunak.",
      "subsections": [
        {
          "id": "bab3-intro",
          "code": "3.0",
          "title": "Pengantar Metodologi Pekerjaan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Dalam pelaksanaan Kerja Praktik ini, metode Waterfall digunakan sebagai pendekatan dalam rancang bangun Sistem Informasi MEDIKARA Baiturrahman berbasis web. Metode Waterfall merupakan metode pengembangan perangkat lunak yang memiliki tahapan pengerjaan secara berurutan, mulai dari analisis kebutuhan, perancangan sistem, implementasi, integrasi dan pengujian, hingga deployment. Metode ini digunakan agar proses pembangunan sistem dapat dilaksanakan secara sistematis dan terstruktur sesuai dengan kebutuhan yang telah diidentifikasi."
            }
          ]
        },
        {
          "id": "bab3-3.1",
          "code": "3.1",
          "title": "Work Breakdown Structure",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Tahapan pekerjaan pembangunan Sistem Informasi MEDIKARA Baiturrahman diuraikan secara terstruktur menggunakan Work Breakdown Structure (WBS) sebagaimana ditunjukkan pada Gambar 3.1. Penyusunan WBS mengacu pada tahapan metode Waterfall yang disesuaikan dengan ruang lingkup pembangunan sistem."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_wbs.png",
              "title": "Work Breakdown Structure (WBS)",
              "caption": "Gambar 3.1 — Struktur Work Breakdown Structure Pembangunan MEDIKARA (hal. 41)"
            },
            {
              "type": "paragraph",
              "text": "Tahapan-tahapan pada Work Breakdown Structure (WBS) sebagaimana ditunjukkan pada Gambar 3.1 dapat diuraikan sebagai berikut."
            },
            {
              "type": "paragraph",
              "text": "1. Analisis Kebutuhan Pada tahap analisis kebutuhan, dilakukan identifikasi permasalahan melalui observasi dan wawancara dengan pihak terkait di Klinik Baiturrahman untuk mengetahui proses pengelolaan administrasi dan logistik nonmedis yang sebelumnya masih menggunakan pencatatan manual melalui buku. Informasi yang diperoleh dianalisis untuk menentukan kebutuhan pengguna, kebutuhan fungsional, kebutuhan nonfungsional, dan kebutuhan data sistem. Pengguna sistem ditetapkan sebagai Admin/Petugas, dengan kebutuhan fungsional meliputi pengelolaan surat masuk dan keluar, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, serta pengaturan sistem. Sementara itu, kebutuhan nonfungsional mencakup kemudahan penggunaan, keamanan akses, kinerja sistem, penyimpanan data, dan akses melalui browser. Selain itu, ditentukan jenis data yang diperlukan serta batasan ruang lingkup sistem agar pembangunan berfokus pada pengelolaan administrasi dan logistik nonmedis. Hasil analisis tersebut menjadi dasar dalam menyusun spesifikasi kebutuhan sebagai acuan pada tahap perancangan Sistem Informasi MEDIKARA Baiturrahman."
            },
            {
              "type": "paragraph",
              "text": "2. Perancangan Sistem Pada tahap perancangan sistem, dilakukan serangkaian aktivitas untuk menerjemahkan kebutuhan yang telah diperoleh pada tahap analisis ke dalam rancangan sistem. Aktivitas diawali dengan pembuatan pemodelan UML yang meliputi Use Case Diagram untuk menggambarkan hubungan pengguna dengan fungsi sistem, Activity Diagram untuk menggambarkan alur aktivitas, Sequence Diagram untuk menggambarkan urutan interaksi, serta Class Diagram untuk menggambarkan struktur kelas sistem. Selanjutnya, perancangan basis data dilakukan menggunakan PostgreSQL dengan menentukan struktur tabel, atribut, dan hubungan antardata yang diperlukan. Selain itu, struktur navigasi disusun untuk menggambarkan susunan menu dan perpindahan halaman dalam sistem. Perancangan dilanjutkan dengan pembuatan desain antarmuka pengguna (UI/UX) menggunakan Figma sebagai gambaran tampilan sistem sebelum diimplementasikan. Seluruh hasil perancangan tersebut digunakan sebagai acuan dalam proses pembangunan Sistem Informasi MEDIKARA."
            },
            {
              "type": "paragraph",
              "text": "3. Implementasi Pada tahap implementasi, dilakukan serangkaian aktivitas pembangunan sistem berdasarkan rancangan yang telah disusun sebelumnya. Aktivitas diawali dengan implementasi frontend menggunakan ReactJS dan Vite untuk membangun tampilan halaman serta interaksi pengguna. Selanjutnya, implementasi Backend/API dilakukan untuk menangani proses pengolahan dan pertukaran data antara frontend dengan basis data. Penerapan basis data menggunakan PostgreSQL dilakukan untuk mendukung penyimpanan dan pengelolaan data sistem. Setelah komponen utama dibangun, implementasi dilanjutkan dengan pembuatan fitur-fitur MEDIKARA yang meliputi pengelolaan persuratan, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, serta pengaturan sistem. Seluruh hasil implementasi tersebut kemudian dipersiapkan untuk diintegrasikan dan diuji pada tahap berikutnya."
            },
            {
              "type": "paragraph",
              "text": "4. Integrasi dan Pengujian Pada tahap integrasi dan pengujian, dilakukan serangkaian aktivitas untuk memastikan seluruh komponen sistem dapat terhubung dan berfungsi sesuai dengan kebutuhan. Aktivitas diawali dengan mengintegrasikan frontend, Backend/API, dan basis data PostgreSQL agar proses pengolahan serta penyimpanan data dapat berjalan secara terpadu. Setelah proses integrasi selesai, skenario pengujian disusun berdasarkan fungsi-fungsi yang tersedia dalam sistem. Pengujian dilakukan menggunakan metode Black Box Testing dengan memeriksa kesesuaian antara hasil aktual dan hasil yang diharapkan pada setiap skenario. Hasil pengujian kemudian dievaluasi untuk mengidentifikasi kesalahan atau ketidaksesuaian fungsi. Apabila ditemukan permasalahan, dilakukan perbaikan terhadap bagian sistem yang belum sesuai dan dilanjutkan dengan pengujian ulang untuk memastikan hasil perbaikan telah berjalan sebagaimana mestinya. Seluruh aktivitas tersebut bertujuan untuk memastikan sistem telah berfungsi sesuai dengan kebutuhan sebelum diterapkan."
            },
            {
              "type": "paragraph",
              "text": "5. Deployment Pada tahap deployment, dilakukan serangkaian aktivitas untuk menerapkan sistem yang telah melalui proses implementasi, integrasi, dan pengujian. Aktivitas diawali dengan menyiapkan aplikasi untuk diterapkan pada lingkungan web menggunakan platform Vercel. Setelah proses penerapan selesai, dilakukan pemeriksaan terhadap akses aplikasi dan fungsi-fungsi sistem untuk memastikan aplikasi dapat berjalan dengan baik pada lingkungan deployment. Hasil dari tahap ini berupa Sistem Informasi MEDIKARA Baiturrahman yang telah diterapkan dan siap digunakan sesuai dengan ruang lingkup pekerjaan Kerja Praktik."
            }
          ]
        },
        {
          "id": "bab3-3.2",
          "code": "3.2",
          "title": "Diagram Alur Aktivitas",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Berikut adalah rincian urutan aktivitas dan estimasi durasi pekerjaan yang disusun berdasarkan Work Breakdown Structure (WBS) pada Gambar 3.1."
            },
            {
              "type": "paragraph",
              "text": "Keterangan:"
            },
            {
              "type": "paragraph",
              "text": "1. M1 = Menyelesaikan tahapan analisis kebutuhan."
            },
            {
              "type": "paragraph",
              "text": "2. M2 = Menyelesaikan tahapan perancangan sistem."
            },
            {
              "type": "paragraph",
              "text": "3. M3 = Menyelesaikan tahapan implementasi, integrasi, dan pengujian."
            },
            {
              "type": "paragraph",
              "text": "4. M4 = Menyelesaikan tahapan deployment."
            },
            {
              "type": "paragraph",
              "text": "Diagram alur aktivitas pada Gambar 3.2 menyajikan urutan pekerjaan pembangunan Sistem Informasi MEDIKARA Baiturrahman secara kronologis, mulai dari analisis kebutuhan hingga deployment. Setiap aktivitas saling berkaitan, di mana keluaran dari satu aktivitas menjadi masukan bagi aktivitas berikutnya. Urutan pekerjaan tersebut disusun berdasarkan tahapan metode Waterfall. Untuk memberikan penjelasan lebih terperinci, Tabel 3.1 merinci setiap aktivitas berdasarkan masukan, proses, dan keluaran yang dihasilkan."
            },
            {
              "type": "table",
              "title": "Tabel 3.1 — Detail Aktivitas",
              "headers": [
                "No.",
                "Aktivitas",
                "Masukan",
                "Proses",
                "Keluaran"
              ],
              "rows": [
                [
                  "1",
                  "Identifikasi Masalah",
                  "Informasi awal proses administrasi logistik nonmedis",
                  "Mengidentifikasi permasalahan dan dalam pencatatan pengelolaan data lingkungan Baiturrahman.",
                  "Daftar permasalahan proses dan di"
                ],
                [
                  "2",
                  "Observasi dan Wawancara",
                  "Daftar permasalahan dan informasi awal",
                  "Melakukan pengamatan wawancara dengan pihak terkait untuk mengetahui proses kerja yang sedang berjalan.",
                  "Informasi dan proses bisnis"
                ],
                [
                  "3",
                  "Identifikasi Kebutuhan Pengguna",
                  "Informasi proses bisnis",
                  "Mengidentifikasi kebutuhan pengguna berdasarkan permasalahan dan proses kerja yang berjalan.",
                  "Daftar kebutuhan pengguna"
                ],
                [
                  "4",
                  "Identifikasi Kebutuhan Data dan Fitur",
                  "Kebutuhan pengguna dan informasi proses bisnis",
                  "Mengidentifikasi kebutuhan serta fitur diperlukan mendukung proses administrasi pengelolaan logistik nonmedis.",
                  "Daftar data kebutuhan data yang dan fitur untuk dan"
                ],
                [
                  "5",
                  "Spesifikasi Kebutuhan Sistem",
                  "Daftar kebutuhan pengguna, data, dan fitur",
                  "Menyusun spesifikasi kebutuhan fungsional dan nonfungsional sebagai dasar perancangan sistem.",
                  "Dokumen spesifikasi kebutuhan sistem"
                ],
                [
                  "6",
                  "Perancangan UML",
                  "Spesifikasi kebutuhan sistem",
                  "Membuat diagram UML, meliputi Use UML Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram sesuai kebutuhan sistem.",
                  "Rancangan"
                ],
                [
                  "7",
                  "Perancangan Basis Data PostgreSQL",
                  "Spesifikasi kebutuhan data dan sistem",
                  "Menentukan struktur tabel, atribut, relasi, dan penyimpanan data menggunakan PostgreSQL.",
                  "Rancangan basis data"
                ],
                [
                  "8",
                  "Desain UI/UX",
                  "Kebutuhan pengguna dan rancangan sistem",
                  "Merancang tampilan antarmuka, navigasi, dan pengalaman pengguna sesuai kebutuhan sistem.",
                  "Desain antarmuka UI/UX"
                ],
                [
                  "9",
                  "Implementasi Frontend (ReactJS/Vite)",
                  "Desain UI/UX dan rancangan sistem",
                  "Membangun halaman, komponen visual, navigasi, dan interaksi pengguna menggunakan ReactJS dan Vite.",
                  "Komponen frontend"
                ],
                [
                  "10",
                  "Implementasi Backend/API",
                  "Spesifikasi kebutuhan sistem dan rancangan proses bisnis",
                  "Mengembangkan layanan backend dan API untuk menangani logika bisnis serta komunikasi antara frontend dan basis data.",
                  "Backend dan API"
                ],
                [
                  "11",
                  "Implementasi Basis Data PostgreSQL",
                  "Rancangan basis data",
                  "Membuat basis data, tabel, relasi, dan mekanisme penyimpanan data menggunakan PostgreSQL.",
                  "Basis data yang diterapkan"
                ],
                [
                  "12",
                  "Implementasi Fitur MEDIKARA",
                  "Kebutuhan sistem, frontend, backend/API, dan basis data",
                  "Mengembangkan fitur-fitur MEDIKARA sesuai kebutuhan pengelolaan administrasi dan logistik nonmedis.",
                  "Fitur sistem MEDIKARA"
                ],
                [
                  "13",
                  "Integrasi Frontend, API, dan Basis Data",
                  "Komponen frontend, backend/API, dan basis data",
                  "Menghubungkan seluruh komponen sistem agar proses pengolahan, pengiriman, dan penyimpanan data berjalan secara terpadu.",
                  "Sistem terintegrasi"
                ],
                [
                  "14",
                  "Penyusunan Skenario Pengujian",
                  "Spesifikasi kebutuhan dan fungsi sistem",
                  "Menentukan skenario pengujian, data masukan, hasil yang diharapkan, dan kriteria keberhasilan setiap fungsi.",
                  "Skenario pengujian"
                ],
                [
                  "15",
                  "Black Box Testing",
                  "Sistem terintegrasi dan skenario pengujian",
                  "Menguji fungsi sistem berdasarkan masukan dan keluaran tanpa memeriksa struktur kode program secara langsung.",
                  "Hasil pengujian"
                ],
                [
                  "16",
                  "Evaluasi Hasil Pengujian",
                  "Hasil Black Box Testing",
                  "Membandingkan hasil aktual dengan hasil yang diharapkan untuk menemukan ketidaksesuaian fungsi.",
                  "Daftar evaluasi dan ketidaksesuaian"
                ],
                [
                  "17",
                  "Perbaikan dan Pengujian Ulang",
                  "Hasil evaluasi dan daftar fungsi ketidaksesuaian sesuai yang",
                  "Memperbaiki Sistem yang belum telah dan dan hasil melakukan pengujian pengujian ulang terhadap bagian diperbaiki.",
                  "yang diperbaiki ulang"
                ],
                [
                  "18",
                  "Penerapan Aplikasi melalui Vercel",
                  "Sistem yang telah diuji dan diperbaiki Vercel dapat",
                  "Melakukan Aplikasi deployment telah aplikasi melalui agar sistem diakses pada lingkungan penerapan.",
                  "yang diterapkan"
                ],
                [
                  "19",
                  "Pemeriksaan Akses dan Fungsi",
                  "Aplikasi yang telah diterapkan utama sesuai",
                  "Memeriksa akses Hasil aplikasi dan pemeriksaan memastikan fungsi akhir berjalan kebutuhan.",
                  ""
                ],
                [
                  "20",
                  "Sistem Siap Digunakan",
                  "Aplikasi yang telah diterapkan dapat dan diperiksa",
                  "Memastikan sistem Sistem diakses dan informasi digunakan sesuai MEDIKARA kebutuhan Baiturrahman pengguna. siap",
                  "digunakan"
                ]
              ]
            }
          ]
        },
        {
          "id": "bab3-3.3",
          "code": "3.3",
          "title": "Sumber Daya Pekerjaan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Pelaksanaan Rancang Bangun Sistem MEDIKARA Baiturrahman Berbasis Web untuk Pengelolaan Administrasi dan Logistik Non-Medis di Klinik Baiturrahman Garut didukung oleh sumber daya manusia serta pemanfaatan perangkat keras dan perangkat lunak. Sumber daya tersebut digunakan untuk menunjang setiap aktivitas pekerjaan, mulai dari analisis kebutuhan hingga penerapan sistem. Rincian sumber daya manusia dan perangkat yang digunakan dalam setiap aktivitas disajikan pada Tabel 3.2."
            },
            {
              "type": "table",
              "title": "Tabel 3.2 — Sumber Daya Pekerjaan",
              "headers": [
                "No.",
                "Aktivitas",
                "Manusia",
                "Perangkat Lunak / Tools"
              ],
              "rows": [
                [
                  "1",
                  "Identifikasi Masalah",
                  "Ai Sena Marlina, Allisa Nurgandini, Nanang Alamsyah, S.T.",
                  "Microsoft Word, Google Docs"
                ],
                [
                  "2",
                  "Observasi dan Wawancara",
                  "Ai Sena Marlina, Allisa Nurgandini, Nanang Alamsyah, S.T.",
                  "Microsoft Word, Google Docs"
                ],
                [
                  "3",
                  "Identifikasi Kebutuhan Pengguna",
                  "Ai Sena Marlina, Allisa Nurgandini, Nanang Alamsyah, S.T.",
                  "Microsoft Word, Google Docs"
                ],
                [
                  "4",
                  "Identifikasi Kebutuhan Data dan Fitur",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Microsoft Word, Google Docs"
                ],
                [
                  "5",
                  "Spesifikasi Kebutuhan Sistem",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Microsoft Word, Google Docs"
                ],
                [
                  "6",
                  "Perancangan UML",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Draw.io"
                ],
                [
                  "7",
                  "Perancangan Basis Data PostgreSQL",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "PostgreSQL, Draw.io"
                ],
                [
                  "8",
                  "Desain UI/UX",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Figma"
                ],
                [
                  "9",
                  "Implementasi Frontend (ReactJS/Vite)",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Visual Studio Code, JavaScript, ReactJS, Vite"
                ],
                [
                  "10",
                  "Implementasi Backend/API",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Visual Studio Code, teknologi backend/API yang digunakan"
                ],
                [
                  "11",
                  "Implementasi Basis Data PostgreSQL",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "PostgreSQL, Visual Studio Code"
                ],
                [
                  "12",
                  "Implementasi Fitur MEDIKARA",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Visual Studio Code, ReactJS, Vite, Backend/API, PostgreSQL"
                ],
                [
                  "13",
                  "Integrasi Frontend, API, dan Basis Data",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Visual Studio Code, Git, PostgreSQL"
                ],
                [
                  "14",
                  "Penyusunan Skenario Pengujian",
                  "Ai Sena Marlina, Allisa Nurgandini",
                  "Microsoft Word, Google Docs, Microsoft Edge"
                ],
                [
                  "15",
                  "Black Box Testing Ai",
                  "Sena Marlina, Allisa Nurgandini",
                  "Microsoft Edge, Sistem Informasi MEDIKARA Baiturrahman"
                ],
                [
                  "16",
                  "Evaluasi Hasil Ai Pengujian",
                  "Sena Marlina, Allisa Nurgandini, Nanang Alamsyah, S.T.",
                  "Microsoft Word, Google Docs, Microsoft Edge"
                ],
                [
                  "17",
                  "Perbaikan dan Ai Pengujian Ulang",
                  "Sena Marlina, Allisa Nurgandini",
                  "Visual Studio Code, Microsoft Edge, Sistem Informasi MEDIKARA Baiturrahman"
                ],
                [
                  "18",
                  "Deployment Ai melalui Vercel",
                  "Sena Marlina, Allisa Nurgandini",
                  "Vercel, Microsoft Edge"
                ],
                [
                  "19",
                  "Pemeriksaan Akses Ai dan Fungsi",
                  "Sena Marlina, Allisa Nurgandini",
                  "Microsoft Edge, Sistem Informasi MEDIKARA Baiturrahman"
                ],
                [
                  "20",
                  "Pemeriksaan Akhir Ai dan Kesiapan Sistem",
                  "Sena Marlina, Allisa Nurgandini",
                  "Vercel, Microsoft Edge, Sistem Informasi MEDIKARA Baiturrahman"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "key": "4",
      "label": "Bab 4",
      "romanLabel": "BAB IV",
      "title": "Hasil dan Pembahasan",
      "pageRange": "hal. 51–102",
      "summary": "Membahas hasil nyata pelaksanaan lima tahap Waterfall: analisis kebutuhan (16 kebutuhan fungsional & 7 nonfungsional), perancangan UML dan basis data PostgreSQL, implementasi frontend React + Backend API, pengujian 71 skenario Black Box hingga 100% PASS, serta deployment produksi di Vercel.",
      "subsections": [
        {
          "id": "bab4-intro",
          "code": "4.0",
          "title": "Pengantar Hasil dan Pembahasan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Bab ini membahas hasil pelaksanaan pembangunan Sistem Informasi MEDIKARA Baiturrahman berbasis web untuk pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut. Pembahasan disusun berdasarkan tahapan metode Waterfall yang telah dijelaskan pada Bab III, meliputi analisis kebutuhan, perancangan sistem, implementasi, integrasi dan pengujian, serta deployment. Pada tahap perancangan, sistem dimodelkan menggunakan pendekatan berorientasi objek dengan Unified Modeling Language (UML), yang meliputi Use Case Diagram, Activity Diagram, Sequence Diagram, dan Class Diagram. Penggunaan diagram UML tersebut bertujuan untuk menggambarkan kebutuhan dan rancangan sistem dari sudut pandang berorientasi objek serta menjadi dasar dalam proses implementasi sistem (Gould, 2016)."
            }
          ]
        },
        {
          "id": "bab4-4.1",
          "code": "4.1",
          "title": "Analisis Kebutuhan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Analisis kebutuhan merupakan tahap awal dalam pembangunan Sistem Informasi MEDIKARA Baiturrahman. Tahap ini dilakukan untuk mengetahui proses pengelolaan administrasi dan logistik non-medis yang berjalan di Klinik Baiturrahman serta mengidentifikasi permasalahan dan kebutuhan sistem yang akan dibangun. Kegiatan analisis kebutuhan meliputi identifikasi masalah, observasi dan wawancara, identifikasi kebutuhan pengguna, serta identifikasi kebutuhan data dan fitur. Hasil dari tahap ini digunakan untuk menentukan ruang lingkup sistem dan menyusun spesifikasi kebutuhan fungsional maupun nonfungsional sebagai dasar dalam proses perancangan."
            },
            {
              "type": "subheading",
              "code": "4.1.1",
              "title": "Identifikasi Masalah"
            },
            {
              "type": "paragraph",
              "text": "Identifikasi masalah dilakukan untuk mengetahui kendala dalam proses pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman. Berdasarkan kondisi awal, pencatatan masih dilakukan menggunakan buku, baik untuk pengelolaan surat masuk dan surat keluar, dokumen, sertifikat dan piagam, barang gudang, maupun aset dan inventaris. Proses pencatatan tersebut menjadi dasar perlunya pembangunan sistem informasi berbasis web yang dapat membantu pengelolaan data administrasi dan logistik non-medis secara digital dan terpusat."
            },
            {
              "type": "subheading",
              "code": "4.1.2",
              "title": "Observasi dan Wawancara"
            },
            {
              "type": "paragraph",
              "text": "Observasi dilakukan dengan mengamati secara langsung proses pencatatan dan pengelolaan administrasi serta logistik non-medis di Klinik Baiturrahman. Selain itu, wawancara dilakukan dengan pihak terkait, termasuk pembimbing lapangan, untuk memperoleh informasi mengenai alur kerja, kendala, dan kebutuhan sistem. Berdasarkan kegiatan tersebut, diperoleh gambaran mengenai proses pengelolaan data yang masih dilakukan secara manual. Dokumentasi kondisi pencatatan sebelum pembangunan sistem ditampilkan pada Gambar 4.1"
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_pencatatan_manual.jpg",
              "title": "Dokumentasi Pencatatan Manual Klinik",
              "caption": "Gambar 4.1 — Kondisi pencatatan administrasi dan logistik non-medis sebelum sistem dibangun (hal. 52)"
            },
            {
              "type": "paragraph",
              "text": "medis sebelum diterapkannya Sistem Informasi MEDIKARA Baiturrahman. Dokumentasi tersebut digunakan sebagai bahan pendukung dalam menentukan kebutuhan sistem."
            },
            {
              "type": "subheading",
              "code": "4.1.3",
              "title": "Identifikasi Kebutuhan Pengguna Sistem"
            },
            {
              "type": "paragraph",
              "text": "Identifikasi kebutuhan pengguna dilakukan untuk mengetahui fungsi yang diperlukan dalam mendukung pekerjaan pengelolaan administrasi dan logistik non- medis. Berdasarkan ruang lingkup sistem, MEDIKARA ditujukan kepada satu jenis pengguna, yaitu Admin/Petugas."
            },
            {
              "type": "paragraph",
              "text": "Admin/Petugas memiliki kebutuhan untuk mengakses sistem, melihat informasi pada dashboard, mengelola data administrasi dan logistik, serta melihat laporan berdasarkan data yang tersedia. Rincian kebutuhan pengguna disajikan pada Tabel 4.1."
            },
            {
              "type": "table",
              "title": "Tabel 4.1 — Kebutuhan Pengguna Sistem",
              "headers": [
                "No.",
                "Pengguna",
                "Kebutuhan"
              ],
              "rows": [
                [
                  "1",
                  "Admin/Petugas",
                  "Melakukan login untuk mengakses sistem."
                ],
                [
                  "2",
                  "Admin/Petugas",
                  "Melihat ringkasan informasi pada halaman dashboard."
                ],
                [
                  "3",
                  "Admin/Petugas",
                  "Mengelola data surat masuk dan surat keluar."
                ],
                [
                  "4",
                  "Admin/Petugas",
                  "Mengelola data sertifikat dan piagam."
                ],
                [
                  "5",
                  "Admin/Petugas",
                  "Menyimpan dan mengelola arsip digital."
                ],
                [
                  "6",
                  "Admin/Petugas",
                  "Mengelola data barang dan persediaan gudang umum."
                ],
                [
                  "7",
                  "Admin/Petugas",
                  "Mengelola data aset, inventaris, kondisi, dan relokasi aset."
                ],
                [
                  "8",
                  "Admin/Petugas",
                  "Mengakses laporan berdasarkan data yang tersedia."
                ],
                [
                  "9",
                  "Admin/Petugas",
                  "Mengelola pengaturan sistem sesuai hak akses yang diberikan."
                ],
                [
                  "10",
                  "Admin/Petugas",
                  "Melakukan logout setelah selesai menggunakan aplikasi."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan Tabel 4.1, kebutuhan pengguna berfokus pada kemudahan pengelolaan data administrasi dan logistik non-medis melalui satu aplikasi. Kebutuhan tersebut menjadi dasar dalam menentukan fungsi yang akan dibangun pada setiap modul MEDIKARA Baiturrahman."
            },
            {
              "type": "subheading",
              "code": "4.1.4",
              "title": "Identifikasi Kebutuhan Data dan Fitur"
            },
            {
              "type": "paragraph",
              "text": "Identifikasi kebutuhan data dan fitur dilakukan untuk menentukan jenis data yang akan dikelola serta fitur yang diperlukan dalam sistem. Data yang dikelola meliputi data surat masuk, surat keluar, sertifikat dan piagam, arsip digital, barang gudang, serta aset dan inventaris."
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan kebutuhan tersebut, sistem dirancang untuk menyediakan fitur pencatatan, pengelolaan, penyimpanan, pemantauan, dan penyajian informasi. Hasil identifikasi permasalahan beserta solusi yang diusulkan ditampilkan pada Tabel 4.2."
            },
            {
              "type": "table",
              "title": "Tabel 4.2 — Analisis Permasalahan dan Solusi yang Diusulkan",
              "headers": [
                "No.",
                "Aspek",
                "Kondisi Awal",
                "Solusi yang Diusulkan"
              ],
              "rows": [
                [
                  "1",
                  "Pencatatan administrasi",
                  "Pencatatan masih menggunakan buku.",
                  "Membangun sistem pencatatan administrasi secara digital."
                ],
                [
                  "2",
                  "Pengelolaan surat",
                  "Data surat masuk dan keluar dicatat secara manual.",
                  "Menyediakan fitur pengelolaan surat masuk dan surat keluar."
                ],
                [
                  "3",
                  "Penyimpanan dokumen",
                  "Dokumen administrasi memerlukan pengelolaan tersendiri.",
                  "Menyediakan fitur arsip digital."
                ],
                [
                  "4",
                  "Sertifikat dan piagam",
                  "Data sertifikat dan piagam perlu dicatat dan dikelola.",
                  "Menyediakan fitur pengelolaan sertifikat dan piagam."
                ],
                [
                  "5",
                  "Persediaan barang",
                  "Data barang dan persediaan perlu dicatat serta dipantau.",
                  "Menyediakan fitur pengelolaan barang, stok, peminjaman, dan pengembalian."
                ],
                [
                  "6",
                  "Aset dan inventaris",
                  "Data aset perlu dikelola berdasarkan kondisi dan lokasi barang.",
                  "Menyediakan fitur pendataan kondisi dan relokasi aset."
                ],
                [
                  "7",
                  "Penyajian informasi",
                  "Data administrasi dan logistik perlu disajikan dalam bentuk rekapitulasi.",
                  "Menyediakan dashboard dan laporan berdasarkan data yang dikelola."
                ]
              ]
            },
            {
              "type": "subheading",
              "code": "4.1.5",
              "title": "Spesifikasi Kebutuhan Sistem"
            },
            {
              "type": "paragraph",
              "text": "Spesifikasi kebutuhan sistem disusun berdasarkan hasil identifikasi masalah, observasi, wawancara, serta kebutuhan pengguna dan fitur. Spesifikasi ini terdiri atas kebutuhan fungsional dan nonfungsional yang menjadi acuan dalam proses perancangan, implementasi, dan pengujian sistem."
            },
            {
              "type": "paragraph",
              "text": "1. Analisis Kebutuhan Fungsional Kebutuhan fungsional menjelaskan fungsi yang harus tersedia pada Sistem Informasi MEDIKARA Baiturrahman untuk mendukung pengelolaan administrasi dan logistik non-medis. Rincian kebutuhan fungsional ditampilkan pada Tabel 4.3."
            },
            {
              "type": "table",
              "title": "Tabel 4.3 — Kebutuhan Fungsional Sistem Informasi MEDIKARA Baiturrahman",
              "headers": [
                "Kode",
                "Modul",
                "Kebutuhan Fungsional"
              ],
              "rows": [
                [
                  "KF01",
                  "Login",
                  "Sistem menyediakan halaman login untuk mengakses aplikasi."
                ],
                [
                  "KF02",
                  "Dashboard",
                  "Sistem menampilkan ringkasan informasi administrasi dan aset yang tersedia."
                ],
                [
                  "KF03",
                  "Surat Masuk",
                  "Sistem menyediakan pengelolaan data surat masuk."
                ],
                [
                  "KF04",
                  "Surat Keluar",
                  "Sistem menyediakan pengelolaan data surat keluar."
                ],
                [
                  "KF05",
                  "Penomoran Surat",
                  "Sistem menyediakan penomoran surat sesuai format yang dikonfigurasi, apabila fitur otomatis telah diterapkan."
                ],
                [
                  "KF06",
                  "Sertifikat dan Piagam",
                  "Sistem menyediakan pengelolaan data sertifikat dan piagam."
                ],
                [
                  "KF07",
                  "Arsip Digital",
                  "Sistem menyediakan penyimpanan dan pengelolaan dokumen elektronik sesuai format yang didukung."
                ],
                [
                  "KF08",
                  "Inventaris Barang",
                  "Sistem menyediakan pencatatan dan pengelolaan data barang gudang."
                ],
                [
                  "KF09",
                  "Permintaan Keluar",
                  "Sistem menyediakan pencatatan permintaan barang keluar dari gudang."
                ],
                [
                  "KF10",
                  "Master Data Aset",
                  "Sistem menyediakan pengelolaan data referensi yang digunakan dalam pendataan aset."
                ],
                [
                  "KF11",
                  "Data Aset dan Inventaris",
                  "Sistem menyediakan pencatatan dan pengelolaan informasi aset serta inventaris."
                ],
                [
                  "KF12",
                  "Relokasi Aset",
                  "Sistem menyediakan pencatatan perpindahan aset antar lokasi."
                ],
                [
                  "KF13",
                  "Laporan Rekap Sistem Aset",
                  "menyajikan rekapitulasi data aset yang telah tercatat."
                ],
                [
                  "KF14",
                  "Laporan Bulanan",
                  "Sistem menyediakan penyajian informasi administrasi berdasarkan periode bulanan sesuai data yang tersedia."
                ],
                [
                  "KF15",
                  "Pengaturan Sistem",
                  "Sistem menyediakan pengelolaan konfigurasi yang tersedia dalam aplikasi."
                ],
                [
                  "KF16",
                  "Keluar",
                  "Sistem menyediakan fungsi untuk mengakhiri sesi pengguna."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "2. Analisis Kebutuhan Nonfungsional Kebutuhan nonfungsional menjelaskan karakteristik pendukung sistem yang berkaitan dengan kemudahan penggunaan, kompatibilitas, responsivitas, pengelolaan data, keamanan, pemeliharaan, dan ketersediaan aplikasi. Rincian kebutuhan nonfungsional ditampilkan pada Tabel 4.4."
            },
            {
              "type": "table",
              "title": "Tabel 4.4 — Kebutuhan Nonfungsional Sistem Informasi MEDIKARA Baiturrahman",
              "headers": [
                "No.",
                "Aspek",
                "Kebutuhan"
              ],
              "rows": [
                [
                  "1",
                  "Kemudahan penggunaan",
                  "Antarmuka disusun berdasarkan modul agar pengguna dapat menemukan fungsi yang diperlukan."
                ],
                [
                  "2",
                  "Kompatibilitas",
                  "Aplikasi dapat diakses melalui browser yang mendukung teknologi web yang digunakan."
                ],
                [
                  "3",
                  "Responsivitas",
                  "Tampilan menyesuaikan ukuran layar perangkat sesuai implementasi antarmuka."
                ],
                [
                  "4",
                  "Pengelolaan data",
                  "Data dikelola melalui backend/API dan disimpan pada PostgreSQL sesuai rancangan sistem."
                ],
                [
                  "5",
                  "Keamanan akses",
                  "Aplikasi menyediakan mekanisme autentikasi dan pengendalian akses sesuai implementasi yang digunakan."
                ],
                [
                  "6",
                  "Pemeliharaan",
                  "Struktur aplikasi dan basis data disusun agar perubahan serta perbaikan dapat dilakukan secara terorganisasi."
                ],
                [
                  "7",
                  "Ketersediaan aplikasi",
                  "Aplikasi ditempatkan pada lingkungan deployment yang digunakan untuk mengakses sistem melalui web."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil spesifikasi kebutuhan tersebut, diperoleh gambaran mengenai fungsi dan karakteristik sistem yang akan dibangun. Seluruh kebutuhan tersebut selanjutnya digunakan sebagai dasar dalam tahap perancangan Sistem Informasi MEDIKARA Baiturrahman."
            }
          ]
        },
        {
          "id": "bab4-4.2",
          "code": "4.2",
          "title": "Perancangan Sistem",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Perancangan Sistem Informasi MEDIKARA Baiturrahman dilakukan untuk menentukan alur kerja fitur, hubungan antarbagian sistem, serta tampilan yang digunakan oleh Admin/Petugas. Rancangan disusun berdasarkan kebutuhan pengelolaan administrasi dan logistik non-medis yang telah diidentifikasi pada tahap analisis. Perancangan mencakup Use Case Diagram, Activity Diagram, Sequence Diagram, Class Diagram, rancangan antarmuka, dan struktur penyimpanan data. Setiap rancangan digunakan sebagai acuan dalam membangun fitur MEDIKARA Baiturrahman, mulai dari proses login, pengelolaan surat dan arsip, pendataan barang dan aset, hingga penyajian laporan serta penyimpanan data melalui backend/API dan PostgreSQL."
            },
            {
              "type": "subheading",
              "code": "4.2.1",
              "title": "Use Case Diagram"
            },
            {
              "type": "paragraph",
              "text": "Use Case Diagram digunakan untuk menggambarkan hubungan antara aktor dan fungsi-fungsi yang tersedia di dalam sistem. Gambar 4.2 menunjukkan Use Case Diagram Sistem Informasi MEDIKARA Baiturrahman."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_usecase.png",
              "title": "Use Case Diagram MEDIKARA",
              "caption": "Gambar 4.2 — Use Case Diagram Sistem Informasi MEDIKARA Baiturrahman (hal. 57)"
            },
            {
              "type": "paragraph",
              "text": "Skenario Use Case disusun untuk menjelaskan urutan interaksi antara aktor Admin/Petugas dengan Sistem Informasi MEDIKARA Baiturrahman dalam menjalankan setiap fungsi yang tersedia. Setiap skenario menggambarkan aktivitas yang dilakukan oleh aktor serta respons yang diberikan oleh sistem, baik dalam kondisi normal maupun alternatif. Penyusunan skenario ini mengacu pada 15 use case yang telah digambarkan pada Gambar 4.2. Skenario disajikan dalam bentuk tabel yang terdiri atas dua kolom, yaitu Aktor dan Sistem. Adapun rincian skenario use case Sistem Informasi MEDIKARA Baiturrahman disajikan pada Tabel 4.5 sampai dengan Tabel 4.19."
            },
            {
              "type": "table",
              "title": "Tabel 4.5 — Skenario Use Case Login",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka halaman login.",
                  ""
                ],
                [
                  "",
                  "2. Sistem menampilkan halaman login."
                ],
                [
                  "3. Admin/Petugas memasukkan username dan password.",
                  ""
                ],
                [
                  "4. Admin/Petugas menekan tombol Login.",
                  ""
                ],
                [
                  "password.",
                  "5. Sistem memvalidasi username dan"
                ],
                [
                  "Admin/Petugas ke halaman Dashboard.",
                  "6. Jika kredensial valid, sistem mengarahkan"
                ],
                [
                  "Skenario Alternatif",
                  ""
                ],
                [
                  "3a. Admin/Petugas memasukkan username atau password yang salah.",
                  ""
                ],
                [
                  "username atau password salah.",
                  "4a. Sistem menampilkan pesan bahwa"
                ],
                [
                  "login agar Admin/Petugas dapat memasukkan kembali data login.",
                  "5a. Sistem tetap menampilkan halaman"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.6 — Skenario Use Case Dashboard",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Dashboard.",
                  ""
                ],
                [
                  "modul yang tersedia.",
                  "2. Sistem mengambil data ringkasan dari"
                ],
                [
                  "administrasi dan logistik nonmedis.",
                  "3. Sistem menampilkan informasi ringkasan"
                ],
                [
                  "4. Admin/Petugas melihat informasi pada Dashboard.",
                  ""
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.7 — Skenario Use Case Kelola Surat Masuk",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Surat Masuk.",
                  ""
                ],
                [
                  "surat masuk.",
                  "2. Sistem menampilkan daftar"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Surat Masuk.",
                  ""
                ],
                [
                  "penambahan surat masuk.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi data surat masuk dan mengunggah lampiran jika diperlukan.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan data surat masuk.",
                  ""
                ],
                [
                  "menyimpan data surat masuk.",
                  "7. Sistem memvalidasi dan"
                ],
                [
                  "surat masuk yang telah tersimpan.",
                  "8. Sistem menampilkan data"
                ],
                [
                  "3a. Admin/Petugas memilih data surat masuk untuk melihat detail.",
                  ""
                ],
                [
                  "surat masuk.",
                  "4a. Sistem menampilkan detail"
                ],
                [
                  "3b. Admin/Petugas memilih data surat masuk untuk diedit.",
                  ""
                ],
                [
                  "formulir perubahan data surat masuk.",
                  "4b. Sistem menampilkan"
                ],
                [
                  "5b. Admin/Petugas mengubah data dan menyimpan perubahan.",
                  ""
                ],
                [
                  "surat masuk.",
                  "6b. Sistem memperbarui data"
                ],
                [
                  "3c. Admin/Petugas memilih data surat masuk untuk dihapus.",
                  ""
                ],
                [
                  "konfirmasi penghapusan.",
                  "4c. Sistem menampilkan"
                ],
                [
                  "5c. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "masuk.",
                  "6c. Sistem menghapus data surat"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.8 — Skenario Use Case Kelola Surat Keluar",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Surat Keluar.",
                  ""
                ],
                [
                  "",
                  "2. Sistem menampilkan daftar surat keluar."
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Surat Keluar.",
                  ""
                ],
                [
                  "penambahan surat keluar.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi data surat keluar.",
                  ""
                ],
                [
                  "otomatis.",
                  "6. Sistem menghasilkan nomor surat secara"
                ],
                [
                  "7. Admin/Petugas menyimpan data surat keluar.",
                  ""
                ],
                [
                  "data surat keluar.",
                  "8. Sistem memvalidasi dan menyimpan"
                ],
                [
                  "yang telah disimpan.",
                  "9. Sistem menampilkan data email keluar"
                ],
                [
                  "3a. Admin/Petugas memilih data surat keluar untuk melihat detail.",
                  ""
                ],
                [
                  "keluar.",
                  "4a. Sistem menampilkan detail surat"
                ],
                [
                  "3b. Admin/Petugas memilih data surat keluar untuk diunduh.",
                  ""
                ],
                [
                  "keluar untuk diunduh.",
                  "4b. Sistem menyediakan dokumen surat"
                ],
                [
                  "3c. Admin/Petugas memilih data surat keluar untuk dihapus.",
                  ""
                ],
                [
                  "penghapusan.",
                  "4c. Sistem menampilkan konfirmasi"
                ],
                [
                  "5c. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "",
                  "6c. Sistem menghapus data surat keluar."
                ],
                [
                  "5d. Admin/Petugas memasukkan nomor surat yang telah digunakan.",
                  ""
                ],
                [
                  "menampilkan pesan bahwa nomor surat telah digunakan.",
                  "6d. Sistem menolak penyimpanan dan"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.9 — Skenario Use Case Kelola Sertifikat",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Sertifikat.",
                  ""
                ],
                [
                  "sertifikat.",
                  "2. Sistem menampilkan daftar"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Sertifikat.",
                  ""
                ],
                [
                  "penambahan sertifikat.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi data sertifikat dan informasi penerima.",
                  ""
                ],
                [
                  "sertifikat secara otomatis.",
                  "6. Sistem menghasilkan nomor"
                ],
                [
                  "7. Admin/Petugas menyimpan data sertifikat.",
                  ""
                ],
                [
                  "menyimpan data sertifikat.",
                  "8. Sistem memvalidasi dan"
                ],
                [
                  "sertifikat yang telah tersimpan.",
                  "9. Sistem menampilkan data"
                ],
                [
                  "3a. Admin/Petugas memilih sertifikat untuk melihat detail.",
                  ""
                ],
                [
                  "sertifikat.",
                  "4a. Sistem menampilkan detail"
                ],
                [
                  "3b. Admin/Petugas memilih sertifikat untuk diunduh.",
                  ""
                ],
                [
                  "sertifikat untuk diunduh.",
                  "4b. Sistem menyediakan dokumen"
                ],
                [
                  "3c. Admin/Petugas memilih sertifikat untuk dihapus.",
                  ""
                ],
                [
                  "penghapusan.",
                  "4c. Sistem menampilkan konfirmasi"
                ],
                [
                  "5c. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "sertifikat.",
                  "6c. Sistem menghapus data"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.10 — Skenario Use Case Kelola Arsip Digital",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Arsip Digital.",
                  ""
                ],
                [
                  "",
                  "2. Sistem menampilkan daftar arsip digital."
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Arsip.",
                  ""
                ],
                [
                  "",
                  "4. Sistem menampilkan formulir penambahan arsip."
                ],
                [
                  "5. Admin/Petugas mengisi informasi arsip dan mengunggah dokumen.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan data arsip.",
                  ""
                ],
                [
                  "",
                  "7. Sistem memvalidasi dan menyimpan data arsip."
                ],
                [
                  "",
                  "8. Sistem menampilkan data arsip yang telah tersimpan."
                ],
                [
                  "3a. Admin/Petugas memilih arsip untuk melihat detail.",
                  ""
                ],
                [
                  "",
                  "4a. Sistem menampilkan detail arsip."
                ],
                [
                  "3b. Admin/Petugas memilih arsip untuk diunduh.",
                  ""
                ],
                [
                  "",
                  "4b. Sistem menyediakan dokumen arsip untuk diunduh."
                ],
                [
                  "3c. Admin/Petugas memilih arsip untuk diedit.",
                  ""
                ],
                [
                  "",
                  "4c. Sistem menampilkan formulir perubahan data arsip."
                ],
                [
                  "5c. Admin/Petugas mengubah data dan menyimpan perubahan.",
                  ""
                ],
                [
                  "",
                  "6c. Sistem memperbarui data arsip."
                ],
                [
                  "3d. Admin/Petugas memilih arsip untuk dihapus.",
                  ""
                ],
                [
                  "",
                  "4d. Sistem menampilkan konfirmasi penghapusan."
                ],
                [
                  "5d. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "",
                  "6d. Sistem menghapus data arsip."
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.11 — Skenario Use Case Kelola Master Data Aset dan Inventaris",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Data Aset dan Inventaris.",
                  ""
                ],
                [
                  "aset dan inventaris.",
                  "2. Sistem menampilkan daftar data"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Aset.",
                  ""
                ],
                [
                  "penambahan data aset.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi informasi aset dan inventaris.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan data aset.",
                  ""
                ],
                [
                  "menyimpan data aset.",
                  "7. Sistem memvalidasi dan"
                ],
                [
                  "yang tersimpan.",
                  "8. Sistem menampilkan data aset"
                ],
                [
                  "3a. Admin/Petugas memilih data aset untuk melihat detail.",
                  ""
                ],
                [
                  "data aset.",
                  "4a. Sistem menampilkan detail"
                ],
                [
                  "3b. Admin/Petugas memilih data aset untuk diedit.",
                  ""
                ],
                [
                  "perubahan data aset.",
                  "4b. Sistem menampilkan formulir"
                ],
                [
                  "5b. Admin/Petugas mengubah data dan menyimpan perubahan.",
                  ""
                ],
                [
                  "",
                  "6b. Sistem memperbarui data aset."
                ],
                [
                  "3c. Admin/Petugas memilih data aset untuk dihapus.",
                  ""
                ],
                [
                  "konfirmasi penghapusan.",
                  "4c. Sistem menampilkan"
                ],
                [
                  "5c. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "",
                  "6c. Sistem menghapus data aset."
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.12 — Skenario Use Case Kelola Master Data Aset",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Master Data Aset.",
                  ""
                ],
                [
                  "data aset.",
                  "2. Sistem menampilkan daftar master"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Master Data Aset.",
                  ""
                ],
                [
                  "penambahan master data aset.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi informasi master data aset.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan data.",
                  ""
                ],
                [
                  "",
                  "7. Sistem memvalidasi dan menyimpan master data aset."
                ],
                [
                  "",
                  "8. Sistem menampilkan master data aset yang telah tersimpan."
                ],
                [
                  "3a. Admin/Petugas memilih master data aset untuk diedit.",
                  ""
                ],
                [
                  "",
                  "4a. Sistem menampilkan formulir perubahan master data aset."
                ],
                [
                  "5a. Admin/Petugas mengubah data dan menyimpan perubahan.",
                  ""
                ],
                [
                  "",
                  "6a. Sistem memperbarui master data aset."
                ],
                [
                  "3b. Admin/Petugas memilih master data aset untuk dihapus.",
                  ""
                ],
                [
                  "",
                  "4b. Sistem menampilkan konfirmasi penghapusan."
                ],
                [
                  "5b. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "",
                  "6b. Sistem menghapus master data aset."
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.13 — Skenario Use Case Kelola Relokasi Aset",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Relokasi Aset.",
                  ""
                ],
                [
                  "relokasi aset.",
                  "2. Sistem menampilkan halaman"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Relokasi Aset.",
                  ""
                ],
                [
                  "relokasi aset.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas memilih aset yang akan direlokasi.",
                  ""
                ],
                [
                  "6. Admin/Petugas mengisi informasi lokasi asal dan lokasi tujuan.",
                  ""
                ],
                [
                  "7. Admin/Petugas menyimpan data relokasi aset.",
                  ""
                ],
                [
                  "data relokasi aset.",
                  "8. Sistem memvalidasi dan menyimpan"
                ],
                [
                  "aset.",
                  "9. Sistem memperbarui informasi lokasi"
                ],
                [
                  "aset yang telah tersimpan.",
                  "10. Sistem menampilkan data relokasi"
                ],
                [
                  "5a. Admin/Petugas tidak memilih aset yang akan direlokasi.",
                  ""
                ],
                [
                  "aset harus dipilih.",
                  "6a. Sistem menampilkan pesan bahwa"
                ],
                [
                  "6b. Admin/Petugas tidak melengkapi informasi lokasi tujuan.",
                  ""
                ],
                [
                  "informasi relokasi harus dilengkapi.",
                  "7b. Sistem menampilkan pesan bahwa"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.14 — Skenario Use Case Kelola Inventaris Barang",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Inventaris Barang.",
                  ""
                ],
                [
                  "barang.",
                  "2. Sistem menampilkan daftar inventaris"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Barang.",
                  ""
                ],
                [
                  "penambahan barang.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi informasi barang yang akan ditambahkan.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan data barang.",
                  ""
                ],
                [
                  "data barang.",
                  "7. Sistem memvalidasi dan menyimpan"
                ],
                [
                  "tersimpan dalam daftar inventaris.",
                  "8. Sistem menampilkan barang yang telah"
                ],
                [
                  "5a. Admin/Petugas tidak melengkapi informasi barang.",
                  ""
                ],
                [
                  "barang harus dilengkapi.",
                  "6a. Sistem menampilkan pesan bahwa data"
                ],
                [
                  "5b. Admin/Petugas memasukkan data barang yang tidak sesuai.",
                  ""
                ],
                [
                  "dan meminta Admin/Petugas memperbaiki data.",
                  "6b. Sistem menampilkan pesan kesalahan"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.15 — Skenario Use Case Kelola Barang Permintaan Keluar",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Kelola Permintaan Barang Keluar.",
                  ""
                ],
                [
                  "permintaan barang keluar.",
                  "2. Sistem menampilkan daftar"
                ],
                [
                  "3. Admin/Petugas memilih tombol Tambah Permintaan Barang.",
                  ""
                ],
                [
                  "permintaan barang.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengisi informasi barang dan jumlah yang diminta.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan permintaan barang.",
                  ""
                ],
                [
                  "menyimpan data permintaan.",
                  "7. Sistem memvalidasi dan"
                ],
                [
                  "diminta dan telah disimpan.",
                  "8. Sistem menampilkan item yang"
                ],
                [
                  "3a. Admin/Petugas memilih permintaan barang untuk diedit.",
                  ""
                ],
                [
                  "perubahan permintaan barang.",
                  "4a. Sistem menampilkan formulir"
                ],
                [
                  "5a. Admin/Petugas mengubah data dan menyimpan perubahan.",
                  ""
                ],
                [
                  "permintaan barang.",
                  "6a. Sistem memperbarui data"
                ],
                [
                  "3b. Admin/Petugas memilih permintaan barang untuk disetujui.",
                  ""
                ],
                [
                  "permintaan menjadi disetujui.",
                  "4b. Sistem memperbarui status"
                ],
                [
                  "3c. Admin/Petugas memilih permintaan barang untuk ditolak.",
                  ""
                ],
                [
                  "permintaan menjadi ditolak.",
                  "4c. Sistem memperbarui status"
                ],
                [
                  "3d. Admin/Petugas memilih permintaan barang untuk dihapus.",
                  ""
                ],
                [
                  "penghapusan.",
                  "4d. Sistem menampilkan konfirmasi"
                ],
                [
                  "5d. Admin/Petugas mengonfirmasi penghapusan.",
                  ""
                ],
                [
                  "permintaan barang.",
                  "6d. Sistem menghapus data"
                ],
                [
                  "5e. Admin/Petugas mengajukan permintaan dengan jumlah melebihi stok tersedia.",
                  ""
                ],
                [
                  "",
                  "6e. Sistem menampilkan pemberitahuan bahwa stok barang tidak mencukupi."
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.16 — Skenario Use Case Kelola Laporan Bulanan",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Laporan Bulanan.",
                  ""
                ],
                [
                  "bulanan.",
                  "2. Sistem menampilkan halaman laporan"
                ],
                [
                  "3. Admin/Petugas memilih jenis laporan yang akan dibuat.",
                  ""
                ],
                [
                  "4. Admin/Petugas menentukan periode laporan.",
                  ""
                ],
                [
                  "5. Admin/Petugas memilih tombol Generate.",
                  ""
                ],
                [
                  "berdasarkan jenis dan periode laporan yang dipilih.",
                  "6. Sistem mengambil dan mengolah data"
                ],
                [
                  "",
                  "7. Sistem menghasilkan laporan bulanan."
                ],
                [
                  "bulanan.",
                  "8. Sistem menampilkan hasil laporan"
                ],
                [
                  "3a. Admin/Petugas tidak menentukan jenis atau periode laporan.",
                  ""
                ],
                [
                  "dan periode laporan harus ditentukan.",
                  "4a. Sistem menampilkan pesan bahwa jenis"
                ],
                [
                  "3b. Admin/Petugas memilih periode yang tidak memiliki data.",
                  ""
                ],
                [
                  "data laporan tidak tersedia.",
                  "4b. Sistem menampilkan informasi bahwa"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.17 — Skenario Use Case Pengaturan Sistem",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Pengaturan Sistem.",
                  ""
                ],
                [
                  "pengaturan sistem.",
                  "2. Sistem menampilkan halaman"
                ],
                [
                  "3. Admin/Petugas memilih pengaturan yang akan diubah.",
                  ""
                ],
                [
                  "pengaturan yang dipilih.",
                  "4. Sistem menampilkan formulir"
                ],
                [
                  "5. Admin/Petugas mengubah informasi pengaturan sistem.",
                  ""
                ],
                [
                  "6. Admin/Petugas menyimpan perubahan pengaturan.",
                  ""
                ],
                [
                  "perubahan pengaturan.",
                  "7. Sistem memvalidasi dan menyimpan"
                ],
                [
                  "bahwa pengaturan berhasil disimpan.",
                  "8. Sistem menampilkan pemberitahuan"
                ],
                [
                  "5a. Admin/Petugas memasukkan data pengaturan yang tidak sesuai.",
                  ""
                ],
                [
                  "dan meminta Admin/Petugas memperbaiki data.",
                  "6a. Sistem menampilkan pesan kesalahan"
                ],
                [
                  "5b. Admin/Petugas membatalkan perubahan pengaturan.",
                  ""
                ],
                [
                  "yang dilakukan.",
                  "6b. Sistem tidak menyimpan perubahan"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.18 — Skenario Use Case Logout",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas memilih menu Logout atau Keluar.",
                  ""
                ],
                [
                  "",
                  "2. Sistem mengakhiri sesi pengguna."
                ],
                [
                  "kembali ke halaman login.",
                  "3. Sistem mengarahkan Admin/Petugas"
                ]
              ]
            },
            {
              "type": "table",
              "title": "Tabel 4.19 — Skenario Use Case Laporan Rekap Aset",
              "headers": [
                "Aktor",
                "Sistem"
              ],
              "rows": [
                [
                  "1. Admin/Petugas membuka menu Laporan Rekap Aset.",
                  ""
                ],
                [
                  "laporan rekap aset.",
                  "2. Sistem menampilkan halaman"
                ],
                [
                  "3. Admin/Petugas memilih laporan rekap aset.",
                  ""
                ],
                [
                  "data aset.",
                  "4. Sistem mengambil dan mengolah"
                ],
                [
                  "rekapitulasi data aset.",
                  "5. Sistem menampilkan hasil"
                ],
                [
                  "6. Admin/Petugas memilih tombol Cetak.",
                  ""
                ],
                [
                  "laporan rekap aset.",
                  "7. Sistem menghasilkan dokumen"
                ],
                [
                  "3a. Admin/Petugas memilih laporan ketika data aset belum tersedia.",
                  ""
                ],
                [
                  "bahwa data aset belum tersedia.",
                  "4a. Sistem menampilkan informasi"
                ]
              ]
            },
            {
              "type": "subheading",
              "code": "4.2.2",
              "title": "Activity Diagram"
            },
            {
              "type": "paragraph",
              "text": "Activity Diagram digunakan untuk menggambarkan alur aktivitas dan urutan proses antara pengguna dengan sistem. Gambar 4.3 menunjukkan Activity Diagram pada proses autentikasi pengguna (login)."
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman Alur kerja autentikasi yang dirancang kemudian ditransformasikan menjadi Activity Diagram seperti yang disajikan pada Gambar 4.3. Diagram ini melibatkan dua jalur aktivitas (swimlane) yaitu Admin dan Sistem. Proses dimulai saat Admin mengunjungi website, kemudian sistem menampilkan formulir login. Setelah Admin memasukkan username dan password, sistem mengonfirmasi data tersebut."
            },
            {
              "type": "paragraph",
              "text": "Jika data valid, sistem akan menampilkan halaman dashboard dan proses berakhir; jika tidak valid, sistem mengarahkan kembali ke tampilan formulir login."
            },
            {
              "type": "subheading",
              "code": "4.2.3",
              "title": "Sequence Diagram"
            },
            {
              "type": "paragraph",
              "text": "Sequence Diagram digunakan untuk memvisualisasikan urutan interaksi berbasis waktu antarkomponen serta mendeskripsikan pengiriman pesan (message) dalam menjalankan suatu proses. Gambar 4.4 merupakan implementasi Sequence Diagram tersebut pada proses autentikasi pengguna (login) sistem."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_sequence.png",
              "title": "Sequence Diagram Login MEDIKARA",
              "caption": "Gambar 4.4 — Sequence Diagram Login Sistem Informasi MEDIKARA Baiturrahman (hal. 70)"
            },
            {
              "type": "paragraph",
              "text": "Sistem Informasi MEDIKARA Baiturrahman. Diagram ini melibatkan satu aktor, yaitu Admin, serta empat objek sistem, yaitu Login, Control Login, Data User, dan Dashboard. Proses dimulai ketika Admin memasukkan username dan password melalui halaman login. Selanjutnya, data tersebut diteruskan ke Control Login untuk divalidasi dengan Data User. Apabila data yang dimasukkan tidak sesuai, sistem menampilkan notifikasi kesalahan. Sebaliknya, apabila data valid, sistem mengarahkan pengguna ke halaman Dashboard"
            },
            {
              "type": "subheading",
              "code": "4.2.4",
              "title": "Class Diagram"
            },
            {
              "type": "paragraph",
              "text": "Class Diagram digunakan untuk memvisualisasikan struktur kelas data serta mendeskripsikan atribut, metode (method), dan relasi antarkelas dalam sistem."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_class_diagram.png",
              "title": "Class Diagram MEDIKARA",
              "caption": "Gambar 4.5 — Class Diagram Sistem Informasi MEDIKARA Baiturrahman (hal. 71)"
            },
            {
              "type": "paragraph",
              "text": "Informasi MEDIKARA Baiturrahman."
            },
            {
              "type": "paragraph",
              "text": "Class Diagram yang disajikan pada Gambar 4.5 melibatkan 15 kelas utama yang saling berelasi, yaitu Pengguna, Lokasi Aktivitas, Pengaturan Sistem, Aset, Pemeliharaan Aset, Relokasi Aset, Opname Aset, Barang Gudang, Stok Masuk, Stok Keluar, Peminjaman, Surat Masuk, Surat Keluar, Sertifikat, dan Arsip Digital. Setiap kelas memiliki atribut dan operasi sesuai dengan fungsinya dalam sistem. Kelas Pengguna berperan dalam pengelolaan data pengguna dan pencatatan aktivitas, sedangkan Pengaturan Sistem digunakan untuk menyimpan konfigurasi aplikasi. Kelas Aset, Pemeliharaan Aset, Relokasi Aset, dan Opname Aset mendukung pengelolaan inventaris. Sementara itu, kelas Barang Gudang, Stok Masuk, Stok Keluar, dan Peminjaman mendukung pengelolaan persediaan serta transaksi barang. Adapun kelas Surat Masuk, Surat Keluar, Sertifikat, dan Arsip Digital digunakan untuk mengelola dokumen administrasi."
            },
            {
              "type": "subheading",
              "code": "4.2.5",
              "title": "Perancangan Basis Data"
            },
            {
              "type": "paragraph",
              "text": "Perancangan basis data dilakukan untuk menentukan struktur penyimpanan data yang digunakan dalam Sistem Informasi MEDIKARA Baiturrahman. Basis data menggunakan PostgreSQL sebagai media penyimpanan data aplikasi. Perancangan ini disesuaikan dengan kebutuhan setiap modul agar data dapat disimpan dan dikelola secara terstruktur. Pada implementasinya, penyimpanan data menggunakan tabel app_storage yang memiliki tiga kolom, yaitu key, data, dan updated_at. Kolom key bertipe character varying digunakan sebagai identitas kelompok data. Kolom data bertipe jsonb digunakan untuk menyimpan isi data dalam format JSON, sedangkan kolom updated_at bertipe timestamp with time zone digunakan untuk mencatat waktu pembaruan data. Struktur tabel penyimpanan data pada basis data PostgreSQL ditunjukkan pada Gambar 4.6. Tabel tersebut digunakan sebagai media penyimpanan data aplikasi dengan memanfaatkan kolom key, data, dan updated_at.."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_db_app_storage.png",
              "title": "Struktur Tabel PostgreSQL app_storage",
              "caption": "Gambar 4.6 — Struktur tabel app_storage pada basis data PostgreSQL MEDIKARA (hal. 72)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman Berdasarkan Gambar 4.6, struktur tabel app_storage menjadi dasar penyimpanan data pada MEDIKARA. Pengelompokan data dilakukan berdasarkan nilai key untuk membedakan data setiap modul, seperti surat masuk, surat keluar, sertifikat dan piagam, arsip digital, barang gudang, aset, serta pengaturan sistem. Rancangan tersebut digunakan sebagai acuan dalam membangun Backend/API dan mengelola pertukaran data antara aplikasi dengan basis data."
            },
            {
              "type": "subheading",
              "code": "4.2.6",
              "title": "Perancangan Struktur Navigasi dan Antarmuka (UI/UX)"
            },
            {
              "type": "paragraph",
              "text": "Perancangan struktur navigasi dan antarmuka dilakukan untuk menentukan susunan menu, hubungan antarhalaman, serta tata letak komponen dalam Sistem Informasi MEDIKARA Baiturrahman. Perancangan ini bertujuan memudahkan Admin/Petugas dalam mengakses setiap fungsi sistem sesuai kebutuhan pengelolaan administrasi dan logistik non-medis. Struktur navigasi MEDIKARA terdiri atas menu Dashboard, Persuratan, Sertifikat dan Piagam, Arsip Digital, Laporan, Pengaturan Sistem, serta Keluar. Menu Persuratan memiliki submenu Surat Masuk dan Surat Keluar. Selain itu, rancangan antarmuka mencakup halaman login, dashboard, persuratan, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, serta pengaturan sistem. Rancangan tersebut ditunjukkan pada Gambar 4.7 dan Gambar 4.8"
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_navigasi_ui.png",
              "title": "Struktur Navigasi Sistem MEDIKARA",
              "caption": "Gambar 4.7 — Struktur Navigasi Sistem Informasi MEDIKARA Baiturrahman (hal. 73)"
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_figma_dashboard.jpg",
              "title": "Rancangan Antarmuka Dashboard (Figma)",
              "caption": "Gambar 4.8 — Rancangan prototipe antarmuka Dashboard di Figma (hal. 74)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "acuan navigasi aplikasi. Sementara itu, Gambar 4.8 memperlihatkan rancangan tampilan dashboard yang digunakan sebagai pedoman dalam menentukan tata letak komponen dan penyajian informasi. Hasil implementasi antarmuka dibahas pada Subbab 4.3."
            }
          ]
        },
        {
          "id": "bab4-4.3",
          "code": "4.3",
          "title": "Implementasi Sistem",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Implementasi merupakan tahap penerapan rancangan sistem ke dalam bentuk aplikasi yang dapat digunakan. Tahap ini mengacu pada aktivitas implementasi frontend, implementasi Backend/API, implementasi basis data PostgreSQL, dan implementasi fitur MEDIKARA sebagaimana tercantum dalam Tabel 3.1. Sistem Informasi MEDIKARA Baiturrahman dikembangkan menggunakan ReactJS dan Vite pada bagian frontend, layanan Backend/API untuk pengolahan data, serta PostgreSQL sebagai media penyimpanan data. Hasil implementasi berupa antarmuka dan fitur yang mendukung pengelolaan administrasi serta logistik non-medis di Klinik Baiturrahman."
            },
            {
              "type": "subheading",
              "code": "4.3.1",
              "title": "Implementasi Frontend"
            },
            {
              "type": "paragraph",
              "text": "Implementasi frontend dilakukan untuk membangun bagian antarmuka Sistem Informasi MEDIKARA Baiturrahman yang berinteraksi langsung dengan pengguna. Pengembangan frontend menggunakan ReactJS dan Vite. ReactJS digunakan untuk membangun antarmuka aplikasi, sedangkan Vite digunakan sebagai perangkat pendukung dalam proses pengembangan dan menjalankan aplikasi. Frontend MEDIKARA disusun berdasarkan modul yang telah dirancang, meliputi login, dashboard, persuratan, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, serta pengaturan sistem. Setiap halaman dikembangkan dengan menyesuaikan kebutuhan fungsi masing-masing modul. Interaksi pengguna, seperti pengisian formulir, pemilihan data, pencarian, penambahan, pengubahan, dan penghapusan informasi, diterapkan untuk mendukung pengelolaan data dalam sistem. Struktur frontend dikelompokkan ke dalam folder assets dan pages. Folder assets digunakan untuk menyimpan berkas pendukung tampilan aplikasi, sedangkan folder pages digunakan untuk menyimpan file halaman yang menangani berbagai modul sistem. Beberapa file halaman yang terdapat dalam folder pages antara lain MasterAset.jsx, DataAsetInventaris.jsx, InventarisGudang.jsx, RelokasiAset.jsx, SuratKeluar.jsx, LaporanAset.jsx, dan PengaturanSistem.jsx."
            },
            {
              "type": "paragraph",
              "text": "pembangunan Sistem Informasi MEDIKARA Baiturrahman. Pengelompokan file tersebut bertujuan untuk mempermudah pengelolaan kode program serta mendukung proses pengembangan setiap modul aplikasi."
            },
            {
              "type": "paragraph",
              "text": "Salah satu implementasi frontend terdapat pada halaman Master Aset. Halaman ini digunakan untuk mengelola data master yang meliputi jenis kategori aset, lokasi penempatan, dan satuan unit. Proses pengelolaan data mencakup penambahan, pengubahan, serta penghapusan data sesuai kebutuhan pengguna."
            },
            {
              "type": "paragraph",
              "text": "halaman Master Aset. Fungsi tersebut digunakan untuk menambahkan data berdasarkan kategori yang dipilih pengguna. Sebelum data disimpan, sistem melakukan pemeriksaan untuk memastikan bahwa data tidak kosong dan tidak memiliki kesamaan dengan data yang telah terdaftar."
            },
            {
              "type": "paragraph",
              "text": "Aset"
            },
            {
              "type": "paragraph",
              "text": "penghapusan data master aset. Fungsi pengubahan digunakan untuk memperbarui informasi yang telah tersimpan, sedangkan fungsi penghapusan digunakan untuk menghapus data berdasarkan konfirmasi pengguna. Setelah proses dilakukan, sistem memperbarui daftar data dan memberikan notifikasi sebagai informasi kepada pengguna."
            },
            {
              "type": "paragraph",
              "text": "penampilan data pada halaman Master Aset. Fungsi tersebut digunakan untuk menampilkan daftar data berdasarkan kategori yang dipilih, yaitu jenis kategori aset, lokasi penempatan aset, dan satuan unit. Setiap kategori ditampilkan dengan informasi dan daftar data yang sesuai sehingga memudahkan pengguna dalam melakukan pengelolaan data. Selain halaman Master Aset, implementasi frontend juga diterapkan pada halaman Dashboard yang menjadi halaman utama setelah Admin/Petugas berhasil masuk ke dalam sistem."
            },
            {
              "type": "paragraph",
              "text": "menyajikan informasi utama sistem serta menyediakan akses navigasi menuju modul-modul yang tersedia. Halaman ini dibangun untuk memudahkan Admin/Petugas dalam mengakses fungsi sistem melalui menu navigasi."
            },
            {
              "type": "subheading",
              "code": "4.3.2",
              "title": "Implementasi Backend dan API"
            },
            {
              "type": "paragraph",
              "text": "Backend berfungsi sebagai penghubung antara antarmuka aplikasi (frontend) dan media penyimpanan data. Pada sistem MEDIKARA, layanan API dibangun untuk menangani pertukaran data secara asinkron (asynchronous) melalui protokol HTTP. Komunikasi data untuk proses pengambilan seluruh data aplikasi (data hydration) diimplementasikan melalui endpoint GET /api/all, yang dapat dilihat pada Gambar 4.14."
            },
            {
              "type": "paragraph",
              "text": "/api/all. Ketika aplikasi web pertama kali dimuat, frontend memanggil fungsi ini untuk mengambil seluruh data. Backend terlebih dahulu memeriksa status koneksi ke basis data PostgreSQL melalui isPgConnected(). Apabila terhubung, data diambil dari basis data melalui getAllStoresFromPg(ALL_KEYS). Selanjutnya, sistem menerapkan mekanisme fallback dengan memeriksa setiap key pada daftar ALL_KEYS; jika ada data yang belum tersedia di PostgreSQL, backend akan melengkapinya dari berkas penyimpanan lokal menggunakan readStore(key). Seluruh hasil penggabungan data kemudian dikembalikan ke frontend dalam bentuk respons JSON, atau mengembalikan kode galat HTTP 500 apabila terjadi kendala sistem."
            },
            {
              "type": "paragraph",
              "text": "yang digunakan untuk menerima dan menyimpan data berdasarkan parameter key. Data dikirimkan oleh frontend melalui request body, kemudian diproses oleh backend. Proses penyimpanan dilakukan melalui mekanisme penyimpanan lokal dan PostgreSQL apabila koneksi basis data tersedia. Sistem menggunakan status penyimpanan untuk menunjukkan mekanisme yang digunakan, yaitu postgresql+local ketika PostgreSQL terhubung atau local_disk ketika penyimpanan dilakukan melalui disk lokal. Dengan demikian, penyimpanan data pada PostgreSQL bergantung pada ketersediaan koneksi basis data."
            },
            {
              "type": "subheading",
              "code": "4.3.3",
              "title": "Implementasi Basis Data PostgreSQL"
            },
            {
              "type": "paragraph",
              "text": "Implementasi basis data pada Sistem Informasi MEDIKARA Baiturrahman menggunakan PostgreSQL sebagai media penyimpanan data aplikasi. Struktur tabel app_storage yang digunakan telah dijelaskan pada Gambar 4.6. Tabel tersebut berfungsi untuk menyimpan data setiap modul berdasarkan nilai pada kolom key, dengan isi data disimpan pada kolom data bertipe JSONB serta waktu pembaruan data dicatat pada kolom updated_at."
            },
            {
              "type": "subheading",
              "code": "4.3.4",
              "title": "Implementasi Antarmuka Sistem"
            },
            {
              "type": "paragraph",
              "text": "Implementasi antarmuka dilakukan dengan menerapkan rancangan yang telah dibuat menggunakan Figma ke dalam aplikasi berbasis web. Antarmuka dibangun menggunakan ReactJS dan Vite dengan susunan halaman berdasarkan modul yang tersedia. Berikut merupakan hasil implementasi antarmuka Sistem Informasi MEDIKARA Baiturrahman."
            },
            {
              "type": "paragraph",
              "text": "1. Halaman Login Halaman login merupakan halaman awal yang digunakan pengguna untuk mengakses Sistem Informasi MEDIKARA Baiturrahman. Pengguna memasukkan kredensial pada kolom yang tersedia dan menjalankan proses login sesuai mekanisme autentikasi yang diterapkan. Tampilan halaman login yang dibangun ditunjukkan pada Gambar 4.9."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_login_ui.jpg",
              "title": "Halaman Login MEDIKARA",
              "caption": "Gambar 4.16 — Implementasi Halaman Login Sistem Informasi MEDIKARA (hal. 80)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "Halaman ini menjadi pintu masuk sebelum pengguna mengakses dashboard dan fitur pengelolaan data. Perilaku ketika kredensial valid maupun tidak valid dijelaskan berdasarkan hasil pengujian yang dilakukan."
            },
            {
              "type": "paragraph",
              "text": "2. Halaman Dashboard Dashboard merupakan halaman utama yang ditampilkan setelah pengguna berhasil melewati proses login. Halaman ini menyajikan ringkasan informasi yang tersedia dalam sistem agar pengguna dapat melihat gambaran umum data administrasi dan logistik non-medis. Tampilan dashboard hasil pembangunan aplikasi ditunjukkan pada Gambar 4.17."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_dashboard_ui.png",
              "title": "Halaman Dashboard MEDIKARA",
              "caption": "Gambar 4.17 — Implementasi Halaman Dashboard Sistem Informasi MEDIKARA (hal. 81)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "MEDIKARA Baiturrahman. Halaman ini menyajikan ringkasan informasi operasional agar petugas dapat memantau aktivitas administrasi dan logistik non-medis setelah berhasil masuk ke sistem. Informasi yang ditampilkan meliputi jumlah surat masuk dan surat keluar, grafik perbandingan aktivitas persuratan bulanan, serta daftar peringatan stok barang gudang yang telah mencapai batas minimum."
            },
            {
              "type": "paragraph",
              "text": "3. Halaman Surat Masuk Halaman surat masuk digunakan untuk mengelola data surat yang diterima oleh klinik. Tampilan antarmuka surat masuk Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.18."
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "Halaman ini menyediakan fitur pencatatan data surat yang diterima oleh klinik serta pencetakan rekapitulasi persuratan. Fitur yang tersedia meliputi panel laporan bulanan dengan filter periode dan tombol cetak PDF, serta formulir pencatatan surat masuk yang memuat nomor surat referensi, instansi pengirim, dan perihal surat."
            },
            {
              "type": "paragraph",
              "text": "4. Halaman Surat Keluar Halaman surat keluar digunakan untuk membuat dan mengelola data persuratan resmi yang diterbitkan oleh klinik. Tampilan antarmuka surat keluar Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.19."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_surat_keluar_ui.png",
              "title": "Halaman Surat Keluar MEDIKARA",
              "caption": "Gambar 4.19 — Implementasi Halaman Surat Keluar & Penomoran Otomatis (hal. 83)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "Halaman ini dirancang untuk mempermudah penerbitan dokumen korespondensi resmi secara terstruktur dan otomatis. Tampilan ini menyediakan fitur cetak rekapitulasi laporan bulanan persuratan serta formulir pembuatan surat (Smart Form) yang memuat pilihan jenis surat, unit pengeluar, nomor dokumen resmi otomatis, perihal, instansi tujuan, dan nama penerima surat."
            },
            {
              "type": "paragraph",
              "text": "5. Halaman Sertifikat dan Piagam Halaman sertifikat dan piagam digunakan untuk mencatat dan mengelola penerbitan dokumen penghargaan maupun tanda kepesertaan kegiatan di klinik. Tampilan antarmuka sertifikat dan piagam Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.20."
            },
            {
              "type": "paragraph",
              "text": "MEDIKARA Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "piagam. Halaman ini digunakan untuk mencatat dan mengelola penerbitan dokumen penghargaan maupun tanda kepesertaan kegiatan di klinik. Formulir yang tersedia memuat informasi nomor sertifikat, nama peserta atau penerima, nomor identitas, program kegiatan, institusi asal, program studi, rentang tanggal pelaksanaan kegiatan, serta predikat kelulusan. Nomor sertifikat dibuat secara otomatis oleh sistem pada proses pencatatan dokumen."
            },
            {
              "type": "paragraph",
              "text": "6. Halaman Arsip Digital Halaman arsip digital digunakan untuk mengelola dan menyimpan informasi dokumen elektronik klinik secara terpusat. Tampilan antarmuka arsip digital Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.21."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_arsip_digital_ui.png",
              "title": "Halaman Arsip Digital MEDIKARA",
              "caption": "Gambar 4.21 — Implementasi Halaman Arsip Digital Sistem MEDIKARA (hal. 85)"
            },
            {
              "type": "paragraph",
              "text": "(format PDF, Word, atau Gambar), pemilihan kategori dokumen, penentuan hak akses (seperti Internal Staf), nomor referensi dokumen, dan tanggal dokumen."
            },
            {
              "type": "paragraph",
              "text": "7. Halaman Inventaris Barang Gudang Umum Halaman inventaris barang digunakan untuk mengelola data persediaan dan transaksi barang non-medis yang masuk ke gudang umum klinik. Tampilan antarmuka inventaris barang Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.22."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_gudang_ui.png",
              "title": "Halaman Inventaris Barang Gudang",
              "caption": "Gambar 4.22 — Implementasi Halaman Inventaris Barang & Gudang Umum (hal. 86)"
            },
            {
              "type": "paragraph",
              "text": "memfasilitasi pencatatan penerimaan barang logistik (restock) agar jumlah persediaan barang selalu terpantau secara akurat. Tampilan ini menyediakan navigasi tab transaksi (Penerimaan Barang Masuk dan Barang Keluar Stok) serta formulir penerimaan barang masuk yang memuat pilihan nama barang atau entri barang baru, jumlah kuantitas, nama petugas penerima, sumber pemasok (supplier), dan tombol aksi untuk menyimpan data barang masuk ke sistem."
            },
            {
              "type": "paragraph",
              "text": "8. Halaman Permintaan Keluar Halaman permintaan keluar digunakan untuk mencatat pengeluaran barang habis pakai serta peminjaman inventaris logistik non-medis antar- unit di klinik. Tampilan antarmuka peminjaman alat pada modul gudang dapat dilihat pada Gambar 4.23."
            },
            {
              "type": "paragraph",
              "text": "MEDIKARA Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "digunakan untuk mencatat pengeluaran barang habis pakai serta peminjaman inventaris logistik non-medis antarunit di klinik. Halaman ini menyediakan formulir transaksi peminjaman yang memuat nama barang atau alat, nama peminjam, unit atau poli peminjam, jumlah barang, tanggal batas pengembalian, dan tujuan peminjaman. Data yang telah diisi dapat disimpan ke dalam sistem sehingga riwayat peminjaman dan batas pengembalian barang dapat tercatat."
            },
            {
              "type": "paragraph",
              "text": "9. Halaman Master Data Aset Halaman master data aset digunakan untuk mengelola data referensi yang mendukung pendataan dan penataan aset tetap di klinik. Tampilan antarmuka master data aset Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.24."
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "yang dirancang untuk mengatur kategori, lokasi penempatan, dan satuan unit barang sebelum pendataan aset dilakukan. Tampilan ini menyediakan tiga tab navigasi konfigurasi (Lokasi Penempatan, Jenis Kategori, dan Satuan Unit), kolom input penambahan lokasi baru beserta tombol aksi tambah data, serta tabel daftar lokasi penempatan aset yang dilengkapi informasi total item (30 item), nomor urut, nama lokasi (seperti Bangunan Klinik Gedung Lama, Bangunan RB Lorong Genset, Gudang Apotek RB), serta tombol aksi untuk mengubah atau menghapus data."
            },
            {
              "type": "paragraph",
              "text": "10. Halaman Aset dan Inventaris Halaman data aset dan inventaris digunakan untuk mencatat, mengelompokkan lokasi penempatan, serta memantau data perolehan inventaris klinik secara terstruktur. Tampilan antarmuka data aset dan inventaris Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.25."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_aset_ui.png",
              "title": "Halaman Data Aset & Inventaris",
              "caption": "Gambar 4.25 — Implementasi Halaman Data Aset & Inventaris (hal. 88)"
            },
            {
              "type": "paragraph",
              "text": "inventaris yang digunakan untuk mencatat informasi aset klinik secara terperinci. Halaman ini menyediakan tombol impor data, tombol tambah data baru, dan fitur untuk melihat detail aset. Formulir pencatatan aset memuat ID aset dengan format kode unik, jenis atau kategori aset, nama aset beserta merek atau tipe, satuan unit, tanggal perolehan, serta informasi portabilitas atau mobilitas aset."
            },
            {
              "type": "paragraph",
              "text": "11. Halaman Relokasi Aset Halaman relokasi aset digunakan untuk mencatat mutasi penempatan barang inventaris dan mendokumentasikan riwayat perpindahannya antar-ruangan di lingkungan klinik. Tampilan antarmuka relokasi aset Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.26."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_relokasi_aset_ui.png",
              "title": "Halaman Relokasi Aset",
              "caption": "Gambar 4.26 — Implementasi Halaman Relokasi Aset Antar-Ruangan (hal. 89)"
            },
            {
              "type": "paragraph",
              "text": "dirancang untuk memperbarui lokasi keberadaan aset secara terstruktur. Tampilan ini menyediakan kolom formulir yang meliputi pilihan barang atau benda yang akan dipindahkan, pemilihan lokasi tujuan baru, pengisian tanggal pindah, penentuan petugas penanggung jawab (Petugas PIC), serta kolom keterangan atau alasan dilakukannya mutasi aset (seperti pemindahan untuk penggantian inventaris UGD)."
            },
            {
              "type": "paragraph",
              "text": "12. Halaman Rekap Aset Halaman rekap aset digunakan untuk menyajikan rangkuman seluruh data inventaris yang telah tercatat dalam sistem agar dapat ditinjau dan dicetak secara resmi. Tampilan antarmuka laporan rekap aset Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.27."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_laporan_aset_ui.png",
              "title": "Halaman Laporan Rekap Aset",
              "caption": "Gambar 4.27 — Implementasi Halaman Laporan Rekap Aset (hal. 89)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "yang dirancang untuk pratinjau tata letak cetak (layout preview) dan ekspor berkas rekapitulasi ke dalam format Excel maupun PDF. Tampilan ini menyediakan tiga model tab laporan (Data Fixed Asset & Inventaris, Laporan Bergambar/Foto, dan Laporan Keuangan), filter pencarian data (berdasarkan lokasi, jenis, dan kondisi aset), opsi pengaturan tanda tangan pengesahan (pilihan 1 TTD, 2 TTD, atau 3 TTD lengkap beserta nama pejabat dan NIK/nomor induk), opsi penggunaan stempel digital, serta pratinjau dokumen resmi lengkap dengan kop surat Klinik Baiturrahman."
            },
            {
              "type": "paragraph",
              "text": "13. Halaman Laporan Bulanan Halaman laporan bulanan digunakan untuk merekapitulasi seluruh aktivitas administrasi dan operasional klinik berdasarkan periode waktu tertentu. Tampilan antarmuka laporan bulanan Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.28."
            },
            {
              "type": "paragraph",
              "text": "yang dirancang untuk menghasilkan rekapitulasi data secara fleksibel serta menyediakan fitur ekspor berkas ke format CSV dan PDF. Tampilan ini menyediakan filter periode laporan (pilihan bulan dan tahun), tombol Generate Laporan, kotak centang pemilihan modul yang akan disertakan (Surat Masuk, Surat Keluar, Barang Masuk, Barang Keluar, Peminjaman Aset, Sertifikat, dan Data Aset), kolom input tempat dan tanggal cetak dokumen resmi, opsi konfigurasi format penandatanganan (1 TTD, 2 TTD, atau 3 TTD lengkap beserta nama pejabat serta nomor induk/NIK), serta pratinjau tata letak kop surat resmi Klinik Baiturrahman."
            },
            {
              "type": "paragraph",
              "text": "14. Halaman Pengaturan Sistem Halaman pengaturan sistem digunakan untuk mengelola konfigurasi identitas instansi dan parameter operasional aplikasi MEDIKARA secara terpusat. Tampilan antarmuka pengaturan sistem Sistem Informasi MEDIKARA Baiturrahman dapat dilihat pada Gambar 4.29."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_backup_ui.png",
              "title": "Halaman Pengaturan & Backup Sistem",
              "caption": "Gambar 4.29 — Implementasi Halaman Pengaturan Sistem & Cadangan Data (hal. 90)"
            },
            {
              "type": "paragraph",
              "text": "Baiturrahman"
            },
            {
              "type": "paragraph",
              "text": "dirancang untuk memperbarui profil klinik, format surat, hingga utilitas pencadangan data melalui tombol aksi simpan perubahan. Tampilan ini menyediakan tab navigasi pengaturan (Profil Klinik, Surat & Penomoran, Dokumen, Arsip, Keamanan, dan Backup) serta formulir identitas klinik yang memuat unggah logo instansi, nama yayasan atau instansi induk, nama klinik/instansi, nomor telepon operasional, nama pimpinan atau direktur, alamat surat elektronik (email), alamat lengkap fasilitas kesehatan, alamat situs web, sertifikat standar klinik, serta kode atau identitas unik klinik."
            }
          ]
        },
        {
          "id": "bab4-4.4",
          "code": "4.4",
          "title": "Integrasi dan Pengujian",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Tahap integrasi dan pengujian dilakukan setelah proses implementasi frontend, Backend/API, dan basis data selesai. Tahap ini bertujuan memastikan seluruh komponen Sistem Informasi MEDIKARA Baiturrahman dapat terhubung dan berfungsi sesuai dengan kebutuhan sistem. Integrasi dilakukan dengan menghubungkan frontend sebagai antarmuka pengguna, Backend/API sebagai penghubung dalam pemrosesan data, dan PostgreSQL sebagai basis data penyimpanan. Selanjutnya, pengujian dilakukan terhadap fitur-fitur sistem menggunakan metode Black Box Testing untuk mengetahui kesesuaian fungsi dengan hasil yang diharapkan. Hasil pengujian digunakan sebagai dasar evaluasi, perbaikan, dan pengujian ulang sebelum sistem memasuki tahap deployment."
            },
            {
              "type": "subheading",
              "code": "4.4.1",
              "title": "Integrasi Frontend, API, dan Basis Data"
            },
            {
              "type": "paragraph",
              "text": "Tahap integrasi dilakukan untuk menghubungkan frontend, Backend/API, dan basis data PostgreSQL agar dapat berkomunikasi dan bertukar data. Pada frontend, proses pengiriman data dilakukan menggunakan metode POST melalui endpoint /api/bulk. Sebelum dikirim, data diproses terlebih dahulu melalui fungsi pembersihan dan penyesuaian format data, kemudian diubah ke dalam format JSON. Potongan kode pengiriman data dari frontend ke API ditunjukkan pada Gambar 4.30."
            },
            {
              "type": "paragraph",
              "text": "Selanjutnya, Backend/API menyediakan endpoint /api/health untuk memeriksa status layanan dan koneksi basis data. Endpoint tersebut memberikan informasi berupa status layanan, jenis penyimpanan yang digunakan, status koneksi PostgreSQL, serta waktu pemeriksaan. Kode endpoint pemeriksaan tersebut ditunjukkan pada Gambar 4.31."
            },
            {
              "type": "paragraph",
              "text": "Integrasi dengan PostgreSQL menggunakan library pg melalui konfigurasi Pool. Alamat koneksi diperoleh dari variabel lingkungan DATABASE_URL atau POSTGRES_URL, sedangkan variabel isConnected digunakan untuk mengetahui status koneksi PostgreSQL. Konfigurasi koneksi tersebut ditunjukkan pada Gambar 4.32."
            },
            {
              "type": "paragraph",
              "text": "Melalui proses integrasi tersebut, frontend dapat mengirimkan data ke Backend/API, sedangkan Backend/API berperan sebagai penghubung antara aplikasi dan basis data PostgreSQL. Proses ini menjadi dasar untuk memastikan setiap komponen sistem dapat bekerja secara terintegrasi sebelum dilakukan pengujian."
            },
            {
              "type": "subheading",
              "code": "4.4.2",
              "title": "Penyusunan Skenario Pengujian"
            },
            {
              "type": "paragraph",
              "text": "Penyusunan skenario pengujian dilakukan untuk menentukan fungsi-fungsi sistem yang akan diuji serta hasil yang diharapkan dari setiap proses pengujian. Skenario disusun berdasarkan kebutuhan fungsional Sistem Informasi MEDIKARA Baiturrahman yang telah dijelaskan pada Subbab 4.1.5."
            },
            {
              "type": "paragraph",
              "text": "Pengujian direncanakan mencakup fungsi login, dashboard, persuratan, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, pengaturan sistem, serta komunikasi Backend/API dan basis data PostgreSQL. Selain itu, pengujian juga mencakup beberapa kondisi khusus untuk memeriksa kesesuaian fungsi terhadap kebutuhan pengguna."
            },
            {
              "type": "paragraph",
              "text": "Setiap skenario pengujian memuat fitur yang diuji, hasil yang diharapkan, hasil aktual, dan status pengujian. Status PASS diberikan apabila hasil aktual sesuai dengan hasil yang diharapkan, sedangkan status FAIL diberikan apabila hasil aktual belum sesuai. Skenario tersebut selanjutnya digunakan sebagai acuan dalam pelaksanaan pengujian menggunakan metode Black Box Testing"
            },
            {
              "type": "subheading",
              "code": "4.4.3",
              "title": "Black Box Testing"
            },
            {
              "type": "paragraph",
              "text": "Pengujian Sistem Informasi MEDIKARA Baiturrahman dilakukan menggunakan metode Black Box Testing. Pengujian ini bertujuan untuk mengetahui kesesuaian fungsi sistem berdasarkan masukan dan keluaran tanpa memeriksa struktur kode program secara langsung. Pengujian dilakukan dengan menjalankan setiap fitur berdasarkan skenario yang telah disusun, kemudian membandingkan hasil aktual dengan hasil yang diharapkan."
            },
            {
              "type": "paragraph",
              "text": "Pengujian dilakukan terhadap 71 skenario yang mencakup fungsi login, dashboard, persuratan, sertifikat dan piagam, arsip digital, gudang umum, aset dan inventaris, laporan, pengaturan sistem, serta integrasi Backend/API dan basis data PostgreSQL. Hasil pengujian awal menunjukkan bahwa 67 skenario memperoleh status PASS, sedangkan 4 skenario memperoleh status FAIL. Rincian hasil pengujian awal ditampilkan pada Tabel 4.20."
            },
            {
              "type": "table",
              "title": "Tabel 4.20 — Skenario dan Hasil Pengujian Black Box Sistem Informasi MEDIKARA Baiturrahman",
              "headers": [
                "No.",
                "Fitur yang Diuji",
                "Hasil yang Diharapkan",
                "Hasil Aktual yang Dicatat",
                "Status"
              ],
              "rows": [
                [
                  "1",
                  "Login valid",
                  "Pengguna berhasil masuk ke sistem.",
                  "Sistem menerima kredensial valid dan membuka dashboard.",
                  "PASS"
                ],
                [
                  "2",
                  "Login tidak valid",
                  "Sistem menolak login.",
                  "Sistem menolak kredensial tidak valid.",
                  "PASS"
                ],
                [
                  "3",
                  "Validasi login kosong",
                  "Sistem menampilkan validasi.",
                  "Sistem menampilkan validasi pada kolom login.",
                  "PASS"
                ],
                [
                  "4",
                  "Logout",
                  "Pengguna keluar dari sistem.",
                  "Sistem menjalankan proses logout.",
                  "PASS"
                ],
                [
                  "5",
                  "Dashboard",
                  "Ringkasan data dan navigasi tampil.",
                  "Dashboard menampilkan ringkasan dan navigasi.",
                  "PASS"
                ],
                [
                  "6",
                  "Tambah surat masuk",
                  "Data surat masuk Data tersimpan.",
                  "surat masuk tersimpan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "7",
                  "Edit surat masuk",
                  "Perubahan data tersimpan.",
                  "Perubahan surat masuk tersimpan.",
                  "PASS"
                ],
                [
                  "8",
                  "Hapus surat masuk",
                  "Data terhapus dari daftar.",
                  "Data surat masuk terhapus dari daftar.",
                  "PASS"
                ],
                [
                  "9",
                  "Pencarian surat masuk",
                  "Data yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "10",
                  "Filter surat masuk",
                  "Daftar menyesuaikan filter.",
                  "Daftar menampilkan data sesuai filter.",
                  "PASS"
                ],
                [
                  "11",
                  "Lampiran masuk",
                  "surat Lampiran dikelola fungsi.",
                  "dapat Pengelolaan lampiran sesuai berjalan pengujian.",
                  "PASS sesuai"
                ],
                [
                  "12",
                  "Status surat",
                  "masuk Status ditampilkan.",
                  "terbaru Status diperbarui ditampilkan.",
                  "surat PASS dan"
                ],
                [
                  "13",
                  "Tambah keluar",
                  "surat Data surat keluar tersimpan.",
                  "Data surat tersimpan pengujian.",
                  "keluar PASS sesuai"
                ],
                [
                  "14",
                  "Edit surat keluar",
                  "Perubahan tersimpan.",
                  "data Perubahan keluar tersimpan.",
                  "surat PASS"
                ],
                [
                  "15",
                  "Hapus surat keluar",
                  "Data terhapus dari daftar.",
                  "Data surat terhapus dari",
                  "keluar PASS daftar."
                ],
                [
                  "16",
                  "Nomor otomatis",
                  "surat Nomor surat dibuat sesuai aturan.",
                  "Penomoran berjalan pengujian.",
                  "surat PASS sesuai"
                ],
                [
                  "17",
                  "Validasi surat",
                  "nomor Sistem mencegah nomor duplikat.",
                  "Validasi nomor surat berjalan pengujian.",
                  "PASS sesuai"
                ],
                [
                  "18",
                  "Pencarian keluar",
                  "surat Data yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "19",
                  "Filter surat",
                  "keluar Data ditampilkan sesuai filter.",
                  "Daftar menampilkan data sesuai filter.",
                  "PASS"
                ],
                [
                  "20",
                  "Lampiran keluar",
                  "surat Lampiran dikelola fungsi.",
                  "dapat Pengelolaan lampiran sesuai berjalan pengujian.",
                  "PASS sesuai"
                ],
                [
                  "21",
                  "Tambah sertifikat/piagam",
                  "Data tersimpan.",
                  "Data sertifikat/piagam tersimpan.",
                  "PASS"
                ],
                [
                  "22",
                  "Edit sertifikat/piagam",
                  "Perubahan tersimpan.",
                  "Perubahan tersimpan.",
                  "data PASS"
                ],
                [
                  "23",
                  "Hapus sertifikat/piagam",
                  "Data terhapus daftar.",
                  "dari Data terhapus dari daftar.",
                  "PASS"
                ],
                [
                  "24",
                  "Nomor sertifikat otomatis",
                  "Nomor dibuat sesuai aturan.",
                  "Penomoran sertifikat/piagam berjalan pengujian.",
                  "PASS sesuai"
                ],
                [
                  "25",
                  "Pencarian sertifikat",
                  "Data yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "26",
                  "Tambah arsip",
                  "Data tersimpan.",
                  "arsip Data arsip tersimpan.",
                  "PASS"
                ],
                [
                  "27",
                  "Edit arsip",
                  "Perubahan tersimpan.",
                  "Perubahan informasi arsip tersimpan.",
                  "PASS"
                ],
                [
                  "28",
                  "Hapus arsip",
                  "Data terhapus dari daftar.",
                  "Data arsip terhapus dari daftar.",
                  "PASS"
                ],
                [
                  "29",
                  "Pencarian arsip",
                  "Arsip yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "30",
                  "Kategori arsip",
                  "Arsip ditampilkan sesuai kategori.",
                  "Daftar arsip menyesuaikan kategori.",
                  "PASS"
                ],
                [
                  "31",
                  "Dokumen arsip",
                  "Dokumen dapat diakses sesuai fungsi.",
                  "Akses dokumen berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "32",
                  "Tambah data barang",
                  "Data barang tersimpan.",
                  "Data barang tersimpan.",
                  "PASS"
                ],
                [
                  "33",
                  "Edit data barang",
                  "Perubahan tersimpan.",
                  "Perubahan data barang tersimpan.",
                  "PASS"
                ],
                [
                  "34",
                  "Hapus data barang",
                  "Data terhapus sesuai aturan.",
                  "Data barang terhapus sesuai pengujian.",
                  "PASS"
                ],
                [
                  "35",
                  "Pencarian barang",
                  "Barang yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "36",
                  "Stok barang",
                  "Jumlah stok diperbarui.",
                  "Jumlah stok diperbarui sesuai pengujian.",
                  "PASS"
                ],
                [
                  "37",
                  "Barang masuk",
                  "Stok bertambah sesuai transaksi.",
                  "Penambahan stok berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "38",
                  "Peminjaman barang",
                  "Data peminjaman tersimpan.",
                  "Data peminjaman tersimpan.",
                  "PASS"
                ],
                [
                  "39",
                  "Pengembalian barang",
                  "Data pengembalian dan stok diperbarui.",
                  "Pengembalian dan pembaruan stok berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "40",
                  "Stok minimum",
                  "Barang yang mencapai batas ditandai.",
                  "Informasi batas stok berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "41",
                  "Tambah aset",
                  "Data aset tersimpan.",
                  "Data aset tersimpan.",
                  "PASS"
                ],
                [
                  "42",
                  "Edit aset",
                  "Perubahan tersimpan.",
                  "Perubahan data aset tersimpan.",
                  "PASS"
                ],
                [
                  "43",
                  "Hapus aset",
                  "Data terhapus sesuai aturan.",
                  "Data aset terhapus sesuai pengujian.",
                  "PASS"
                ],
                [
                  "44",
                  "Pencarian aset",
                  "Aset yang sesuai ditampilkan.",
                  "Hasil pencarian sesuai kata kunci.",
                  "PASS"
                ],
                [
                  "45",
                  "Kategori aset",
                  "Data ditampilkan sesuai kategori.",
                  "Daftar aset menyesuaikan kategori.",
                  "PASS"
                ],
                [
                  "46",
                  "Kondisi aset",
                  "Kondisi aset diperbarui.",
                  "Kondisi aset diperbarui sesuai pengujian.",
                  "PASS"
                ],
                [
                  "47",
                  "Relokasi aset",
                  "Riwayat relokasi tersimpan.",
                  "Data relokasi tersimpan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "48",
                  "Pemeliharaan aset",
                  "Catatan pemeliharaan tersimpan.",
                  "Pencatatan pemeliharaan berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "49",
                  "Opname aset",
                  "Hasil opname tersimpan.",
                  "Pencatatan opname berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "50",
                  "Laporan bulanan",
                  "Data sesuai periode.",
                  "Laporan menampilkan data sesuai pengujian.",
                  "PASS"
                ],
                [
                  "51",
                  "Laporan surat masuk",
                  "Rekap surat masuk ditampilkan.",
                  "Rekap surat masuk ditampilkan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "52",
                  "Laporan surat keluar",
                  "Rekap surat keluar ditampilkan.",
                  "Rekap surat keluar ditampilkan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "53",
                  "Laporan gudang",
                  "Data persediaan ditampilkan.",
                  "Laporan persediaan berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "54",
                  "Laporan aset",
                  "Data aset ditampilkan sesuai data tersimpan.",
                  "Laporan aset berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "55",
                  "Filter periode laporan",
                  "Isi laporan menyesuaikan periode.",
                  "Laporan menyesuaikan periode yang dipilih.",
                  "PASS"
                ],
                [
                  "56",
                  "Cetak/ekspor laporan",
                  "Laporan dapat dicetak atau diekspor.",
                  "Fungsi cetak/ekspor berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "57",
                  "Pengaturan profil",
                  "Perubahan tersimpan.",
                  "Perubahan profil berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "58",
                  "Kop dan logo",
                  "Identitas yang diperbarui ditampilkan.",
                  "Pengaturan identitas berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "59",
                  "Pengaturan nomor",
                  "Penomoran mengikuti pengaturan.",
                  "Pengaturan penomoran berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "60",
                  "Pengaturan keamanan",
                  "Perubahan diterapkan sesuai fungsi.",
                  "Pengaturan keamanan berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "61",
                  "Backup data",
                  "Data cadangan dihasilkan.",
                  "Proses pencadangan berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "62",
                  "Restore data",
                  "Data dipulihkan sesuai isi cadangan.",
                  "Proses pemulihan berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "63",
                  "GET /api/all",
                  "Seluruh data dikembalikan melalui API.",
                  "Endpoint memberikan respons sesuai pengujian.",
                  "PASS"
                ],
                [
                  "64",
                  "GET /api/store/:key",
                  "Data sesuai kunci dikembalikan.",
                  "Endpoint memberikan data berdasarkan kunci sesuai pengujian.",
                  "PASS"
                ],
                [
                  "65",
                  "POST /api/store/:key",
                  "Sistem memberikan respons penyimpanan.",
                  "Endpoint memberikan respons penyimpanan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "66",
                  "Validasi penyimpanan",
                  "Data diproses sesuai aturan.",
                  "Pemrosesan data berjalan sesuai pengujian.",
                  "PASS"
                ],
                [
                  "67",
                  "Penyimpanan PostgreSQL",
                  "Data dapat dibaca kembali.",
                  "Data dapat dibaca kembali sesuai pengujian.",
                  "PASS"
                ],
                [
                  "68",
                  "Format dokumen SOP",
                  "Dokumen SOP ditampilkan dengan format dan tata yang sesuai kebutuhan.",
                  "Format dan tata letak dokumen SOP masih letak belum sesuai.",
                  "FAIL"
                ],
                [
                  "69",
                  "Penyimpanan tanda tangan digital",
                  "Tanda tangan tetap tersimpan setelah halaman dimuat ulang.",
                  "Tanda tangan kembali ke pengaturan awal setelah halaman di- refresh.",
                  "FAIL"
                ],
                [
                  "70",
                  "Tampilan tanggal surat keluar",
                  "Tanggal surat keluar ditampilkan dengan benar pada dokumen.",
                  "Tanggal pada surat keluar terkadang tidak ditampilkan atau menghilang.",
                  "FAIL"
                ],
                [
                  "71",
                  "Penghapusan cap/stempel",
                  "Sistem menyediakan fitur untuk menghapus cap atau stempel pada dokumen.",
                  "Fitur untuk menghapus atau menghilangkan cap/stempel belum tersedia.",
                  "FAIL"
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil pengujian awal pada Tabel 4.20, sebagian besar fungsi sistem telah berjalan sesuai dengan hasil yang diharapkan. Namun, ditemukan empat skenario yang belum sesuai, yaitu format dan tata letak dokumen SOP, penyimpanan tanda tangan digital, tampilan tanggal pada dokumen surat keluar, serta fitur penghapusan cap atau stempel. Temuan tersebut selanjutnya menjadi dasar untuk melakukan evaluasi dan perbaikan sistem."
            },
            {
              "type": "subheading",
              "code": "4.4.4",
              "title": "Evaluasi Hasil Pengujian"
            },
            {
              "type": "paragraph",
              "text": "Evaluasi dilakukan berdasarkan hasil pengujian awal untuk mengidentifikasi fungsi yang belum berjalan sesuai dengan kebutuhan. Dari 71 skenario yang diuji, terdapat empat skenario berstatus FAIL yang memerlukan perbaikan. Perbaikan dilakukan pada bagian sistem yang mengalami kendala agar fungsi tersebut dapat berjalan sesuai dengan hasil yang diharapkan. Rincian kendala dan perbaikan yang dilakukan disajikan pada Tabel 4.21."
            },
            {
              "type": "table",
              "title": "Tabel 4.21 — Hasil Evaluasi dan Perbaikan Sistem Informasi MEDIKARA Baiturrahman",
              "headers": [
                "No.",
                "Fitur yang Dievaluasi",
                "Kendala yang Ditemukan",
                "Perbaikan yang Dilakukan"
              ],
              "rows": [
                [
                  "1",
                  "Format dokumen SOP",
                  "Format dan tata letak dokumen belum sesuai kebutuhan.",
                  "Melakukan penyesuaian format dan tata letak dokumen SOP."
                ],
                [
                  "2",
                  "Penyimpanan tanda tangan digital",
                  "Tanda tangan kembali ke pengaturan awal setelah halaman dimuat ulang.",
                  "Memperbaiki mekanisme penyimpanan tanda tangan digital agar perubahan tetap tersimpan."
                ],
                [
                  "3",
                  "Tampilan tanggal surat keluar",
                  "Tanggal pada dokumen surat keluar terkadang tidak ditampilkan.",
                  "Memperbaiki proses penampilan tanggal pada dokumen surat keluar."
                ],
                [
                  "4",
                  "Penghapusan cap/stempel",
                  "Belum tersedia fungsi untuk menghapus cap atau stempel.",
                  "Menambahkan fungsi untuk menghapus cap atau stempel pada dokumen."
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil evaluasi tersebut, dilakukan perbaikan terhadap keempat bagian yang belum sesuai. Setelah proses perbaikan selesai, pengujian ulang dilakukan untuk memastikan bahwa setiap fungsi telah berjalan sesuai dengan kebutuhan dan hasil yang diharapkan"
            },
            {
              "type": "subheading",
              "code": "4.4.5",
              "title": "Perbaikan dan Pengujian Ulang"
            },
            {
              "type": "paragraph",
              "text": "Pengujian ulang dilakukan terhadap empat skenario yang sebelumnya memperoleh status FAIL. Pengujian ini bertujuan untuk memastikan bahwa perbaikan yang telah dilakukan dapat mengatasi kendala yang ditemukan pada pengujian awal. Pengujian ulang dilakukan dengan menjalankan kembali fungsi terkait dan membandingkan hasil aktual dengan hasil yang diharapkan. Tabel 4.22 Hasil Pengujian Ulang Sistem Informasi MEDIKARA."
            },
            {
              "type": "table",
              "title": "Tabel 4.22 — Perbaikan Sistem MEDIKARA",
              "headers": [
                "No.",
                "Fitur yang Diuji",
                "Hasil yang Diharapkan",
                "Hasil Pengujian Ulang",
                "Status"
              ],
              "rows": [
                [
                  "1",
                  "Format dokumen SOP",
                  "Dokumen SOP ditampilkan dengan format dan tata letak yang sesuai kebutuhan.",
                  "Format dan tata letak dokumen SOP telah sesuai setelah dilakukan perbaikan.",
                  "PASS"
                ],
                [
                  "2",
                  "Penyimpanan tanda tangan digital",
                  "Tanda tangan tetap tersimpan setelah halaman dimuat ulang.",
                  "Tanda tangan tetap tersimpan setelah halaman dimuat ulang.",
                  "PASS"
                ],
                [
                  "3",
                  "Tampilan tanggal surat keluar",
                  "Tanggal surat keluar ditampilkan dengan benar pada dokumen.",
                  "Tanggal surat keluar berhasil ditampilkan pada dokumen.",
                  "PASS"
                ],
                [
                  "4",
                  "Penghapusan cap/stempel",
                  "Sistem menyediakan fitur untuk menghapus cap atau stempel pada dokumen.",
                  "Fungsi penghapusan cap atau stempel telah tersedia dan berjalan sesuai pengujian.",
                  "PASS"
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil pengujian ulang pada Tabel 4.22, keempat skenario yang sebelumnya memperoleh status FAIL telah berhasil diperbaiki dan mendapatkan status PASS. Dengan demikian, seluruh kendala yang ditemukan pada pengujian awal telah ditangani melalui perbaikan sistem. Selanjutnya, rekapitulasi dilakukan untuk mengetahui hasil akhir pengujian Sistem Informasi MEDIKARA Baiturrahman setelah proses evaluasi, perbaikan, dan pengujian ulang. Dari total 71 skenario pengujian, sebanyak 67 skenario memperoleh status PASS pada pengujian awal, sedangkan empat skenario lainnya berhasil memperoleh status PASS setelah dilakukan perbaikan dan pengujian ulang. Hasil rekapitulasi pengujian sistem disajikan pada Tabel 4.23."
            },
            {
              "type": "table",
              "title": "Tabel 4.23 — Rekapitulasi Hasil Pengujian Sistem Informasi MEDIKARA Baiturrahman",
              "headers": [
                "No.",
                "Keterangan",
                "Jumlah"
              ],
              "rows": [
                [
                  "1",
                  "Total skenario pengujian",
                  "71"
                ],
                [
                  "2",
                  "Skenario berstatus PASS",
                  "71"
                ],
                [
                  "3",
                  "Skenario berstatus FAIL",
                  "0"
                ],
                [
                  "4 Persentase",
                  "Persentase kesesuaian Kesesuaian = Jumlah Skenario Jumlah Skenario yang",
                  "100% PASS ×100% Telah Diuji"
                ]
              ]
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan data pengujian, perhitungan persentase kesesuaian adalah sebagai berikut:"
            },
            {
              "type": "paragraph",
              "text": "71×100%=100% Hasil rekapitulasi menunjukkan bahwa seluruh 71 skenario pengujian telah memperoleh status PASS setelah dilakukan perbaikan dan pengujian ulang, dengan persentase kesesuaian sebesar 100%. Hasil tersebut menunjukkan bahwa fungsi- fungsi Sistem Informasi MEDIKARA Baiturrahman yang tercakup dalam skenario pengujian telah berjalan sesuai dengan hasil yang diharapkan."
            }
          ]
        },
        {
          "id": "bab4-4.5",
          "code": "4.5",
          "title": "Deployment Sistem",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Tahap deployment merupakan tahap penerapan sistem yang telah melalui proses integrasi, pengujian, dan perbaikan. Pada tahap ini, Sistem Informasi MEDIKARA Baiturrahman diterapkan melalui platform Vercel agar dapat diakses menggunakan alamat website tanpa harus dijalankan secara langsung melalui lingkungan pengembangan."
            },
            {
              "type": "subheading",
              "code": "4.5.1",
              "title": "Penerapan Aplikasi melalui Vercel"
            },
            {
              "type": "paragraph",
              "text": "Penerapan aplikasi dilakukan menggunakan platform Vercel dengan menghubungkan proyek sistem ke repositori kode sumber. Selanjutnya, dilakukan konfigurasi deployment, termasuk pengaturan variabel lingkungan yang diperlukan agar frontend dapat terhubung dengan Backend/API dan basis data PostgreSQL. Setelah proses deployment berhasil, Vercel menyediakan alamat website yang digunakan untuk mengakses Sistem Informasi MEDIKARA Baiturrahman. Tampilan status deployment pada Vercel ditunjukkan pada Gambar 4.33."
            },
            {
              "type": "figure",
              "src": "/src/assets/images/medikara_vercel_deploy.png",
              "title": "Status Production Deployment Vercel",
              "caption": "Gambar 4.33 — Status Production Deployment MEDIKARA pada Dasbor Vercel (hal. 101)"
            },
            {
              "type": "subheading",
              "code": "4.5.2",
              "title": "Pemeriksaan Akses dan Fungsi Sistem"
            },
            {
              "type": "paragraph",
              "text": "Setelah aplikasi berhasil diterapkan, dilakukan pemeriksaan dengan mengakses sistem melalui alamat website hasil deployment. Pemeriksaan bertujuan memastikan halaman login dapat ditampilkan, pengguna dapat masuk ke sistem, serta fitur-fitur utama dapat diakses dan berjalan sesuai dengan fungsinya. Pemeriksaan juga dilakukan untuk memastikan komunikasi antara frontend, Backend/API, dan basis data tetap berjalan setelah sistem diterapkan. Tampilan Sistem Informasi MEDIKARA Baiturrahman setelah berhasil diakses melalui alamat deployment ditunjukkan pada Gambar 4.34."
            },
            {
              "type": "subheading",
              "code": "4.5.3",
              "title": "Sistem Siap Digunakan"
            },
            {
              "type": "paragraph",
              "text": "Berdasarkan proses deployment dan pemeriksaan yang telah dilakukan, Sistem Informasi MEDIKARA Baiturrahman berhasil diterapkan melalui Vercel dan dapat diakses menggunakan alamat website yang telah disediakan. Sistem ini menyediakan fitur pengelolaan administrasi dan logistik non-medis yang meliputi persuratan, sertifikat dan piagam, arsip digital, pengelolaan gudang, inventaris aset, serta laporan. Dengan selesainya tahap deployment, sistem telah siap digunakan sebagai sarana pendukung pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut."
            }
          ]
        }
      ]
    },
    {
      "key": "5",
      "label": "Bab 5",
      "romanLabel": "BAB V",
      "title": "Kesimpulan dan Saran",
      "pageRange": "hal. 103–104",
      "summary": "Merangkum pencapaian sistem MEDIKARA Baiturrahman yang telah teruji dan siap digunakan secara operasional, beserta rekomendasi pengembangan lanjutan terkait hak akses, notifikasi stok minimum, pengingat pemeliharaan aset, dan opsi ekspor laporan.",
      "subsections": [
        {
          "id": "bab5-5.1",
          "code": "5.1",
          "title": "Kesimpulan",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil pelaksanaan Kerja Praktik di Klinik Baiturrahman Garut, dapat disimpulkan bahwa pengelolaan administrasi dan logistik non-medis sebelumnya masih dilakukan secara manual dan belum terintegrasi. Kondisi tersebut menyebabkan kendala dalam pencatatan, pencarian dokumen, pengelolaan persuratan, pemantauan persediaan barang, serta pencatatan aset dan inventaris. Hasil observasi dan wawancara terhadap proses kerja yang berlangsung menjadi dasar dalam mengidentifikasi kebutuhan dan menentukan fungsi sistem yang dibangun. Sistem Informasi MEDIKARA Baiturrahman berhasil dirancang dan dibangun dalam bentuk aplikasi berbasis web untuk mendukung pengelolaan administrasi dan logistik non-medis secara terpusat. Sistem menyediakan fitur pengelolaan surat masuk dan surat keluar dengan penomoran otomatis, sertifikat dan piagam, arsip digital, gudang umum, peminjaman dan pengembalian barang, aset dan inventaris, laporan, serta pengaturan sistem yang mencakup pencadangan dan pemulihan data. Pembangunan sistem menerapkan metode Waterfall dengan pendekatan pemodelan berorientasi objek menggunakan Unified Modeling Language (UML). Teknologi yang digunakan meliputi ReactJS dan Vite pada bagian frontend, Backend/API sebagai penghubung pengolahan data, serta PostgreSQL sebagai basis data. Hasil pengujian menggunakan metode Black Box Testing terhadap 71 skenario menunjukkan bahwa pada pengujian awal terdapat 67 skenario berstatus PASS dan 4 skenario berstatus FAIL. Kegagalan tersebut ditemukan pada fungsi pengelolaan dokumen SOP, penyimpanan tanda tangan digital, tampilan tanggal surat keluar, serta penghapusan cap atau stempel. Setelah dilakukan evaluasi, perbaikan, dan pengujian ulang terhadap skenario yang belum sesuai, seluruh 71 skenario berhasil memperoleh status PASS. Hasil akhir tersebut menunjukkan persentase kesesuaian pengujian sebesar 100% berdasarkan skenario dan hasil yang diharapkan."
            },
            {
              "type": "paragraph",
              "text": "Sistem Informasi MEDIKARA Baiturrahman telah berhasil diterapkan melalui platform Vercel dan dapat diakses menggunakan alamat website. Berdasarkan hasil pembangunan, pengujian, dan deployment, sistem telah memenuhi kebutuhan fungsional yang diidentifikasi dalam pelaksanaan Kerja Praktik serta dapat digunakan sebagai sarana pendukung pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman Garut. Penerapan sistem ini diharapkan dapat membantu petugas dalam melakukan pencatatan, penyimpanan, pencarian, dan pemantauan data secara lebih terstruktur dan terpusat."
            }
          ]
        },
        {
          "id": "bab5-5.2",
          "code": "5.2",
          "title": "Saran",
          "blocks": [
            {
              "type": "paragraph",
              "text": "Berdasarkan hasil pembangunan dan pengujian Sistem Informasi MEDIKARA Baiturrahman, terdapat beberapa saran yang dapat dijadikan bahan pertimbangan untuk penerapan dan pengembangan sistem selanjutnya."
            },
            {
              "type": "paragraph",
              "text": "Pihak Klinik Baiturrahman diharapkan dapat memanfaatkan sistem ini sebagai sarana pendukung pengelolaan administrasi dan logistik non-medis. Sebelum digunakan dalam kegiatan operasional secara menyeluruh, perlu dilakukan penyesuaian dengan prosedur kerja yang berlaku serta pemberian arahan kepada Admin/Petugas agar sistem dapat digunakan sesuai dengan kebutuhan klinik."
            },
            {
              "type": "paragraph",
              "text": "Dalam penggunaan sistem, keamanan akun dan data yang tersimpan perlu diperhatikan. Pencadangan data secara berkala juga disarankan untuk mengurangi risiko kehilangan data serta menjaga ketersediaan informasi apabila terjadi gangguan pada sistem."
            },
            {
              "type": "paragraph",
              "text": "Bagi pengembang selanjutnya, Sistem Informasi MEDIKARA Baiturrahman masih dapat disempurnakan melalui penambahan pengaturan hak akses pengguna yang lebih terperinci, pencatatan aktivitas pengguna, serta peningkatan keamanan proses autentikasi. Selain itu, pengembangan fitur dapat diarahkan pada penambahan notifikasi stok minimum barang gudang, pengingat jadwal pemeliharaan aset, serta penyempurnaan laporan melalui penambahan pilihan filter dan format ekspor sesuai kebutuhan klinik."
            }
          ]
        }
      ]
    }
  ],
  "bibliography": [
    "Adhi, A. A. K., & Pantjarani, AruWibowo, K. A. T. (2024). Perancangan Sistem Informasi Inventarisasi. Indonesian Journal of Information Technology and",
    "Computing, 4(2), 2798–9216.",
    "Alvianto, V. H., & Situmorang, P. P. (2022). Sistem Digital Manajemen Aset Berbasis Web. KALBISIANA : Jurnal Mahasiswa Institut Teknologi Dan Bisnis Kalbis, 8(3), 2803–2811.",
    "Amartya, I. B. G., Dwidasmara, I. B. G., & Kadnyanan, I. (2022). Pembangunan Sistem Informasi Peminjaman Ruangan Dan Kendaraan Berbasis Website Di Kantor Walikota Denpasar. Jurnal Pengabdian Informatika, 1(1), 217–222.",
    "Ardiyanto, D., & Prismana, I. P. E. (2022). Implementasi Rancang Bangun Manajemen Aset Berbasis Website di PT Petrokimia Gresik. Journal of Informatics and Computer Science (JINACS), 3(03), 376–383. https://doi.org/10.26740/jinacs.v3n03.p376-383",
    "Armaijn, L., Darmayanti, D., Sonia, B., & Rochmat, H. (2024). Sistem Informasi Pengolahan Data Surat Masuk dan Surat Keluar Berbasis Web pada Kantor Sekretariat Daerah Kabupaten Balangan. 2, 306–312.",
    "Azizah, Farah, N., & Kuswantoro, A. (2021). Pengelolaan Surat Masuk dan Surat Keluar. Pengelolaan Surat Masuk Dan Surat Keluar. Economic Education Analysis Journal, 10(1), 65–81. https://doi.org/10.15294/eeaj.v10i1.42853",
    "Bastian, R. T., Dwi Prasetyo, M. A., & Mulyati. (2023). Pengembangan Aplikasi Persediaan Barang pada Toko Bangunan dengan ReactJS. Klik - Jurnal Ilmu",
    "Komputer, 4(1), 20–28. https://doi.org/10.56869/klik.v4i1.458",
    "Gould, H. (2016). Systems Analysis and Design (Pertama, 2).",
    "Hazanah, E. K., Oktaviani, A., & Nurfalah, R. (2022). Penerapan Model Waterfall Dalam Perancangan Sistem Informasi Berbasis Web Pada Devan Petshop. Jurnal Responsif : Riset Sains Dan Informatika, 4(2), 135–141. https://doi.org/10.51977/jti.v4i2.613",
    "Herlina, H., Lestari, N. S., Suherman, A., & Jalaludin, D. D. (2022). Perancangan Dan Implementasi Sistem Aplikasi Manajemen Arsip Surat Dan Inventaris Sarpras Berbasis Web. Media Jurnal Informatika, 14(2), 104. https://doi.org/10.35194/mji.v14i2.2756",
    "Hidayah, N. A., Studi, P., Informasi, S., & Selatan, K. T. (2024). Nur Aeni Hidayah, Nurlela Rofiqoh, Evaluasi Software Visual Studio Code Menggunakan Metodequetionnaires Nelsen’s Attributes Of Usability (NAU) Jurnal Perangkat Lunak, Volume 6, Nomor 3, Oktober 2024 : 382 – 391 E-ISSN:2685-2594. 6, 382–391.",
    "Hutabri, E., Dasa Putri, A., Informatika, J. T., Teknik, F., Komputer, D., Putera",
    "Batam, U., & Soeprapto -Batam, J. R. (2019). Jurnal Sustainable: Jurnal Hasil Penelitian dan Industri Terapan. 08(02), 57–64.",
    "I Gusti Made Ngurah Desnanjaya, A A Gede Bagus Ariana, I Made Aditya Nugraha,",
    "I. G. A. (2022). Sistem Informasi Persuratan Berbasis Web dan SMS Gateway",
    "I Gusti Made Ngurah Desnanjaya*, A A Gede Bagus Ariana**, I Made Aditya Nugraha***, I Gede Adnyana****. Informatics Journal, 7(1), 1–15.",
    "Mardivta, H., & Herdiansyah, M. I. (2022). Pengelolaan Aset ( Studi Kasus : Satuan Kerja Teknologi Informasi Pt . Bukit Asam , Tbk ). Jurnal Ilmiah MATRIK, 24(1), 1–9.",
    "Marthiawati, N., Kurniawansyah, K., Nugraha, H., Khairunnisa, F., & Jambi, U. M. (2024). Pelatihan Pembuatan UML ( Unified Modelling Language ) Menggunakan Aplikasi Draw . io Pada Prodi Sistem Informasi Universitas Muhammadiyah Jambi Training On Making UML ( Unified Modeling Language ) Using The Draw . io Application In The Information System. 1(2).",
    "Masruroh, S., Fatah, Z., Yunita, I., & Zubairi, A. (2024). Sistem Informasi e- Arsip Surat Masuk Surat Keluar Berbasis Website. JUSTIFY : Jurnal Sistem Informasi Ibrahimy, 2(2), 97–107. https://doi.org/10.35316/justify.v2i2.3104",
    "Mintarsih, M. (2023). Pengujian Black Box Dengan Teknik Transition Pada Sistem Informasi Perpustakaan Berbasis Web Dengan Metode Waterfall Pada SMC Foundation. Jurnal Teknologi Dan Sistem Informasi Bisnis, 5(1), 33–35. https://doi.org/10.47233/jteksis.v5i1.727",
    "Mohamed, A., & Ismail, I. (2022). A Performance Comparative on Most Popular Internet Web Browsers. Procedia Computer Science, 215, 589–597. https://doi.org/10.1016/j.procs.2022.12.061",
    "Narulita, S., Sekarlangit, & Abdillah, M. Z. (2025). Pengembangan Sistem Informasi Verifikasi Online Dengan Algoritma B-Tree Indexing. 30, 141–151.",
    "Nugroho, A. I. A. (2022). Minggir Yogyakarta Berbasis Website Sistem Informasi Universitas AMIKOM Yogyakarta Abstraksi Keywords : Pendahuluan Metode Penelitian Tinjauan Pustaka Metode Penelitian. 3.",
    "Okty Dea Pratama, M., & Suwarni, S. (2022). Pengembangan Prototipe Desain User Interface & User Experience (UI/UX) Pada Aplikasi OSS URINDO Menggunakan FIGMA. Jurnal Teknologi Informasi, 8(2), 155–166. https://doi.org/10.52643/jti.v8i2.2772",
    "Pradesan, I. (2022). Perancangan dan Implementasi Sistem Informasi Manajemen Persediaan Barang Dagang. JuSiTik : Jurnal Sistem Dan Teknologi Informasi",
    "Komunikasi, 2(2), 1–7. https://doi.org/10.32524/jusitik.v2i2.434",
    "Pratama, F., & Farisi, A. (2025). Analisis Perbandingan Kinerja Backend API Menggunakan PHP, Golang, dan JavaScript. Techno.Com, 24(1), 153–165. https://doi.org/10.62411/tc.v24i1.12080",
    "Putri, S. J., Putri, D. G. P., & Putra, W. H. N. (2024). Analisis Komparasi pada Teknik Black Box Testing (Studi Kasus: Website Lars). Journal of Internet and Software Engineering, 5(1), 23–28. https://doi.org/10.22146/jise.v5i1.9446",
    "Rizzi, G., Magazzù, G., Sormani, A., Pulerà, F., Scalena, D., & Fersini, E. (2025). Uncovering Unsafety Traits in Italian Language Models. CEUR Workshop",
    "Proceedings, 4112.",
    "Rohmad Khoirudin, R., & Putri, D. A. P. (2022). Sistem Informasi Pengarsipan Surat Berbasis Website. Abdi Teknoyasa, 3(1), 77–85. https://doi.org/10.23917/abditeknoyasa.v3i1.455",
    "Saravanos, A., & Curinga, M. X. (2023). Simulating the Software Development Lifecycle: The Waterfall Model. Applied System Innovation, 6(6). https://doi.org/10.3390/asi6060108",
    "Setiawan, R., Sugihartanti, N. P., & Ibadurrahman, M. I. (2024). Sistem Manajemen Gudang Bebasis Web dengan Teknologi Barcode Scanner pada Industri Manufaktur : Sebuah Kajian Literatur Web-based Warehouse Management System using Barcode Scanner Technology in Manufacturing Industries : A Literature Review Pendahuluan Da. 124–135.",
    "Sinlae, F., Nurcholis, Ilyas Ahmad Dafianto, & Setya Maulana, R. (2024). Aplikasi Web Tanpa Server menggunakan Vercel. Jurnal Siber Multi Disiplin, 2(2), 98–106. https://doi.org/10.38035/jsmd.v2i2.171",
    "Sumarno, & Suliyati, T. (2021). Budaya Peduli Arsip Dalam Pengelolaan Arsip Digital Berbasis Web: Studi Kasus Pada Kantor Lembaga Layanan Pendidikan Tinggi Wilayah Vi Jawa Tengah. ENDOGAMI: Jurnal Ilmiah Kajian",
    "Antropologi, 5(1), 56–65.",
    "Sunarsa, T., Ridwan, M., Cahyono, A., Elektronika, T., Tunggal, G., & Maulana,",
    "A. (2024). Perancangan Unified Modelling Language Sistem Informasi Surat Jalan dan Lembaran Permintaan Perbaikan Berbasis Website. Jurnal Instrumentasi Dan Teknologi Informatika (JITI), 6(1), 46–59.",
    "Trillo-Montero, D., Cosano-Lucena, S., Gonzalez-Redondo, M., Luna-Rodriguez,",
    "J. J., & Santiago, I. (2023). Design and Development of a Relational Database Management System (RDBMS) with Open Source Tools for the Processing of Data Monitored in a Set of Photovoltaic (PV) Plants. Applied Sciences (Switzerland), 13(3). https://doi.org/10.3390/app13031357",
    "Voutama, A. (2022). Sistem Antrian Cucian Mobil Berbasis Website Menggunakan Konsep CRM dan Penerapan UML. Komputika : Jurnal Sistem Komputer, 11(1), 102–111. https://doi.org/10.34010/komputika.v11i1.4677",
    "Winarno, A., Zakaria, H., Zaelani, A. U., & Ardhiansyah, M. (2023). Rancang Bangun System Informasi Pelayanan Dan Konsultasi Berbasis Web Menggunakan Model Waterfall ( Studi Kasus : Klinik Pratama dr . JO ). 1(4), 1029–1040.",
    "ZamZami, M. R., Wibowo, N. C., Ana Wati, S. F., Ghozali, I., & Imawan, M. R. (2024). Rancang Bangun Sistem Informasi Mini Perpustakaan Berbasis Web Menggunakan Metode Waterfall. Jutekdisi, 3(1), 77–83. https://doi.org/10.47024/jutekdisi.v3i1.1201"
  ]
};
