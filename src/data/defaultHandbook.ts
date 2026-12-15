import type { CitationEntry, HandbookData } from '../types/handbook';

export const DEFAULT_CITATIONS: CitationEntry[] = [
  {
    id: 'cit-1',
    citation:
      'Laporan Kerja Praktik v9 (2026). Allisa Nurgandini (2307012) & Ai Sena Marlina (2307017), FIKOM Institut Teknologi Garut. "Rancang Bangun Sistem Informasi Pengelolaan Administrasi dan Logistik Non-Medis Klinik Baiturrahman Garut (MEDIKARA)".',
    topic: 'Dokumen Induk Laporan KP, Bab I–V & Lampiran A–E',
    reportLocation: 'Hal. 1–202 · Surat Pengantar 1902/ITG/KP/IX/2026',
  },
  {
    id: 'cit-2',
    citation:
      'Armaijn, M., et al. (2024). Digitalisasi pengelolaan surat masuk, surat keluar, dan pengarsipan dokumen administrasi berbasis web (hal. 306–312).',
    topic: 'Digitalisasi Persuratan & Efisiensi Penelusuran Arsip',
    reportLocation: 'Bab 2.4 & Daftar Pustaka (hal. 15–20, 105)',
  },
  {
    id: 'cit-3',
    citation:
      'Azizah, N., Farah, S., & Kuswantoro, A. (2021). Sistem Informasi Kearsipan Elektronik Berbasis Web. Economic Education Analysis Journal, 10(1), 65–81. DOI: 10.15294/eeaj.v10i1.42853.',
    topic: 'Kearsipan Elektronik & Klasifikasi Arsip Digital',
    reportLocation: 'Bab 2.4 & Daftar Pustaka (hal. 21, 105)',
  },
  {
    id: 'cit-4',
    citation:
      'Narulita, S., Sekarlangit, A., & Abdillah, R. (2025). Pengelolaan Penerbitan Sertifikat dan Piagam Berbasis Sistem Informasi (Vol. 30, hal. 141–151).',
    topic: 'Modul Piagam & Sertifikat Kegiatan/PKL',
    reportLocation: 'Bab 2.4 & Daftar Pustaka (hal. 20, 107)',
  },
  {
    id: 'cit-5',
    citation:
      'Herlina, H., et al. (2022). Sistem Informasi Arsip, Inventaris, dan Dashboard Pelaporan Operasional. Media Jurnal Informatika, 14(2), 104.',
    topic: 'Integrasi Arsip, Inventaris & Dashboard Ringkasan',
    reportLocation: 'Bab 2.2 & Daftar Pustaka (hal. 12, 106)',
  },
  {
    id: 'cit-6',
    citation:
      'Setiawan, R., Sugihartanti, S., & Ibadurrahman, M. (2024). Manajemen Logistik Gudang dan Pengendalian Stok Barang Berbasis Web.',
    topic: 'Modul Gudang Umum (Stok Masuk/Keluar, Permintaan & Peminjaman)',
    reportLocation: 'Bab 2.4 & Daftar Pustaka (hal. 22, 108)',
  },
  {
    id: 'cit-7',
    citation:
      'Ardiyanto, D., & Prismana, I. G. L. P. E. (2022). Sistem Informasi Pengelolaan Aset Tetap dan Inventaris. JINACS, 3(03), 376–383.',
    topic: 'Modul Aset Tetap, Kondisi Aset & Riwayat Relokasi',
    reportLocation: 'Bab 2.4 & Daftar Pustaka (hal. 23–24, 105)',
  },
  {
    id: 'cit-8',
    citation:
      'Winarno, E., et al. (2023). Pengembangan Sistem Informasi Manajemen Klinik Menggunakan Metode Waterfall (Vol. 1, No. 4, hal. 1029–1040).',
    topic: 'Penerapan Metodologi Waterfall pada Lingkungan Klinik',
    reportLocation: 'Bab 1.1 & Bab 2.3 (hal. 2, 14, 108)',
  },
  {
    id: 'cit-9',
    citation:
      'Saravanos, A., & Curinga, M. X. (2023). Simulating the Software Development Lifecycle: The Waterfall Model. Applied System Innovation, 6(6). DOI: 10.3390/asi6060108.',
    topic: 'Kerangka Tahapan Sekuensial Waterfall (Analysis–Maintenance)',
    reportLocation: 'PPT Slide 06 · Bab 2.3 & Gambar 2.2 (hal. 13–15, 107)',
  },
  {
    id: 'cit-20',
    citation:
      'Gould, H. (2016). Systems Analysis and Design. Bookboon (Pendekatan Berorientasi Objek / Object-Oriented Approach & Pemodelan UML).',
    topic: 'Pendekatan Berorientasi Objek (OOAD) & Unified Modeling Language',
    reportLocation: 'PPT Slide 06 · Bab 2.5 & Daftar Pustaka',
  },
  {
    id: 'cit-10',
    citation:
      'Sunarsa, I. W., et al. (2024). Pemodelan Sistem Informasi Berorientasi Objek Menggunakan Unified Modeling Language (UML). JITI, 6(1), 46–59.',
    topic: 'Pemilihan 4 Diagram UML (Use Case, Activity, Sequence, Class)',
    reportLocation: 'Bab 2.5 & Bab 4.2 (hal. 25, 57–71, 108)',
  },
  {
    id: 'cit-11',
    citation:
      'Voutama, A. (2022). Perancangan Sistem Informasi Berbasis Object-Oriented Analysis and Design (OOAD) dan UML. Komputika, 11(1), 102–111.',
    topic: 'Konsistensi Alur Aktor, Aktivitas, & Kelas Data pada UML',
    reportLocation: 'Bab 2.5 & Bab 4.2 (hal. 25–30, 108)',
  },
  {
    id: 'cit-12',
    citation:
      'Hutabri, E., Dasa Putri, A., & Soeprapto, F. (2019). Standarisasi Notasi dan Simbol Diagram Unified Modeling Language. Jurnal Sustainable, 08(02), 57–64.',
    topic: 'Standar Simbol Use Case, Activity, Sequence & Class Diagram',
    reportLocation: 'Bab 2.5 Tabel 2.2–2.5 (hal. 26–31, 106)',
  },
  {
    id: 'cit-13',
    citation:
      'Okty Dea Pratama, A., & Suwarni, E. (2022). Perancangan Prototipe Antarmuka Pengguna (UI/UX) Menggunakan Figma. Jurnal Teknologi Informasi, 8(2), 155–166.',
    topic: 'Prototipe Antarmuka Web & Tata Letak Dashboard di Figma',
    reportLocation: 'Bab 2.7.3 & Gambar 4.8 (hal. 34, 73, 107)',
  },
  {
    id: 'cit-14',
    citation:
      'Bastian, A., Dwi Prasetyo, B., & Mulyati, S. (2023). Pengembangan Frontend Aplikasi Web Interaktif Menggunakan ReactJS. Klik, 4(1), 20–28.',
    topic: 'Arsitektur Komponen ReactJS + Vite pada Antarmuka MEDIKARA',
    reportLocation: 'Bab 2.7.6 & Bab 4.3 (hal. 37, 75, 105)',
  },
  {
    id: 'cit-15',
    citation:
      'Pratama, R., & Farisi, A. (2025). Implementasi RESTful API Berbasis JavaScript (GET, POST, PUT, DELETE) untuk Layanan Web Modern. Techno.Com, 24(1), 153–165.',
    topic: 'Desain Endpoint Serverless /api/all, /api/store/:key & /api/bulk',
    reportLocation: 'Bab 2.7.10 & Bab 4.3–4.4 (hal. 40, 78–79, 91–92, 107)',
  },
  {
    id: 'cit-16',
    citation:
      'Trillo-Montero, D., et al. (2023). Relational Database Management and JSONB Semi-Structured Persistence in PostgreSQL. Applied Sciences, 13(3).',
    topic: 'Basis Data PostgreSQL (Aiven) & Tabel app_storage Bertipe JSONB',
    reportLocation: 'Bab 2.7.8 & Gambar 4.6 (hal. 38, 72, 108)',
  },
  {
    id: 'cit-17',
    citation:
      'Sinlae, F., et al. (2024). Deployment Aplikasi Web Serverless pada Platform Cloud Vercel. JSMD, 2(2), 98–106.',
    topic: 'Deployment Produksi Vercel (sibakti-nine.vercel.app) & Limit Payload',
    reportLocation: 'Bab 2.7.9 & Bab 4.5 (hal. 39, 100–102, 108)',
  },
  {
    id: 'cit-18',
    citation:
      'Mintarsih, M. (2023). Penerapan Metode Black Box Testing untuk Pengujian Fungsional Sistem Informasi. JTEKSIS, 5(1), 33–35.',
    topic: 'Metodologi Pengujian Black Box Tanpa Memeriksa Kode Internal',
    reportLocation: 'Bab 2.6 & Bab 4.4 (hal. 31–32, 93, 107)',
  },
  {
    id: 'cit-19',
    citation:
      'Putri, N. A., Putri, D. S., & Putra, R. (2024). Evaluasi Kelayakan Sistem Menggunakan Persentase Kesesuaian Skenario Black Box Testing. JISE, 5(1), 23–28.',
    topic: 'Perhitungan Persentase Kelayakan (71/71 × 100% = 100%)',
    reportLocation: 'Bab 4.4 Tabel 4.20–4.23 (hal. 93–100, 107)',
  },
];

export const DEFAULT_HANDBOOK: HandbookData = {
  contentVersion: 5,
  profile: {
    thesisTitle:
      'Rancang Bangun Sistem MEDIKARA Berbasis Web untuk Pengelolaan Administrasi dan Logistik Non-Medis di Klinik Baiturrahman Garut',
    studentName: 'Allisa Nurgandini & Ai Sena Marlina',
    studentId: '2307012 / 2307017',
    studyProgram: 'Sistem Informasi (S1)',
    institution: 'Institut Teknologi Garut · Klinik Baiturrahman Garut',
    defenseDate: 'Sidang Kerja Praktik · 2026',
    defenseRoom: 'FIKOM Institut Teknologi Garut',
    targetDurationMinutes: 15,
    supervisor1: 'Dr. Dede Kurniadi, S.Kom., M.Kom. (NIDN: 0402098301)',
    supervisor2: 'Nanang Alamsyah, S.T. (Kasi Data & SIM)',
    examiner1: '',
    examiner2: '',
    openingGreeting:
      'Assalamu’alaikum warahmatullahi wabarakatuh. Yang terhormat Bapak dan Ibu Dewan Penguji, serta Bapak Dosen Pembimbing Dr. Dede Kurniadi, S.Kom., M.Kom. Perkenalkan kami Allisa Nurgandini dengan NPM 2307012 bersama Ai Sena Marlina dengan NPM 2307017 dari Program Studi Sistem Informasi Institut Teknologi Garut.\n\nPada kesempatan sidang ini, izinkan kami memaparkan hasil Kerja Praktik kami yang berjudul Rancang Bangun Sistem MEDIKARA Berbasis Web untuk Pengelolaan Administrasi dan Logistik Non-Medis di Klinik Baiturrahman Garut.',
    closingStatement:
      'Demikian pemaparan mengenai Sistem Informasi MEDIKARA Baiturrahman yang telah kami bangun dan terapkan di Klinik Baiturrahman Garut. Besar harapan kami masukan serta arahan dari Bapak dan Ibu Dewan Penguji dapat menyempurnakan sistem maupun laporan Kerja Praktik ini.\n\nTerima kasih atas perhatiannya, kami persilakan sesi tanya jawab. Wassalamu’alaikum warahmatullahi wabarakatuh.',
  },
  sections: [
    {
      id: 'sec-1',
      order: 1,
      slideRef: 'Slide 01–02',
      title: 'Pembukaan & Daftar Pembahasan (A–E)',
      durationMinutes: 1,
      keyMessage:
        'Presentasi ini membahas rancang bangun sistem web MEDIKARA di Klinik Baiturrahman Garut secara runtut melalui lima pokok bahasan dari Latar Belakang hingga Kesimpulan.',
      talkingPoints: [
        'Identitas penyusun sesuai Slide 01: Allisa Nurgandini (2307012) dan Ai Sena Marlina (2307017), di bawah bimbingan Dr. Dede Kurniadi, S.Kom., M.Kom. (NIDN: 0402098301).',
        'Lokasi Kerja Praktik di Klinik Baiturrahman Garut (01 September – 01 Oktober 2026) pada unit Data dan SIM bersama Pembimbing Lapangan Bapak Nanang Alamsyah, S.T.',
        'Daftar pembahasan pada Slide 02 tersusun dalam lima bagian: A. Latar Belakang, B. Tujuan dan Ruang Lingkup Pekerjaan, C. Metodologi Pekerjaan, D. Hasil Pekerjaan, serta E. Kesimpulan.',
      ],
      scriptNotes:
        'Kerja Praktik ini kami laksanakan mulai 1 September hingga 1 Oktober 2026 di Klinik Baiturrahman Garut, tepatnya pada bagian Data dan Sistem Informasi Manajemen di bawah bimbingan Bapak Nanang Alamsyah, S.T.\n\nAgar penyampaian terarah, pembahasan pada presentasi ini kami bagi menjadi lima bagian utama sesuai daftar pembahasan di Slide 02: pertama bagian A yaitu Latar Belakang, kedua bagian B yaitu Tujuan dan Ruang Lingkup Pekerjaan, ketiga bagian C yaitu Metodologi Pekerjaan, keempat bagian D yaitu Hasil Pekerjaan dari analisis hingga deployment, dan yang kelima bagian E yaitu Kesimpulan.',
      evidenceOrData:
        'Penyusun: Allisa Nurgandini (2307012) & Ai Sena Marlina (2307017) · Dosen Pembimbing: Dr. Dede Kurniadi (NIDN 0402098301) · Pembimbing Lapangan: Nanang Alamsyah, S.T. (Kasi Data & SIM) · Periode KP: 01 Sep–01 Okt 2026.',
      references: [
        'PPT Slide 01–02 — Judul presentasi, tim penyusun, NIDN pembimbing, & Daftar Pembahasan A–E.',
        'Laporan KP Bab 1.4 & Lampiran A (hal. 6–7) — Surat Pengantar 1902/ITG/KP/IX/2026 & Surat Balasan 010/SBal/01-10.0/IX/K-BTR/2026.',
      ],
      figures: [
        {
          id: 'fig-1-1',
          src: '/src/assets/images/medikara_logo_klinik.png',
          title: 'Logo Klinik Baiturrahman Garut',
          caption:
            'Gambar 1.1 — Identitas resmi Klinik Baiturrahman Garut ("Melayani dengan Ilmu dan Hati", Bab 1.4 hal. 6).',
        },
        {
          id: 'fig-tim-kp',
          src: '/src/assets/images/medikara_tim_kp.jpg',
          title: 'Dokumentasi Tim Kerja Praktik di Klinik',
          caption:
            'Lampiran E — Tim penyusun bersama Pembimbing Lapangan Bapak Nanang Alamsyah, S.T. (Kasi Data & SIM).',
        },
      ],
      isMastered: true,
    },
    {
      id: 'sec-2',
      order: 2,
      slideRef: 'Slide 03–04',
      title: 'A. Latar Belakang & Solusi Terpusat',
      durationMinutes: 2,
      keyMessage:
        'Operasional klinik 24 jam terhambat oleh pencatatan manual yang tidak terintegrasi dan lambat dilacak, sehingga dibangun web MEDIKARA sebagai pusat kendali administrasi non-medis.',
      talkingPoints: [
        'Klinik Baiturrahman Garut (Jl. Merdeka No. 217, Tarogong Kaler) adalah fasilitas pelayanan kesehatan tingkat pertama yang beroperasi 24 jam penuh termasuk hari libur.',
        'Kegiatan operasional klinik ditopang bagian Data dan SIM yang menangani lima urusan non-medis: persuratan, sertifikat dan piagam, arsip digital, aset tetap/inventaris, serta barang gudang umum.',
        'Kendala di lapangan saat masih manual: data antar-berkas belum terintegrasi, pencarian dokumen fisik membutuhkan waktu lama (rawan penomoran ganda pada buku register), dan pemantauan stok maupun kondisi aset belum terpusat.',
        'Solusi pada Slide 04: merancang dan membangun Sistem Informasi MEDIKARA Baiturrahman berbasis web agar pengelolaan administrasi dan logistik non-medis lebih terstruktur, efisien, dan mudah ditelusuri dari berbagai perangkat.',
      ],
      scriptNotes:
        'Masuk ke bagian A, yaitu Latar Belakang. Klinik Baiturrahman Garut yang berlokasi di Jalan Merdeka Nomor 217 merupakan fasilitas pelayanan kesehatan tingkat pertama yang beroperasi selama 24 jam penuh. Dalam menjalankan operasional sehari-hari, klinik ini didukung oleh bagian Data dan Sistem Informasi Manajemen yang bertanggung jawab atas lima hal non-medis: pengelolaan persuratan, sertifikat dan piagam, arsip digital, aset tetap atau inventaris, serta barang gudang umum.\n\nNamun, dari hasil pengamatan kami di lapangan, proses administrasi tersebut masih dilakukan secara manual menggunakan buku register tulis tangan dan berkas terpisah. Akibatnya muncul tiga kendala utama: pertama, data belum terintegrasi sehingga sulit direkap; kedua, pencarian dokumen membutuhkan waktu lama dan penomoran surat rawan ganda; dan ketiga, pemantauan persediaan barang gudang serta kondisi maupun perpindahan aset belum terpusat.\n\nBerdasarkan permasalahan tersebut, seperti ditunjukkan pada Slide 04, kami membangun Sistem Informasi MEDIKARA Baiturrahman berbasis web sebagai platform terpusat agar seluruh data administrasi dan logistik non-medis menjadi lebih terstruktur, efisien, dan mudah ditelusuri kapan saja.',
      evidenceOrData:
        'Operasional Klinik: 24 Jam · Alamat: Jl. Merdeka No. 217 Garut · Sertifikat Standar: 91203004416170002 · Pimpinan: dr. H. Asep Maryaman · 7 Aspek Masalah & Solusi (Tabel 4.2 hal. 54).',
      references: [
        'PPT Slide 03–04 — Latar belakang operasional 24 jam, bagian Data & SIM, kendala manual, & solusi MEDIKARA web.',
        'Laporan KP Bab 1.1, Gambar 4.1, & Tabel 4.2 (hal. 1–3, 52, 54) — Dokumentasi buku register manual & 7 aspek permasalahan.',
        'Armaijn et al. (2024, hal. 306–312) & Winarno et al. (2023, hal. 1029–1040) — Urgensi digitalisasi administrasi klinik.',
      ],
      figures: [
        {
          id: 'fig-4-1',
          src: '/src/assets/images/medikara_pencatatan_manual.jpg',
          title: 'Buku Register Penomoran Surat Keluar Manual',
          caption:
            'PPT Slide 08 / Gambar 4.1 — Pencatatan surat keluar tulis tangan sebelum MEDIKARA diterapkan (Bab 4.1 hal. 52).',
        },
        {
          id: 'fig-gedung-login',
          src: '/src/assets/images/medikara_login_ui.jpg',
          title: 'Gedung Klinik Baiturrahman & Portal MEDIKARA',
          caption:
            'PPT Slide 03–04 & 20 — Gedung Klinik Baiturrahman Garut sebagai latar portal masuk Sistem Informasi MEDIKARA.',
        },
      ],
      isMastered: true,
    },
    {
      id: 'sec-3',
      order: 3,
      slideRef: 'Slide 05',
      title: 'B. Tujuan & Ruang Lingkup Pekerjaan (8 Modul)',
      durationMinutes: 1,
      keyMessage:
        'MEDIKARA bertujuan menyatukan pencatatan, penyimpanan, pencarian, dan pemantauan administrasi non-medis dalam 8 modul terintegrasi tanpa mencampuri data medis pasien.',
      talkingPoints: [
        'Tujuan utama (Slide 05 kiri): merancang dan membangun web MEDIKARA Baiturrahman untuk membantu petugas melakukan pencatatan, penyimpanan, pencarian, serta pemantauan data administrasi dan operasional non-medis secara terpusat.',
        'Empat modul administrasi pertama (Slide 05 kanan): Dashboard ringkasan aktivitas, Manajemen Persuratan (surat masuk, surat keluar, dan penomoran otomatis untuk 26 jenis surat resmi), Sertifikat & Piagam, serta Arsip Digital.',
        'Empat modul logistik & kontrol berikutnya: Gudang Umum (stok barang, permintaan, peminjaman & pengembalian), Aset & Inventaris (data aset, kondisi Baik/Rusak, serta relokasi antar-ruangan), Laporan rekapitulasi, dan Pengaturan Sistem (termasuk cadangan & pemulihan data).',
        'Batasan tegas proyek: hanya menangani administrasi dan logistik non-medis, sehingga tidak mengelola rekam medis pasien (EMR), resep farmasi, antrean, maupun tagihan klinis.',
      ],
      scriptNotes:
        'Bagian B membahas Tujuan dan Ruang Lingkup Pekerjaan pada Slide 05. Tujuan utama kami adalah merancang dan membangun Sistem Informasi MEDIKARA Baiturrahman berbasis web agar petugas di klinik dapat melakukan pencatatan, penyimpanan, pencarian, dan pemantauan data non-medis secara terpusat dalam satu sistem.\n\nRuang lingkup pekerjaannya mencakup delapan modul yang saling terhubung. Di sisi administrasi terdapat Dashboard untuk melihat ringkasan aktivitas, Manajemen Persuratan untuk surat masuk dan surat keluar dengan penomoran otomatis 26 jenis surat resmi, modul Sertifikat dan Piagam, serta Arsip Digital untuk penyimpanan berkas elektronik.\n\nSedangkan di sisi logistik dan pelaporan terdapat modul Gudang Umum untuk stok, peminjaman, dan pengembalian barang; modul Aset dan Inventaris untuk memantau kondisi dan relokasi aset; modul Laporan rekapitulasi siap cetak; serta Pengaturan Sistem yang dilengkapi fitur cadangan dan pemulihan data. Sebagai batasan yang jelas, sistem ini berfokus khusus pada urusan non-medis sehingga tidak menangani rekam medis pasien maupun layanan farmasi.',
      evidenceOrData:
        '8 Modul Slide 05 · 26 Jenis Surat Resmi (Tabel 2.1) · 10 Kebutuhan Pengguna (Tabel 4.1) · 16 Kebutuhan Fungsional KF01–KF16 (Tabel 4.3) · Batasan: Non-Medis.',
      references: [
        'PPT Slide 05 — Tujuan pekerjaan dan 8 modul Ruang Lingkup Pekerjaan MEDIKARA.',
        'Laporan KP Bab 1.2–1.3 & Tabel 2.1 (hal. 3–5, 19–20) — Tujuan, batasan non-medis, & 26 jenis surat resmi.',
        'Laporan KP Gambar 4.7 (hal. 73) — Struktur navigasi 8 menu utama.',
        'Azizah et al. (2021), Narulita et al. (2025), Setiawan et al. (2024), & Ardiyanto & Prismana (2022).',
      ],
      figures: [
        {
          id: 'fig-nav',
          src: '/src/assets/images/medikara_navigasi_ui.png',
          title: 'Peta Navigasi 8 Modul Utama MEDIKARA',
          caption:
            'Gambar 4.7 — Struktur navigasi aplikasi yang selaras dengan 8 modul ruang lingkup di Slide 05 (Bab 4.2 hal. 73).',
        },
      ],
      isMastered: true,
    },
    {
      id: 'sec-4',
      order: 4,
      slideRef: 'Slide 06–07',
      title: 'C. Metodologi Waterfall, OOAD/UML & WBS',
      durationMinutes: 2,
      keyMessage:
        'Pengembangan mengikuti metode Waterfall yang terstruktur bersama pemodelan berorientasi objek (UML), lalu dipecah menjadi 5 tahapan kerja pada Work Breakdown Structure.',
      talkingPoints: [
        'Metode Waterfall (Slide 06, rujukan Saravanos & Curinga, 2023): dikerjakan bertahap dari Analysis, Design, Implementation, Testing, hingga Maintenance—dipilih karena kebutuhan SOP klinik sudah jelas dan waktu KP terbatas 1 bulan.',
        'Pendekatan Berorientasi Objek & UML (Slide 06, rujukan Gould, 2016): analisis dan perancangan memakai pemodelan UML agar fungsi dan hubungan antarobjek data tergambarkan konsisten sebelum pengkodean.',
        'Work Breakdown Structure / WBS (Slide 07): membagi proyek menjadi 5 tahapan dan aktivitas rinci—1. Analisis Kebutuhan (1.1–1.5), 2. Perancangan Sistem (2.1–2.6), 3. Implementasi (3.1 ReactJS/Vite, 3.2 Backend/API, 3.3 PostgreSQL, 3.4 Fitur MEDIKARA), 4. Integrasi & Pengujian (4.1–4.4), dan 5. Deployment Vercel (5.1–5.3).',
        'Jadwal pelaksanaan KP dikendalikan dengan 4 Milestone (M1–M4) mulai 1 September hingga 1 Oktober 2026 dengan 20 sub-aktivitas Masukan–Proses–Keluaran.',
      ],
      scriptNotes:
        'Selanjutnya bagian C, Metodologi Pekerjaan pada Slide 06 dan 07. Dalam membangun sistem ini kami menggunakan metode Waterfall yang mengacu pada Saravanos dan Curinga tahun 2023. Metode ini berjalan secara bertahap dan berurutan mulai dari Analysis, Design, Implementation, Testing, hingga Maintenance. Kami memilih Waterfall karena kebutuhan administrasi dan SOP di klinik sudah terstruktur jelas sejak awal, sedangkan waktu Kerja Praktik terbatas selama satu bulan.\n\nPada tahap analisis dan perancangan, kami menerapkan pendekatan berorientasi objek dengan pemodelan UML mengacu pada Gould tahun 2016, sehingga fungsi sistem dan hubungan antarobjek datanya terpetakan rapi sebelum masuk ke penulisan kode.\n\nSeluruh rencana kerja tersebut kami rinci pada Slide 07 dalam bentuk Work Breakdown Structure atau WBS menjadi lima tahapan utama: tahap pertama Analisis Kebutuhan dari identifikasi masalah hingga spesifikasi; tahap kedua Perancangan Sistem meliputi empat diagram UML, rancangan basis data PostgreSQL, dan desain UI/UX; tahap ketiga Implementasi ReactJS/Vite, Backend API, basis data, dan seluruh fitur MEDIKARA; tahap keempat Integrasi dan Pengujian Black Box Testing; serta tahap kelima Deployment ke Vercel dan pemeriksaan akses hingga sistem siap digunakan.',
      evidenceOrData:
        'Waterfall: Saravanos & Curinga (2023) · OOAD/UML: Gould (2016) · WBS Slide 07: 5 Tahapan (Aktivitas 1.1–5.3) · Laporan Bab 3: 20 Aktivitas I-P-O & 4 Milestone M1–M4.',
      references: [
        'PPT Slide 06–07 — Metode Waterfall (Saravanos & Curinga, 2023), OOAD & UML (Gould, 2016), & bagan WBS 5 tahapan.',
        'Laporan KP Bab 2.3 Gambar 2.2 & Bab 3 Gambar 3.1–3.2, Tabel 3.1 (hal. 13–15, 41–48).',
        'Winarno et al. (2023, hal. 1029–1040) & Voutama (2022, hal. 102–111).',
      ],
      figures: [
        {
          id: 'fig-waterfall',
          src: '/src/assets/images/medikara_waterfall.png',
          title: 'Model Waterfall (Saravanos & Curinga, 2023)',
          caption:
            'PPT Slide 06 / Gambar 2.2 — Lima tahapan sekuensial metode Waterfall hingga tahap Maintenance (Bab 2.3 hal. 14).',
        },
        {
          id: 'fig-wbs',
          src: '/src/assets/images/medikara_wbs.png',
          title: 'Work Breakdown Structure (WBS) MEDIKARA',
          caption:
            'PPT Slide 07 / Gambar 3.1 — Rincian 5 tahapan pekerjaan proyek dari Analisis hingga Deployment (Bab 3 hal. 41).',
        },
      ],
      isMastered: false,
    },
    {
      id: 'sec-5',
      order: 5,
      slideRef: 'Slide 08',
      title: 'D.1 Hasil: Analisis Kebutuhan',
      durationMinutes: 1,
      keyMessage:
        'Observasi buku register manual dan wawancara bersama bagian Data & SIM memetakan 10 kebutuhan pengguna, 16 kebutuhan fungsional (KF01–KF16), serta 7 kebutuhan nonfungsional.',
      talkingPoints: [
        'Pengumpulan data pada Slide 08 dilakukan melalui observasi langsung di lokasi klinik dan wawancara bersama Kasi Data & SIM Klinik Baiturrahman.',
        'Bukti empiris di sisi kanan slide memperlihatkan buku Daftar Penomoran Surat Keluar (Pebruari 2026) yang masih ditulis tangan sehingga terjadi coretan koreksi dan berisiko menimbulkan nomor kembar.',
        'Hasil analisis kebutuhan merumuskan 10 Kebutuhan Pengguna (Tabel 4.1), 16 Kebutuhan Fungsional KF01–KF16 untuk seluruh modul (Tabel 4.3), dan 7 Kebutuhan Nonfungsional (Tabel 4.4) termasuk pembatasan akses modul sensitif dan dukungan layar PC maupun ponsel.',
      ],
      scriptNotes:
        'Masuk ke bagian D, Hasil Pekerjaan, dimulai dari tahap pertama yaitu Analisis Kebutuhan pada Slide 08. Pada tahap ini kami melakukan observasi langsung terhadap alur kerja administrasi dan mewawancarai bagian Data dan SIM untuk menggali kendala nyata yang dihadapi petugas.\n\nSeperti yang terlihat pada foto dokumentasi di sebelah kanan slide, yaitu buku Daftar Penomoran Surat Keluar bulan Pebruari 2026, pencatatan masih dilakukan dengan tulisan tangan. Terlihat adanya coretan perbaikan dan kerentanan terjadinya nomor surat ganda apabila ada lebih dari satu surat dibuat pada waktu berdekatan.\n\nDari hasil observasi dan wawancara tersebut, kami merumuskan spesifikasi kebutuhan sistem yang menjadi acuan pembangunan MEDIKARA, meliputi 10 kebutuhan pengguna, 16 kebutuhan fungsional dari KF01 sampai KF16 untuk seluruh modul, serta 7 kebutuhan nonfungsional termasuk kemudahan akses dari komputer maupun HP serta pembatasan hak akses pada modul penting.',
      evidenceOrData:
        'Teknik: Observasi & Wawancara · Bukti: Buku Register Pebruari 2026 (Gambar 4.1) · 10 Kebutuhan Pengguna (Tabel 4.1) · 16 Fungsional KF01–KF16 (Tabel 4.3) · 7 Nonfungsional (Tabel 4.4).',
      references: [
        'PPT Slide 08 — Hasil Pekerjaan 1: Analisis Kebutuhan & foto buku register surat keluar manual.',
        'Laporan KP Bab 4.1 Gambar 4.1 & Tabel 4.1–4.4 (hal. 52–56) — Analisis permasalahan & spesifikasi kebutuhan.',
      ],
      figures: [
        {
          id: 'fig-analisis-manual',
          src: '/src/assets/images/medikara_pencatatan_manual.jpg',
          title: 'Bukti Observasi: Buku Register Surat Keluar',
          caption:
            'PPT Slide 08 — Daftar Penomoran Surat Keluar Pebruari 2026 sebelum sistem digital diterapkan.',
        },
      ],
      isMastered: false,
    },
    {
      id: 'sec-6',
      order: 6,
      slideRef: 'Slide 09–16',
      title: 'D.2 Hasil: Perancangan Sistem (4 Diagram UML)',
      durationMinutes: 3,
      keyMessage:
        'Perancangan UML pada Slide 09–16 menjaga ketelusuran penuh antara hak akses aktor (Use Case), alur validasi (Activity), urutan pesan CRUD (5 Sequence), dan 15 kelas data (Class Diagram).',
      talkingPoints: [
        'Slide 09 — Use Case Diagram: memetakan aktor Admin/petugas terhadap 13 fitur utama (Dashboard, Surat Masuk, Surat Keluar, Sertifikat, Arsip Digital, Data Aset & Inventaris, Master Data Aset, Relokasi Aset, Laporan Rekap Aset, Inventaris Barang, Permintaan Keluar, Laporan Bulanan, Pengaturan Sistem) plus Logout, yang semuanya mewajibkan relasi <<include>> Login.',
        'Slide 10 — Activity Diagram: menggambarkan alur Sistem Surat Keluar antara swimlane Admin dan Sistem—dari membuka Dashboard, mengisi Smart Form Surat Resmi, klik "Buat & Lihat Dokumen PDF", hingga validasi form oleh sistem (menampilkan error jika kosong, atau menggenerate PDF & menyimpan ke database jika lengkap).',
        'Slide 11–15 — Lima Sequence Diagram Surat Keluar: memperlihatkan pertukaran pesan antar-objek (Admin, Dashboard View, Surat keluar controller, Surat keluar model, Database) secara terpisah untuk lima operasi: Tambah (Slide 11), Lihat (Slide 12), Download (Slide 13), Edit (Slide 14), dan Hapus (Slide 15).',
        'Slide 16 — Class Diagram: merangkum 15 kelas data inti beserta atribut, operasi, dan relasinya (Pengguna, Lokasi Aktivitas, Pengaturan Sistem, Aset, Pemeliharaan, Relokasi, Opname, Surat Masuk, Surat Keluar, Sertifikat, Arsip Digital, Barang Gudang, Stok Masuk, Stok Keluar, Peminjaman) yang dipetakan ke tabel app_storage PostgreSQL serta desain Figma.',
      ],
      scriptNotes:
        'Tahap kedua adalah Perancangan Sistem pada Slide 09 sampai 16 yang memodelkan sistem ke dalam empat jenis diagram UML.\n\nPertama pada Slide 09 adalah Use Case Diagram. Di sini aktor Admin atau Petugas terhubung ke seluruh fitur utama mulai dari Dashboard, pengelolaan surat masuk dan keluar, sertifikat, arsip digital, gudang umum, aset dan relokasinya, laporan, hingga pengaturan sistem dan logout. Setiap fitur tersebut dihubungkan dengan relasi include Login sebagai gerbang keamanan wajib sebelum mengakses data.\n\nKedua pada Slide 10 adalah Activity Diagram untuk Sistem Surat Keluar yang membagi alur antara Admin dan Sistem. Petugas memilih menu Surat Keluar lalu mengisi Smart Form Surat Resmi dan menekan tombol Buat & Lihat Dokumen PDF. Sistem otomatis memvalidasi kelengkapan isian: bila ada data yang belum lengkap akan tampil pesan error, dan bila lengkap dokumen PDF langsung dibuat, disimpan ke database, dan memperbarui daftar surat.\n\nKetiga pada Slide 11 hingga Slide 15 adalah lima Sequence Diagram untuk fitur Surat Keluar yang merinci komunikasi antara Admin, Dashboard View, Controller, Model, dan Database secara lengkap untuk lima aksi: Slide 11 untuk Tambah data baru, Slide 12 untuk Lihat detail surat, Slide 13 untuk Download dokumen, Slide 14 untuk Edit perubahan, dan Slide 15 untuk Hapus data.\n\nKeempat pada Slide 16 adalah Class Diagram yang membakukan 15 kelas data beserta atribut, fungsi, dan relasinya—mulai dari Pengguna, Log Aktivitas, Pengaturan Sistem, empat kelas Aset dan pemeliharaannya, empat kelas Persuratan dan Arsip, hingga empat kelas Gudang Umum—yang pada implementasinya disimpan terpadu di tabel app_storage PostgreSQL dan dirancang antarmukanya melalui Figma.',
      evidenceOrData:
        'Slide 09: Use Case (13 fitur + Logout, <<include>> Login) · Slide 10: Activity Smart Form · Slide 11–15: 5 Sequence CRUD + Download (pesan 1–63) · Slide 16: Class Diagram (15 Kelas) · Lampiran C: 14 Activity & Sequence Lengkap · DB: app_storage JSONB.',
      references: [
        'PPT Slide 09–16 — Use Case, Activity Diagram Surat Keluar, 5 Sequence Diagram (Tambah/Lihat/Download/Edit/Hapus), & Class Diagram.',
        'Laporan KP Bab 2.5 & Bab 4.2 Gambar 4.2–4.8 (hal. 25–31, 57–73) & Lampiran C (hal. 115–176).',
        'Gould (2016), Sunarsa et al. (2024), Voutama (2022), & Hutabri et al. (2019).',
      ],
      figures: [
        {
          id: 'fig-usecase',
          src: '/src/assets/images/medikara_usecase.png',
          title: '(1) Use Case Diagram MEDIKARA (Slide 09)',
          caption:
            'PPT Slide 09 / Gambar 4.2 — Hak akses Admin/petugas melalui gerbang <<include>> Login untuk seluruh modul.',
        },
        {
          id: 'fig-sequence',
          src: '/src/assets/images/medikara_sequence.png',
          title: '(3) Sequence Diagram Interaksi Sistem (Slide 11–15)',
          caption:
            'Gambar 4.4 — Pola interaksi View–Controller–Model–Database selaras 5 Sequence Tambah–Hapus di PPT.',
        },
        {
          id: 'fig-class',
          src: '/src/assets/images/medikara_class_diagram.png',
          title: '(4) Class Diagram 15 Kelas Inti (Slide 16)',
          caption:
            'PPT Slide 16 / Gambar 4.5 — Pemodelan 15 kelas data, atribut, operasi, dan relasinya (Bab 4.2 hal. 71).',
        },
        {
          id: 'fig-db',
          src: '/src/assets/images/medikara_db_app_storage.png',
          title: 'Skema Tabel PostgreSQL app_storage',
          caption:
            'Gambar 4.6 — Struktur tabel app_storage (key, data jsonb, updated_at) di Aiven PostgreSQL.',
        },
        {
          id: 'fig-figma',
          src: '/src/assets/images/medikara_figma_dashboard.jpg',
          title: 'Prototipe UI/UX Dashboard di Figma',
          caption:
            'Gambar 4.8 — Rancangan awal tampilan dashboard sebelum implementasi kode ReactJS + Vite.',
        },
      ],
      isMastered: false,
    },
    {
      id: 'sec-7',
      order: 7,
      slideRef: 'Slide 17–18',
      title: 'D.3 Hasil: Implementasi Dashboard & Surat Keluar',
      durationMinutes: 2,
      keyMessage:
        'Implementasi ReactJS + Vite tampak pada Dashboard dan Smart Form Surat Keluar bernomor otomatis, serta ditopang 6 modul lainnya dan penyimpanan berlapis ke Aiven PostgreSQL.',
      talkingPoints: [
        'Slide 17 — Tampilan Dashboard: menampilkan sambutan Admin, kartu ringkasan jumlah Surat Masuk dan Surat Keluar, grafik Aktivitas Surat dengan filter 7 Hari, 30 Hari, dan 3 Bulan, daftar Aktivitas Terbaru (termasuk peringatan otomatis stok gudang <= 5), serta bilah menu kiri yang dapat dilipat.',
        'Slide 18 — Tampilan Surat Keluar: dilengkapi Laporan Bulanan Persuratan yang dapat dilihat atau diekspor ke PDF, Word (.docx), dan Cetak, serta fitur Buat Surat Resmi (Smart Form) yang otomatis membentuk nomor surat seperti 007/SKet/01-10.0/XI/K-BTR/2026 dari 26 jenis surat resmi.',
        'Modul lengkap lain dalam aplikasi: Piagam & Sertifikat, Arsip Digital (menyimpan file PDF/Word/Gambar di IndexedDB lewat fileStorage.js), Gudang Umum (stok masuk, keluar, & peminjaman barang dengan akses khusus), Aset Tetap (kode AST-YYYY-XXX, relokasi PIC, & cetak laporan bertanda tangan/stempel digital), serta Pengaturan Cadangan & Pemulihan JSON.',
        'Arsitektur sinkronisasi di balik layar: menggunakan Vercel Serverless API (/api/all, /api/store/:key, /api/bulk), database Aiven PostgreSQL (hasil migrasi dari Neon Free Tier agar tidak terbentur limit kuota 5 GB), serta penyimpanan dual-layer (localStorage + IndexedDB + safe merge-before-push).',
      ],
      scriptNotes:
        'Tahap ketiga adalah Implementasi Sistem yang ditunjukkan pada Slide 17 dan 18. Pada Slide 17, halaman Dashboard dirancang sebagai pusat pantau harian. Di bagian atas tersedia ringkasan jumlah surat masuk dan surat keluar, diikuti grafik aktivitas surat untuk rentang 7 hari, 30 hari, hingga 3 bulan. Di sisi kanan terdapat panel Aktivitas Terbaru yang juga otomatis menampilkan peringatan apabila stok barang gudang menipis, sedangkan menu navigasi seluruh modul berada rapi di sisi kiri.\n\nPada Slide 18, halaman Surat Keluar menampilkan dua fitur utama. Pertama adalah Laporan Bulanan Persuratan yang memungkinkan petugas merekap surat masuk dan keluar lalu langsung mengekspornya ke PDF, Word, atau mencetaknya. Kedua adalah Smart Form Buat Surat Resmi yang mencegah nomor surat ganda melalui generator otomatis, misalnya menghasilkan nomor 007/SKet/01-10.0/XI/K-BTR/2026 sesuai jenis surat dan bulan Romawi berjalan.\n\nSelain dua layar tersebut, modul Sertifikat, Arsip Digital, Gudang Umum, Aset Tetap beserta pelacakan relokasi antar-ruangan dan laporan berstempel digital, hingga Pengaturan Backup dan Restore JSON juga telah selesai diimplementasikan. Di sisi teknis, aplikasi memakai penyimpanan dual-layer antara cache lokal browser dan database Aiven PostgreSQL agar tetap responsif digunakan di PC maupun HP serta aman ketika sinkronisasi antar-perangkat.',
      evidenceOrData:
        'Contoh Nomor: 007/SKet/01-10.0/XI/K-BTR/2026 · 26 Jenis Surat (Tabel 2.1) · Frontend: ReactJS + Vite · API: /api/all, /api/store/:key, /api/bulk · DB: Aiven PostgreSQL JSONB · Sync: mergeCollections & IndexedDB.',
      references: [
        'PPT Slide 17–18 — Tampilan Dashboard & Tampilan Surat Keluar (Smart Form + Laporan Bulanan PDF/Word).',
        'Laporan KP Bab 4.3–4.4 (hal. 75–92) — 7 komponen React (.jsx), Gambar 4.17–4.29, db.js, fileStorage.js, & migrasi Aiven.',
        'Bastian et al. (2023), Pratama & Farisi (2025), Trillo-Montero et al. (2023), & Herlina et al. (2022).',
      ],
      figures: [
        {
          id: 'fig-dash',
          src: '/src/assets/images/medikara_dashboard_ui.png',
          title: 'Tampilan Dashboard MEDIKARA (Slide 17)',
          caption:
            'PPT Slide 17 / Gambar 4.17 — Statistik surat, grafik aktivitas 3 bulan, log terbaru, & peringatan stok.',
        },
        {
          id: 'fig-sk',
          src: '/src/assets/images/medikara_surat_keluar_ui.png',
          title: 'Tampilan Surat Keluar & Smart Form (Slide 18)',
          caption:
            'PPT Slide 18 / Gambar 4.19 — Laporan bulanan (PDF/Word/Cetak) & generator nomor surat otomatis Smart Form.',
        },
        {
          id: 'fig-arsip',
          src: '/src/assets/images/medikara_arsip_digital_ui.png',
          title: 'Modul Arsip Digital',
          caption:
            'Gambar 4.21 — Penyimpanan berkas elektronik klinik (PDF, Word, Gambar) memakai IndexedDB & metadata JSONB.',
        },
        {
          id: 'fig-gudang',
          src: '/src/assets/images/medikara_gudang_ui.png',
          title: 'Modul Gudang Umum',
          caption:
            'Gambar 4.22 — Pengelolaan barang gudang, stok masuk/keluar, & peminjaman barang.',
        },
        {
          id: 'fig-aset',
          src: '/src/assets/images/medikara_aset_ui.png',
          title: 'Modul Aset Tetap & Inventaris',
          caption:
            'Gambar 4.25 — Pencatatan aset tetap kode AST-YYYY-XXX beserta status kondisi & portabilitas.',
        },
        {
          id: 'fig-relokasi',
          src: '/src/assets/images/medikara_relokasi_aset_ui.png',
          title: 'Modul Relokasi Aset',
          caption:
            'Gambar 4.26 — Pelacakan perpindahan aset antar-ruangan beserta petugas PIC.',
        },
        {
          id: 'fig-laporan',
          src: '/src/assets/images/medikara_laporan_aset_ui.png',
          title: 'Laporan Rekapitulasi Aset',
          caption:
            'Gambar 4.27 — Pratinjau cetak laporan resmi dengan kop klinik, 1–3 tanda tangan, & stempel digital.',
        },
        {
          id: 'fig-backup',
          src: '/src/assets/images/medikara_backup_ui.png',
          title: 'Pengaturan Cadangan & Pemulihan (.json)',
          caption:
            'Lampiran D — Fitur Unduh Cadangan (/api/all) dan Pulihkan Database (/api/bulk) di Pengaturan Sistem.',
        },
      ],
      isMastered: false,
    },
    {
      id: 'sec-8',
      order: 8,
      slideRef: 'Slide 19–20',
      title: 'D.4–D.5 Pengujian Black Box (71/71) & Deployment Vercel',
      durationMinutes: 2,
      keyMessage:
        'Pengujian Black Box meningkat dari 67 PASS / 4 FAIL menjadi 71/71 PASS (100%) setelah perbaikan, dan aplikasi aktif dijalankan di platform Vercel.',
      talkingPoints: [
        'Slide 19 — Integrasi & Pengujian (Black Box Testing): menguji 71 skenario fungsional dari sisi masukan dan keluaran tanpa memeriksa kode internal.',
        'Temuan pengujian awal: 67 skenario PASS dan 4 skenario FAIL (butir #68 format tata letak SOP, #69 tanda tangan digital hilang saat halaman di-refresh, #70 tanggal penerbitan surat keluar tidak muncul, dan #71 belum adanya tombol hapus cap/stempel).',
        'Rekap uji ulang (Tabel Slide 19): setelah keempat temuan tersebut diperbaiki dan diuji ulang, Total skenario = 71, PASS = 71, FAIL = 0, sehingga Persentase kesesuaian = 100%, serta divalidasi langsung oleh Kasi Data & SIM.',
        'Slide 20 — Deployment Vercel: sistem diterapkan pada platform Vercel (sibakti-nine.vercel.app) dengan pemeriksaan akses website, berjalannya seluruh fitur utama, serta koneksi Frontend ↔ Backend/API ↔ database Aiven PostgreSQL berenkripsi SSL/TLS dan pembatasan CORS.',
      ],
      scriptNotes:
        'Tahap keempat pada Slide 19 adalah Integrasi dan Pengujian menggunakan metode Black Box Testing untuk menguji kesesuaian masukan dan keluaran dari 71 skenario fungsional di seluruh modul. Pada pengujian putaran awal, sebanyak 67 skenario berhasil PASS dan ditemukan 4 skenario FAIL, yaitu pada kerapian format dokumen SOP, tanda tangan digital yang hilang setelah halaman di-refresh, tanggal surat keluar yang terkadang tidak muncul, serta belum tersedianya fitur menghapus cap stempel.\n\nSetelah keempat temuan tersebut kami evaluasi, perbaiki pada kodenya, dan dilakukan pengujian ulang, seluruh 71 skenario memperoleh status PASS dengan 0 FAIL sehingga persentase kesesuaiannya mencapai 100 persen. Sistem ini juga sudah divalidasi langsung bersama Bapak Nanang Alamsyah, S.T. selaku Kasi Data dan SIM di Klinik Baiturrahman.\n\nTahap kelima pada Slide 20 adalah Deployment melalui platform Vercel. Setelah proses konfigurasi selesai, kami memeriksa langsung akses website dari halaman Login seperti tampak pada slide, memastikan seluruh fitur utama berjalan normal, serta memverifikasi koneksi antara frontend, backend API, dan database Aiven PostgreSQL sudah terhubung dengan aman dan berfungsi dengan baik.',
      evidenceOrData:
        'Uji Awal: 67 PASS, 4 FAIL (#68–#71) · Rekap Slide 19: 71/71 PASS, 0 FAIL, 100% · Platform: Vercel (sibakti-nine.vercel.app) · Keamanan: SSL/TLS PostgreSQL + CORS Resmi.',
      references: [
        'PPT Slide 19–20 — Tabel hasil Black Box Testing (71/71 PASS = 100%) & Deployment platform Vercel.',
        'Laporan KP Bab 4.4 Tabel 4.20–4.23 & Bab 4.5 Gambar 4.33–4.34 (hal. 93–102).',
        'Mintarsih (2023), Putri, Putri, & Putra (2024), & Sinlae et al. (2024).',
      ],
      figures: [
        {
          id: 'fig-vercel',
          src: '/src/assets/images/medikara_vercel_deploy.png',
          title: 'Status Production Deployment pada Vercel',
          caption:
            'Gambar 4.33 — Dasbor Vercel menunjukkan deployment produksi Ready untuk sibakti-nine.vercel.app (Bab 4.5 hal. 101).',
        },
        {
          id: 'fig-login',
          src: '/src/assets/images/medikara_login_ui.jpg',
          title: 'Halaman Login Produksi MEDIKARA (Slide 20)',
          caption:
            'PPT Slide 20 / Gambar 4.16 — Tampilan halaman Login aktif di Vercel dengan latar gedung klinik.',
        },
      ],
      isMastered: false,
    },
    {
      id: 'sec-9',
      order: 9,
      slideRef: 'Slide 21',
      title: 'E. Kesimpulan & Bekal Tanya Jawab',
      durationMinutes: 1,
      keyMessage:
        'Sistem web MEDIKARA berhasil menyatukan pengelolaan administrasi & logistik non-medis Klinik Baiturrahman dengan Black Box 100% PASS dan deployment aktif di Vercel.',
      talkingPoints: [
        'Kesimpulan 1 (Slide 21): Sistem Informasi MEDIKARA Baiturrahman berhasil dibangun berbasis web untuk mendukung pengelolaan administrasi dan logistik non-medis secara terpusat (surat masuk/keluar, sertifikat & piagam, arsip digital, gudang umum, peminjaman/pengembalian barang, aset & inventaris, serta laporan).',
        'Kesimpulan 2 (Slide 21): Berdasarkan pengujian Black Box Testing, seluruh 71 skenario memperoleh status PASS dengan tingkat kesesuaian 100% setelah perbaikan dan pengujian ulang.',
        'Kesimpulan 3 (Slide 21): Sistem telah berhasil diterapkan melalui platform Vercel sehingga dapat diakses langsung melalui website sebagai sarana pendukung pekerjaan Admin/Petugas di Klinik Baiturrahman Garut.',
        'Bekal lisan jika ditanya saran pengembangan (Bab 5.2): adakan pelatihan rutin & backup berkala bagi staf, pindahkan file lampiran besar ke Object Storage (S3/Cloudflare R2), normalisasi tabel relasional jika data mencapai puluhan ribu, serta perinci hak akses multi-peran dengan audit log.',
      ],
      scriptNotes:
        'Sebagai penutup, masuk ke bagian E yaitu Kesimpulan pada Slide 21. Pertama, Sistem Informasi MEDIKARA Baiturrahman berbasis web telah berhasil dibangun untuk mendukung pengelolaan administrasi dan logistik non-medis secara terpusat, mencakup pengelolaan surat masuk dan keluar, sertifikat dan piagam, arsip digital, gudang umum, peminjaman dan pengembalian barang, aset dan inventaris, hingga laporan.\n\nKedua, berdasarkan pengujian menggunakan metode Black Box Testing, seluruh 71 skenario fungsi berhasil memperoleh status PASS dengan tingkat kesesuaian 100 persen setelah dilakukan perbaikan dan pengujian ulang.\n\nKetiga, sistem juga telah berhasil diterapkan melalui platform Vercel dan dapat diakses melalui alamat website sebagai sarana pendukung pekerjaan Admin dan Petugas di Klinik Baiturrahman Garut. Adapun untuk pengembangan ke depan apabila diperlukan, kami juga menyiapkan saran seperti pemisahan file besar ke Object Storage dan normalisasi tabel seiring pertumbuhan data klinik.',
      evidenceOrData:
        'Slide 21: 8 Modul Terintegrasi · 71/71 Black Box PASS (100%) · Live di Vercel · Bekal Saran (Bab 5.2 jika ditanya): Object Storage S3/R2, Normalisasi Tabel, RBAC Granular.',
      references: [
        'PPT Slide 21 — Kesimpulan resmi presentasi Sistem Informasi MEDIKARA Baiturrahman.',
        'Laporan KP Bab 5.1 & 5.2 (hal. 103–104) — Kesimpulan lengkap & saran operasional/pengembangan jangka panjang.',
        'Laporan KP Daftar Pustaka (hal. 105–108) & Lampiran E.',
      ],
      figures: [
        {
          id: 'fig-closing-kp',
          src: '/src/assets/images/medikara_tim_kp.jpg',
          title: 'Dokumentasi Penyelesaian Kerja Praktik di Klinik',
          caption:
            'Lampiran E — Penyerahan dan uji coba Sistem Informasi MEDIKARA kepada Kasi Data & SIM.',
        },
      ],
      isMastered: false,
    },
  ],
  qaItems: [
    {
      id: 'qa-1',
      level: 'Mudah',
      category: 'Implementasi',
      question: 'Apa tujuan utama dibuatnya sistem MEDIKARA?',
      strategy:
        'Untuk mendigitalisasi dan memusatkan 8 modul administrasi serta logistik non-medis Klinik Baiturrahman agar rapi dan mudah dicari, tanpa mencampuri rekam medis pasien.',
      answerDraft:
        'Sesuai Slide 05 dan Bab 1.2 Laporan KP, tujuan utama dibuatnya Sistem Informasi MEDIKARA adalah merancang dan membangun platform web terpusat untuk mendukung petugas dalam melakukan pencatatan, penyimpanan, pencarian, dan pemantauan administrasi serta logistik non-medis di Klinik Baiturrahman Garut.\n\nRuang lingkupnya mencakup 8 modul: Dashboard, Manajemen Persuratan (surat masuk, surat keluar/SOP untuk 26 jenis surat resmi), Sertifikat & Piagam, Arsip Digital, Gudang Umum, Aset & Inventaris, Laporan rekapitulasi, dan Pengaturan Sistem—agar data rapi, bebas duplikasi nomor, dan bisa diakses dari berbagai perangkat tanpa menyentuh rekam medis pasien.',
      referenceSlide: 'Slide 03–05',
      references: [
        'PPT Slide 03–05 — Latar belakang, tujuan, dan 8 modul Ruang Lingkup Pekerjaan.',
        'Laporan KP Bab 1.1–1.3 (hal. 1–5) & Tabel 4.2–4.3 (KF01–KF16, hal. 54–55).',
        'Armaijn et al. (2024, hal. 306–312) — Efisiensi digitalisasi administrasi persuratan.',
      ],
      isReady: true,
    },
    {
      id: 'qa-2',
      level: 'Mudah',
      category: 'Implementasi',
      question: 'Teknologi apa saja yang digunakan dalam membangun sistem ini?',
      strategy:
        'Tampilannya pakai ReactJS + Vite, API backend-nya pakai Vercel Serverless, dan datanya disimpan di Aiven PostgreSQL ditambah cache lokal browser.',
      answerDraft:
        'Seperti tercantum pada WBS Tahap 3 (Slide 07) serta Bab 4.3–4.4, sistem dibangun dalam tiga lapis arsitektur:\n\n1) Frontend menggunakan ReactJS + Vite dengan desain antarmuka responsif hasil rancangan prototipe di Figma;\n2) Backend / API menggunakan Vercel Serverless Functions dengan endpoint RESTful GET /api/all, POST /api/store/:key, POST /api/bulk, dan GET /api/health;\n3) Database menggunakan PostgreSQL yang di-hosting di Aiven (tabel tunggal app_storage bertipe JSONB), dipadukan dengan penyimpanan lokal browser berupa localStorage untuk data teks/JSON dan IndexedDB untuk file lampiran berukuran besar.',
      referenceSlide: 'Slide 07, 17–18 & 20',
      references: [
        'PPT Slide 07 (WBS 3.1–3.3) & Slide 17–20.',
        'Laporan KP Bab 2.7 (hal. 32–40) & Bab 4.2 Gambar 4.6 (hal. 72).',
        'Bastian et al. (2023), Pratama & Farisi (2025), & Trillo-Montero et al. (2023).',
      ],
      isReady: true,
    },
    {
      id: 'qa-3',
      level: 'Mudah',
      category: 'Implementasi',
      question:
        'Kenapa modul Gudang Umum dan Aset Tetap dikunci dengan akses khusus?',
      strategy:
        'Untuk keamanan hak akses agar data stok barang dan aset bernilai milik klinik tidak sembarangan diubah atau dihapus orang yang tidak berwenang.',
      answerDraft:
        'Pembatasan akses khusus diterapkan sebagai pengendalian keamanan dan hak akses (access control) sesuai kebutuhan nonfungsional pada Tabel 4.4 dan relasi <<include>> Login di Use Case Diagram (Slide 09).\n\nTujuannya agar data sensitif seperti stok barang masuk dan keluar gudang umum, harga perolehan, status kondisi aset (Baik, Rusak Ringan, Rusak Berat), serta riwayat relokasi aset antar-ruangan tidak sembarangan diubah atau dihapus oleh pengguna yang tidak berwenang.',
      referenceSlide: 'Slide 05 & 09',
      references: [
        'PPT Slide 05 & Slide 09 (Use Case Diagram <<include>> Login).',
        'Laporan KP Bab 4.1 Tabel 4.4 (hal. 56) & Bab 4.2 Gambar 4.2 (hal. 57).',
        'Ardiyanto & Prismana (2022, hal. 376–383) — Pengendalian pengelolaan aset tetap.',
      ],
      isReady: true,
    },
    {
      id: 'qa-10',
      level: 'Mudah',
      category: 'Implementasi',
      question:
        'Bagaimana cara sistem mencegah terjadinya nomor surat keluar atau SOP yang kembar/ganda?',
      strategy:
        'Sistem punya fungsi penomoran otomatis (generateDocNo) yang menyimpan nomor urut terakhir di koleksi sequences, lalu menggabungkannya dengan kode surat, bulan Romawi, dan tahun.',
      answerDraft:
        'Pada modul Surat Keluar (Slide 18, SuratKeluar.jsx) dan db.js terdapat fungsi generateDocNo(type) yang membaca dan memperbarui urutan nomor terakhir secara terpusat di koleksi sequences.\n\nSetiap kali petugas membuat dokumen baru dari 26 jenis surat resmi (Tabel 2.1, seperti SKet, SBal, ST, atau SOP), nomor urut otomatis bertambah (+1) lalu diformat dengan kode jenis surat, kode unit klinik, bulan Romawi, dan tahun berjalan—contohnya 007/SKet/01-10.0/XI/K-BTR/2026 seperti pada Slide 18—sehingga masalah penomoran ganda di buku register manual (Slide 08) dapat dicegah.',
      referenceSlide: 'Slide 08, 10–11 & 18',
      references: [
        'PPT Slide 08 (Register Manual), Slide 10 (Activity Smart Form), & Slide 18 (Tampilan Surat Keluar).',
        'Laporan KP Bab 2.4 Tabel 2.1 (hal. 19–20) & Bab 4.3 Gambar 4.19 (hal. 75, 83).',
        'Armaijn et al. (2024, hal. 306–312) — Otomatisasi penomoran surat keluar.',
      ],
      isReady: true,
    },
    {
      id: 'qa-11',
      level: 'Mudah',
      category: 'Implementasi',
      question: 'Apa fungsi fitur Arsip Digital dan bagaimana cara kerjanya?',
      strategy:
        'Untuk menyimpan salinan berkas penting (PDF/Word/gambar) agar cepat dicari; datanya disimpan di PostgreSQL, sedangkan isi filenya di IndexedDB browser.',
      answerDraft:
        'Fitur Arsip Digital berfungsi menyimpan, mengategorikan, dan menampilkan pratinjau salinan dokumen penting klinik (PDF, Word, maupun gambar) agar mudah dicari dan dilihat kembali tanpa harus membuka lemari berkas fisik.\n\nCara kerjanya memisahkan dua bagian: metadata arsip (seperti judul, kategori, nomor dokumen, tanggal, dan hak akses) disimpan sebagai JSON di localStorage dan tabel app_storage PostgreSQL, sedangkan isi file binernya disimpan di IndexedDB browser dan disinkronkan melalui fileStorage.js agar tidak memenuhi kuota localStorage yang kecil.',
      referenceSlide: 'Slide 05 & 16',
      references: [
        'PPT Slide 05 (Ruang Lingkup) & Slide 16 (Kelas Arsip Digital pada Class Diagram).',
        'Laporan KP Bab 4.3 Gambar 4.21 (hal. 84).',
        'Azizah, Farah, & Kuswantoro (2021, hal. 65–81) — Sistem informasi kearsipan elektronik.',
      ],
      isReady: true,
    },
    {
      id: 'qa-16',
      level: 'Mudah',
      category: 'Metodologi',
      question:
        'Mengapa tim memilih metode Waterfall dalam pembangunan sistem MEDIKARA?',
      strategy:
        'Karena kebutuhan administrasi klinik sudah jelas sejak awal observasi dan waktu KP hanya 1 bulan, sehingga pengerjaan bertahap lewat WBS lebih terkendali.',
      answerDraft:
        'Sesuai Slide 06 (merujuk Saravanos & Curinga, 2023), metode Waterfall dipilih karena alur kerja serta kebutuhan pengelolaan administrasi dan logistik non-medis di Klinik Baiturrahman sudah memiliki SOP fisik yang jelas sejak observasi dan wawancara awal (Slide 08 & Tabel 4.1–4.4).\n\nSelain itu, waktu Kerja Praktik terbatas satu bulan (1 September – 1 Oktober 2026), sehingga pendekatan bertahap melalui WBS 5 tahapan (Slide 07) dan 4 Milestone (M1–M4) memungkinkan setiap keluaran dari analisis hingga deployment selesai tepat waktu.',
      referenceSlide: 'Slide 06–07',
      references: [
        'PPT Slide 06–07 — Metode Waterfall (Saravanos & Curinga, 2023) & bagan WBS 5 tahapan.',
        'Laporan KP Bab 2.3 Gambar 2.2 (hal. 13–15) & Bab 3 Gambar 3.1–3.2 (hal. 41–44).',
        'Winarno et al. (2023, hal. 1029–1040) — Implementasi Waterfall pada sistem klinik.',
      ],
      isReady: false,
    },
    {
      id: 'qa-18',
      level: 'Menengah',
      category: 'Teori & Pustaka',
      question:
        'Mengapa pemodelan sistem menggunakan 4 diagram UML (Use Case, Activity, Sequence, Class) dan bukan DFD?',
      strategy:
        'Karena aplikasi ReactJS dibangun berbasis komponen dan objek data (Gould, 2016), jadi pemodelan berorientasi objek UML jauh lebih cocok dibanding DFD.',
      answerDraft:
        'Mengacu pada Gould (2016) di Slide 06, kami menggunakan pendekatan berorientasi objek (Object-Oriented Approach) dengan pemodelan UML karena aplikasi web MEDIKARA dibangun memakai ReactJS yang berbasis komponen dan objek data JavaScript, sehingga jauh lebih selaras dibanding DFD prosedural.\n\nKeempat diagram saling melengkapi: Use Case Diagram (Slide 09) memetakan hak akses aktor Admin/petugas; Activity Diagram (Slide 10) merinci alur proses dan validasi Smart Form; lima Sequence Diagram (Slide 11–15) menjelaskan interaksi View–Controller–Model–Database untuk Tambah, Lihat, Download, Edit, dan Hapus; lalu Class Diagram (Slide 16) membakukan 15 kelas entitas beserta relasinya.',
      referenceSlide: 'Slide 06 & 09–16',
      references: [
        'PPT Slide 06 (Gould, 2016) & Slide 09–16 (Use Case, Activity, 5 Sequence, & Class Diagram).',
        'Laporan KP Bab 2.5 Tabel 2.2–2.5 (hal. 25–31) & Bab 4.2 (hal. 57–71).',
        'Sunarsa et al. (2024), Voutama (2022), & Hutabri et al. (2019).',
      ],
      isReady: false,
    },
    {
      id: 'qa-19',
      level: 'Menengah',
      category: 'Hasil & Data',
      question:
        'Bagaimana perhitungan tingkat keberhasilan pengujian Black Box hingga mencapai 100% dan siapa yang memvalidasi sistem?',
      strategy:
        'Dari 71 skenario uji: awalnya 67 PASS & 4 FAIL, setelah diperbaiki menjadi 71/71 PASS (100%), dan divalidasi langsung oleh Kasi Data & SIM klinik.',
      answerDraft:
        'Sesuai tabel pada Slide 19 dan Bab 4.4 Laporan KP (Tabel 4.20–4.23, hal. 93–100), pengujian Black Box mengevaluasi total 71 skenario fungsi tanpa memeriksa kode internal. Pada putaran awal terdapat 67 skenario PASS dan 4 skenario FAIL (#68–#71).\n\nSetelah keempat temuan diperbaiki dan diuji ulang, persentase kesesuaian dihitung memakai rumus (Jumlah Skenario Lulus / Total Skenario) × 100% = (71 / 71) × 100% = 100% PASS. Validasi operasional dilakukan langsung bersama Pembimbing Lapangan Bapak Nanang Alamsyah, S.T. selaku Kasi Data & SIM Klinik Baiturrahman Garut.',
      referenceSlide: 'Slide 19',
      references: [
        'PPT Slide 19 — Tabel rekap Integrasi dan Pengujian (71 skenario, 71 PASS, 0 FAIL, 100%).',
        'Laporan KP Bab 4.4 Tabel 4.20–4.23 (hal. 93–100) & Lampiran E.',
        'Mintarsih (2023, hal. 33–35) & Putri, Putri, & Putra (2024, hal. 23–28).',
      ],
      isReady: true,
    },
    {
      id: 'qa-4',
      level: 'Menengah',
      category: 'Implementasi',
      question:
        'Bagaimana sistem menangani penyimpanan saat internet mati (offline) atau server bermasalah?',
      strategy:
        'Data disimpan dulu di browser (localStorage & IndexedDB) agar aplikasi tetap jalan, baru dikirim ke PostgreSQL—dan kalau gagal, muncul peringatan error.',
      answerDraft:
        'Sistem menggunakan mekanisme penyimpanan berlapis (dual-layer): setiap perubahan data disimpan lebih dahulu ke localStorage browser (dan IndexedDB untuk file lampiran berukuran besar) agar antarmuka tetap responsif meskipun internet sedang putus.\n\nSetelah itu, data dikirim ke server Aiven PostgreSQL melalui endpoint /api/store/:key atau /api/bulk. Apabila koneksi ke server gagal (fallback local_disk) atau kuota penyimpanan lokal penuh, sistem memunculkan notifikasi error (toast) agar petugas mengetahui statusnya dan data tidak hilang diam-diam.',
      referenceSlide: 'Slide 17 & 20',
      references: [
        'PPT Slide 17 (Implementasi) & Slide 20 (Koneksi Frontend–Backend/API–Database saat Deployment).',
        'Laporan KP Bab 4.3–4.4 (hal. 78–79, 91–92).',
        'Pratama & Farisi (2025, hal. 153–165).',
      ],
      isReady: false,
    },
    {
      id: 'qa-5',
      level: 'Menengah',
      category: 'Implementasi',
      question:
        'Bagaimana cara kerja sinkronisasi antar banyak perangkat (multi-device) agar data tidak saling menimpa?',
      strategy:
        'Sebelum mengirim data baru ke server, aplikasi mengambil data terbaru dari server lalu menggabungkannya (merge) berdasarkan ID dan waktu edit terakhir.',
      answerDraft:
        'Pada db.js diterapkan mekanisme safe merge-before-push: sebelum mengirim pembaruan ke PostgreSQL, perangkat mengunduh data terbaru dari server terlebih dahulu lalu menggabungkannya menggunakan fungsi mergeCollections berdasarkan ID/nomor dokumen unik dan timestamp updatedAt paling baru.\n\nSelain itu, sistem menjalankan auto-sync otomatis ketika tab browser kembali aktif (event focus) maupun saat koneksi internet kembali pulih (event online), sehingga data baru dari dua perangkat tetap tersimpan bersama tanpa saling menghapus.',
      referenceSlide: 'Slide 17 & 20',
      references: [
        'Laporan KP Bab 4.3–4.4 (hal. 78–79, 91–92) — Sinkronisasi db.js, /api/all, & /api/bulk.',
        'Trillo-Montero et al. (2023) — Konsistensi JSONB PostgreSQL.',
      ],
      isReady: false,
    },
    {
      id: 'qa-6',
      level: 'Menengah',
      category: 'Implementasi',
      question:
        'Apa langkah keamanan yang diterapkan pada API backend sistem ini?',
      strategy:
        'Koneksi database dienkripsi SSL/TLS, akses API dibatasi lewat CORS khusus domain resmi aplikasi, serta wajib Login untuk seluruh modul.',
      answerDraft:
        'Keamanan pada lapisan API backend dan infrastruktur meliputi tiga langkah utama:\n\n1) Koneksi driver pg.Pool ke database Aiven PostgreSQL melalui variabel lingkungan dienkripsi menggunakan SSL/TLS;\n2) Pembatasan CORS (Access-Control-Allow-Origin) secara ketat hanya untuk domain resmi aplikasi (https://sibakti-nine.vercel.app), sehingga website lain tidak bisa mengakses API secara sembarangan;\n3) Sanitasi payload sebelum disimpan lewat cleanForStorageAndFirebase di /api/bulk serta kewajiban Login pada seluruh modul (Slide 09 & Slide 20).',
      referenceSlide: 'Slide 09 & 20',
      references: [
        'PPT Slide 09 (Use Case <<include>> Login) & Slide 20 (Deployment Vercel & halaman Login).',
        'Laporan KP Bab 4.4 (hal. 91–92) & Bab 4.5 (hal. 100–102).',
        'Sinlae et al. (2024, hal. 98–106).',
      ],
      isReady: false,
    },
    {
      id: 'qa-12',
      level: 'Menengah',
      category: 'Implementasi',
      question:
        'Bagaimana sistem memastikan tampilan tetap nyaman digunakan baik di komputer maupun di HP?',
      strategy:
        'Tampilan dibuat responsif menyesuaikan ukuran layar (menu samping bisa dilipat), dan gulir layar di HP dicegah agar tidak memicu refresh tidak sengaja.',
      answerDraft:
        'Antarmuka dibangun secara responsif menggunakan ReactJS dan aturan CSS adaptif sesuai kebutuhan akses multi-perangkat (Tabel 4.4): di komputer/laptop tersedia sidebar navigasi penuh yang dapat di-collapse (seperti tampak pada Slide 17–18), sedangkan di layar HP tata letak menu, kartu ringkasan, dan formulir menyesuaikan lebar ponsel.\n\nSelain itu, pada index.css diterapkan properti overscroll-behavior-y: contain pada html dan body agar petugas yang membuka lewat HP tidak tidak sengaja memicu muat ulang halaman (pull-to-refresh) saat menggulir daftar ke bawah.',
      referenceSlide: 'Slide 17–18 & 20',
      references: [
        'PPT Slide 17–18 (Tampilan UI) & Slide 20 (Akses website via Vercel).',
        'Laporan KP Bab 4.1 Tabel 4.4 (hal. 56) & Bab 4.3 (hal. 75–90).',
        'Bastian et al. (2023) & Okty Dea Pratama & Suwarni (2022).',
      ],
      isReady: false,
    },
    {
      id: 'qa-13',
      level: 'Menengah',
      category: 'Hasil & Data',
      question:
        'Mengapa pada pengujian awal Black Box terdapat 4 skenario FAIL dan bagaimana penyelesaiannya?',
      strategy:
        '4 bug awal (#68–#71) ada di format SOP, TTD digital hilang saat refresh, tanggal surat tidak muncul, dan belum ada tombol hapus cap—semuanya sudah diperbaiki hingga 71/71 PASS.',
      answerDraft:
        'Sebagaimana disebutkan pada Slide 19 ("Pengujian awal: 67 skenario PASS dan 4 FAIL"), keempat temuan FAIL tersebut tercatat pada skenario nomor #68 sampai #71 di Tabel 4.20 (hal. 93–98):\n\n1) #68 format tata letak dokumen SOP belum rapi;\n2) #69 tanda tangan digital pada pengaturan laporan hilang saat halaman di-refresh;\n3) #70 tanggal penerbitan pada surat keluar terkadang tidak muncul;\n4) #71 belum tersedianya fitur untuk menghapus cap/stempel yang sudah diunggah.\n\nSetelah dilakukan perbaikan kode pada komponen terkait (Tabel 4.21) dan diuji ulang (Tabel 4.22–4.23), seluruh 71/71 skenario lulus (100% PASS).',
      referenceSlide: 'Slide 19',
      references: [
        'PPT Slide 19 — Narasi 67 PASS / 4 FAIL dan rekap akhir 71/71 PASS (100%).',
        'Laporan KP Bab 4.4 Tabel 4.20–4.23 (hal. 93–100).',
        'Putri, Putri, & Putra (2024, hal. 23–28).',
      ],
      isReady: true,
    },
    {
      id: 'qa-7',
      level: 'Sulit',
      category: 'Kritis / Jebakan',
      question:
        'Mengapa sistem sempat mengalami HTTP 500 dan gagal menyimpan saat menggunakan Neon Free Tier, lalu bagaimana solusinya?',
      strategy:
        'Kuota transfer 5 GB/bulan Neon cepat habis karena sistem mengirim seluruh koleksi data tiap kali simpan; solusinya pindah ke Aiven PostgreSQL dan gabung sinkronisasi lewat /api/bulk.',
      answerDraft:
        'Kendala HTTP 500 terjadi karena arsitektur penyimpanan awal mengirim seluruh array koleksi JSON dalam satu payload setiap kali ada perubahan (/api/store/:key) dan mengunduh ulang seluruh data saat inisialisasi (/api/all), sehingga kuota network transfer 5 GB/bulan pada paket gratis Neon cepat habis dan database diblokir sementara.\n\nSolusi yang kami terapkan (Bab 4.4, hal. 91–92) ada tiga: 1) memindahkan database ke Aiven PostgreSQL (kapasitas 1 GB tanpa batasan kuota transfer 5 GB/bulan); 2) menggabungkan sinkronisasi awal menjadi satu transaksi POST /api/bulk agar tidak melebihi batas koneksi serverless; serta 3) menambahkan notifikasi error (toast) dan peringatan kapasitas penyimpanan.',
      referenceSlide: 'Slide 17 & 20',
      references: [
        'Laporan KP Bab 4.4 (hal. 91–92) — Penanganan error database, /api/bulk, & migrasi ke Aiven.',
        'Sinlae et al. (2024, hal. 98–106).',
      ],
      isReady: false,
    },
    {
      id: 'qa-8',
      level: 'Sulit',
      category: 'Kritis / Jebakan',
      question:
        'Bagaimana keterbatasan ukuran file pada arsitektur Vercel Serverless + JSONB ini, dan bagaimana mengatasinya?',
      strategy:
        'Payload Vercel maksimal ~4,5 MB; jadi file besar disimpan di IndexedDB browser dengan batas kirim server ~4 MB, dan ke depan disarankan pakai Object Storage (S3/R2).',
      answerDraft:
        'Vercel Serverless Functions memiliki batas maksimal ukuran payload sekitar 4,5 MB per request. Untuk mengatasinya saat ini, fileStorage.js memisahkan file lampiran berukuran besar ke IndexedDB di browser (bukan di localStorage yang batasnya ~5 MB) dan membatasi unggahan yang dikirim ke server maksimal ~4 MB disertai notifikasi error bila melebihi batas.\n\nUntuk pengembangan jangka panjang jika file lampiran klinik semakin banyak (Bab 5.2, hal. 104), disarankan memindahkan penyimpanan file biner ke Object Storage terpisah seperti Amazon S3 atau Cloudflare R2 sehingga PostgreSQL hanya menyimpan URL referensinya.',
      referenceSlide: 'Slide 20 (Bab 4.4 & 5.2)',
      references: [
        'PPT Slide 20 (Deployment platform Vercel) & Laporan KP Bab 4.4–5.2 (hal. 91–92, 104).',
        'Sinlae et al. (2024, hal. 98–106).',
      ],
      isReady: false,
    },
    {
      id: 'qa-9',
      level: 'Sulit',
      category: 'Hasil & Data',
      question: 'Bagaimana prosedur backup dan restore data pada sistem ini?',
      strategy:
        'Di menu Pengaturan Sistem: Backup mengunduh seluruh data JSON dari /api/all, dan Restore mengunggah ulang file JSON itu lewat /api/bulk.',
      answerDraft:
        'Sesuai modul Pengaturan Sistem yang tercantum di Slide 05 (PengaturanSistem.jsx, Lampiran D), prosedur pencadangan dan pemulihan tersedia langsung di dalam aplikasi:\n\n- Backup: mengunduh seluruh salinan koleksi data JSON dari endpoint GET /api/all secara berkala menjadi berkas .json;\n- Restore: mengunggah kembali berkas JSON cadangan tersebut ke database melalui endpoint POST /api/bulk dalam satu transaksi, atau memanfaatkan sinkronisasi otomatis initDB() yang mendorong data dari localStorage perangkat ke database server yang masih kosong.',
      referenceSlide: 'Slide 05 & 20',
      references: [
        'PPT Slide 05 (Ruang Lingkup Pengaturan Sistem) & Slide 20.',
        'Laporan KP Bab 4.3–4.4 (hal. 75, 78–79, 91–92) & Bab 5.2 (hal. 104).',
      ],
      isReady: false,
    },
    {
      id: 'qa-14',
      level: 'Sulit',
      category: 'Kritis / Jebakan',
      question:
        'Mengapa database PostgreSQL didesain menggunakan satu tabel tunggal app_storage bertipe JSONB alih-alih tabel relasional terpisah per modul?',
      strategy:
        'Agar struktur data di server sama persis dengan cache browser sehingga sinkronisasi & backup JSON cepat selesai dalam KP 1 bulan; kalau data sudah puluhan ribu baris, baru dinormalisasi ke tabel terpisah.',
      answerDraft:
        'Meskipun pada Class Diagram (Slide 16) tergambar 15 kelas domain, di lapisan persistensi PostgreSQL kami memakai tabel tunggal app_storage (key character varying, data jsonb, updated_at timestamptz — Gambar 4.6, hal. 72) agar struktur koleksinya identik dengan localStorage browser. Dengan begitu fungsi sinkronisasi mergeCollections, cleanForStorageAndFirebase, serta cadangan .json dapat berjalan seragam dan cepat dalam waktu KP 1 bulan.\n\nKami menyadari keterbatasannya untuk skala besar: jika jumlah dokumen mencapai puluhan ribu baris, payload JSONB per key akan membesar mendekati batas payload Vercel (4,5 MB). Oleh sebab itu pada Bab 5.2 disarankan menormalisasi tabel menjadi tabel relasional per modul (seperti outgoing_letters, incoming_letters, assets) dengan paginasi LIMIT/OFFSET.',
      referenceSlide: 'Slide 07 & 16',
      references: [
        'PPT Slide 07 (WBS 2.5 & 3.3 PostgreSQL) & Slide 16 (Class Diagram 15 Kelas).',
        'Laporan KP Bab 4.2 Gambar 4.6 (hal. 72) & Bab 5.2 (hal. 103–104).',
        'Trillo-Montero et al. (2023).',
      ],
      isReady: false,
    },
    {
      id: 'qa-15',
      level: 'Sulit',
      category: 'Kritis / Jebakan',
      question:
        'Apa risiko atau keterbatasan paling nyata jika sistem MEDIKARA digunakan jangka panjang oleh banyak staf sekaligus, dan apa rekomendasi pengembangannya?',
      strategy:
        'Ada 3 peningkatan prioritas di Bab 5.2: hak akses multi-peran + audit log, Object Storage untuk file lampiran, dan normalisasi tabel + paginasi.',
      answerDraft:
        'Merujuk Bab 5.2 Laporan KP (hal. 103–104), ada tiga prioritas pengembangan apabila sistem digunakan jangka panjang oleh banyak staf sekaligus:\n\n1) Memperinci hak akses multi-peran (RBAC granular) disertai autentikasi token/session di sisi server dan audit trail lengkap untuk setiap aksi petugas;\n2) Memindahkan file lampiran biner (PDF/foto arsip) ke Object Storage seperti Amazon S3 atau Cloudflare R2 agar tidak membebani payload JSONB maupun limit 4,5 MB Vercel;\n3) Menormalisasi tabel relasional per modul serta memecah endpoint sinkronisasi per halaman (paginasi) agar tidak mengirim satu array koleksi penuh setiap kali ada perubahan.',
      referenceSlide: 'Slide 21 (Bab 5.2)',
      references: [
        'PPT Slide 21 (Kesimpulan) & Laporan KP Bab 5.2 (hal. 103–104).',
        'Pratama & Farisi (2025, hal. 153–165).',
      ],
      isReady: false,
    },
    {
      id: 'qa-17',
      level: 'Sulit',
      category: 'Teori & Pustaka',
      question:
        'Apa nilai kebaruan atau keunggulan praktis MEDIKARA dibanding sistem arsip atau inventaris konvensional lainnya?',
      strategy:
        'Sistem lain biasanya terpisah (arsip saja atau gudang saja), sedangkan MEDIKARA menyatukan semua 8 modul klinik + penomoran otomatis + tetap jalan saat internet tidak stabil.',
      answerDraft:
        'Jika dibandingkan dengan kajian dan sistem terdahulu yang cenderung berdiri sendiri—misalnya sistem e-Arsip surat saja (Armaijn et al., 2024; Azizah et al., 2021), penerbitan sertifikat saja (Narulita et al., 2025), manajemen gudang saja (Setiawan et al., 2024), atau inventaris aset saja (Ardiyanto & Prismana, 2022)—MEDIKARA mengintegrasikan seluruh 8 modul administrasi dan logistik non-medis klinik (Slide 05) ke dalam satu portal terpadu.\n\nSelain mendukung generator nomor otomatis untuk 26 jenis surat resmi (Slide 18) dan cetak laporan berstempel digital, arsitektur dual-layer + safe merge-before-push membuatnya tetap responsif digunakan meski kondisi jaringan internet di klinik sedang tidak stabil.',
      referenceSlide: 'Slide 03–05 & 17–18',
      references: [
        'PPT Slide 03–05 (Masalah & 8 Modul) serta Slide 17–18 (Dashboard & Smart Form).',
        'Laporan KP Bab 2.4 (hal. 15–24) & Bab 4.1 Tabel 4.2 (hal. 54).',
        'Armaijn et al. (2024), Azizah et al. (2021), Narulita et al. (2025), Setiawan et al. (2024), & Ardiyanto & Prismana (2022).',
      ],
      isReady: false,
    },
  ],
  checklist: [
    {
      id: 'chk-1',
      group: 'Berkas & Teknis',
      label:
        'Naskah Laporan KP v9 tercetak, lembar pengesahan, dan sertifikat KP siap',
      done: true,
    },
    {
      id: 'chk-2',
      group: 'Berkas & Teknis',
      label:
        'Aplikasi produksi MEDIKARA (sibakti-nine.vercel.app) & database Aiven PostgreSQL teruji aktif',
      done: true,
    },
    {
      id: 'chk-3',
      group: 'Berkas & Teknis',
      label:
        'Berkas cadangan database JSON (/api/all) dan salinan presentasi PPT 21 slide tersimpan di laptop',
      done: true,
    },
    {
      id: 'chk-4',
      group: 'Berkas & Teknis',
      label:
        'Buku Saku Sidang MEDIKARA sudah dibuka/disalin ke ponsel beserta seluruh visual & rujukan pustaka',
      done: true,
    },
    {
      id: 'chk-5',
      group: 'Latihan & Penyampaian',
      label:
        'Simulasi presentasi penuh 9 bagian (21 slide PPT) selesai di bawah target waktu 15 menit',
      done: false,
    },
    {
      id: 'chk-6',
      group: 'Latihan & Penyampaian',
      label:
        'Hafal alur Slide 09–16 (UML), safe merge-before-push, migrasi Neon -> Aiven, dan Black Box 67->71/71 (100% PASS)',
      done: false,
    },
    {
      id: 'chk-7',
      group: 'Latihan & Penyampaian',
      label:
        'Siapkan catatan kosong dan pulpen untuk mencatat masukan revisi Dewan Penguji',
      done: false,
    },
  ],
  citations: DEFAULT_CITATIONS,
  updatedAt: new Date().toISOString(),
};
