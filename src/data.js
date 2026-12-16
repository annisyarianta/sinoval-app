import { getSubmissions } from './store'

export const IC = {
  home: 'M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  db: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  users:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  clip: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 13l2 2 4-4',
  star: 'M12 3l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 21l1.2-6.5L2.5 9.9 9.1 9z',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  plus: 'M12 5v14M5 12h14',
  up: 'M12 16V4M6 10l6-6 6 6M4 20h16',
  x: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l5 5 9-10',
  chev: 'M6 9l6 6 6-6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  file: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
}

export const STAGES = ['Submitted', 'Review', 'Judging', 'Final announcement', 'Implementation']

const mk = (y, d, n, k, u, s, st, m = 3) => ({ y, d: `${y}-${d}`, n, k, u, s, st, m })

export const YEARS = [2024, 2025, 2026]
export const CURRENT_YEAR = 2026

export const PROJ = [
  mk(
    2026,
    '10-17',
    'Formulir kepatuhan penghentian obat pre-kateterisasi di EMR',
    'Pelayanan',
    'Unit Rawat Jalan JKN',
    1,
    'Accept',
  ),
  mk(
    2026,
    '10-17',
    'E-sign informed consent sewa linen berbasis RFID',
    'Non Pelayanan',
    'Instalasi Sterilisasi Sentral & Laundry',
    2,
    'Accept',
    4,
  ),
  mk(
    2026,
    '10-09',
    'Pengembangan instrumen PROMs pada rekam medis elektronik',
    'Pelayanan',
    'Komite Mutu RS',
    2,
    'Accept',
  ),
  mk(
    2026,
    '10-17',
    'Dashboard keselamatan lingkungan dan K3RS',
    'Non Pelayanan',
    'Instalasi Kesehatan Lingkungan',
    0,
    'Pending',
    2,
  ),
  mk(
    2026,
    '10-17',
    'Simplifikasi akselerasi pengajuan angka kredit jabatan fungsional',
    'Non Pelayanan',
    'Unit Pengembangan SDM',
    1,
    'Reject',
  ),
  mk(
    2025,
    '09-12',
    'Antrean digital poli jantung dewasa',
    'Pelayanan',
    'Instalasi Rawat Jalan',
    4,
    'Accept',
    4,
  ),
  mk(
    2025,
    '09-15',
    'Aplikasi pemantauan stok darah real-time',
    'Pelayanan',
    'Unit Transfusi Darah',
    4,
    'Accept',
  ),
  mk(
    2025,
    '09-20',
    'Pelacakan alat steril berbasis barcode',
    'Non Pelayanan',
    'Instalasi Sterilisasi Sentral',
    4,
    'Accept',
  ),
  mk(
    2025,
    '10-02',
    'Digitalisasi usulan jabatan fungsional',
    'Non Pelayanan',
    'Unit Pengembangan SDM',
    4,
    'Accept',
    2,
  ),
  mk(
    2025,
    '09-25',
    'Edukasi pasien pasca-operasi melalui video QR',
    'Pelayanan',
    'Unit Edukasi Pasien',
    1,
    'Reject',
  ),
  mk(
    2024,
    '09-10',
    'Skrining risiko jatuh pasien rawat inap berbasis tablet',
    'Pelayanan',
    'Instalasi Rawat Inap',
    4,
    'Accept',
    4,
  ),
  mk(
    2024,
    '09-18',
    'Dashboard monitoring kinerja unit',
    'Non Pelayanan',
    'Tim Kerja Perencanaan',
    4,
    'Accept',
  ),
  mk(2024, '10-01', 'Formulir persetujuan tindakan elektronik', 'Pelayanan', 'Komite Medik', 3, 'Accept'),
]

export const byYear = (y) => [...PROJ, ...getSubmissions()].filter((p) => p.y === y)

export const WINNERS = {
  2024: [
    ['Pelayanan', ['Skrining risiko jatuh pasien rawat inap berbasis tablet']],
    ['Manajemen', ['Dashboard monitoring kinerja unit']],
    ['Talenta unggulan', []],
  ],
  2025: [
    ['Pelayanan', ['Antrean digital poli jantung dewasa', 'Aplikasi pemantauan stok darah real-time']],
    ['Manajemen', ['Pelacakan alat steril berbasis barcode']],
    ['Talenta unggulan', ['Digitalisasi usulan jabatan fungsional']],
  ],
  2026: null,
}

export const SUMMARY = {
  2024: {
    total: 41,
    pel: 27,
    non: 14,
    wait: 0,
    win: 2,
    impl: 2,
    prev: null,
    funnel: [41, 30, 12, 2, 2],
    dir: [
      ['Umum', 3],
      ['Perencanaan', 6],
      ['Medik & Keperawatan', 15],
      ['Penunjang', 8],
      ['Keuangan', 3],
      ['SDM', 6],
    ],
    month: [0, 2, 9, 16, 12, 2, 0],
  },
  2025: {
    total: 63,
    pel: 40,
    non: 23,
    wait: 0,
    win: 4,
    impl: 4,
    prev: 41,
    funnel: [63, 45, 20, 4, 4],
    dir: [
      ['Umum', 4],
      ['Perencanaan', 9],
      ['Medik & Keperawatan', 23],
      ['Penunjang', 13],
      ['Keuangan', 5],
      ['SDM', 9],
    ],
    month: [0, 1, 4, 14, 25, 16, 3],
  },
  2026: {
    total: 78,
    pel: 52,
    non: 26,
    wait: 26,
    win: 0,
    impl: 0,
    prev: 63,
    funnel: [78, 52, 18, 0, 0],
    dir: [
      ['Umum', 4],
      ['Perencanaan', 9],
      ['Medik & Keperawatan', 28],
      ['Penunjang', 17],
      ['Keuangan', 6],
      ['SDM', 14],
    ],
    month: [0, 0, 5, 18, 30, 21, 4],
  },
}
export const MONTHS = ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export const EVENTS = {
  9: 'Review usulan',
  14: 'Presentasi sesi 1',
  15: 'Presentasi sesi 2',
  22: 'Pengumuman pemenang',
}

export const pc = [
  'bg-cyan/15 text-[#036C8C] dark:text-[#6FD3EE]',
  'bg-teal/15 text-[#02736F] dark:text-[#5EE0DC]',
  'bg-lime/40 text-[#4B4F00] dark:text-[#E6EA6A]',
]

export const MSG = [
  'Batas unggah dokumen Monev triwulan IV: 31 Desember',
  'Usulan Anda berpindah ke tahap Review',
  'Pengumuman pemenang tersedia di menu Pemenang',
]

export const NAV = {
  peserta: [
    ['dash', 'Dashboard', 'home'],
    ['progress', 'Progres inovasi', 'list'],
    ['jadwal', 'Jadwal', 'cal'],
    ['pemenang', 'Pemenang', 'trophy'],
    ['monev', 'Monev', 'clip'],
  ],
  reviewer: [
    ['dash', 'Dashboard', 'home'],
    ['review', 'Review', 'eye'],
    ['assess', 'Assessment', 'star'],
    ['jadwal', 'Jadwal', 'cal'],
    ['pemenang', 'Pemenang', 'trophy'],
    ['monev', 'Monev', 'clip'],
  ],
  admin: [
    ['dash', 'Dashboard', 'chart'],
    ['inovasi', 'Data inovasi', 'db'],
    ['users', 'Pengguna', 'users'],
    ['review', 'Review', 'eye'],
    ['assess', 'Assessment', 'star'],
    ['jadwal', 'Jadwal', 'cal'],
    ['pemenang', 'Pemenang', 'trophy'],
    ['monev', 'Monev', 'clip'],
  ],
}

// Konten landing page
export const FLOW = [
  ['Pengajuan', 'Pengusul mengisi data usulan dan tim, menulis ringkasan, lalu mengunggah dokumen PDF.'],
  ['Review', 'Usulan diperiksa kelengkapannya, lalu diteruskan, diminta revisi, atau ditolak.'],
  ['Penilaian', 'Usulan yang diteruskan dipresentasikan dan dinilai.'],
  ['Pengumuman', 'Pemenang diumumkan dan dapat dilihat di menu Pemenang.'],
  ['Implementasi', 'Inovasi diterapkan dan perkembangannya dilaporkan melalui Monev.'],
]

// Isi tautan panduan di sini (contoh: 'https://...')
export const PANDUAN_URL = ''

export const FAQ = [
  [
    'Informasi mengenai pekan inovasi 2025 bisa dilihat dimana?',
    'Peserta dapat mengakses link berikut untuk mengakses panduan dan tata cara pendaftaran',
    true,
  ],
  [
    'Jenis kriteria inovasi yang dapat di usulkan?',
    `1. Inovasi berbasis pembaharuan teknologi/ alat untuk menunjang pelayanan kardiovaskular.
2. Inovasi yang dapat mendukung pencapaian peningkatan mutu layanan kesehatan di RSJPDHK.
3. Inovasi untuk memperbaiki sistem dan manajemen pelayanan kardiovaskular, yang meliputi:
a. Inovasi produk adalah jenis inovasi untuk penciptaan/ modifikasi barang/ jasa untuk meningkatkan kualitas, citra, fungsi dari barang/ jasa.
b. Inovasi konsep adalah jenis inovasi untuk perubahan cara pandang atas masalah yang ada sehingga memunculkan solusi atas masalah. Inovasi ini dapat dilakukan dengan mempermudah dan mempersingkat sebuah pemecahan masalah.
c. Inovasi metode adalah jenis inovasi dalam sebuah penerapan strategi, cara, dan teknik baru untuk mencapai hasil yang lebih baik dari strategi, cara, dan teknik lama.
d. Inovasi proses adalah jenis inovasi untuk meningkatkan kualitas proses kerja baik internal maupun eksternal agar lebih sederhana dan lebih efisien seperti Standar Operasional Prosedur (SOP), tata laksana, sistem, dan prosedur.
e. Inovasi sistem hubungan adalah jenis inovasi untuk bentuk dan mekanisme baru dalam berhubungan dengan pihak lain demi tercapainya tujuan bersama.
f. Inovasi teknologi adalah jenis inovasi untuk penciptaan atau penggunaan dari teknologi baru yang lebih efektif dan mampu memecahkan masalah.
g. Inovasi SDM adalah jenis inovasi untuk perubahan kebijakan untuk meningkatkan kualitas tata nilai dan kapasitas dari sumber daya manusia (SDM).
h. Inovasi struktur organisasi adalah jenis inovasi untuk pengadopsian model organisasi baru yang menggantikan model lama yang tidak sesuai perkembangan organisasi.`,
  ],
  ['Siapa yang boleh mendaftar inovasi?', 'Pengusul inovasi layanan merupakan pegawai RSJPD Harapan Kita.'],
  [
    'Bagaimana Sistematika usulan inovasi?',
    `Kerangka atau struktur yang sistematis dan terorganisir untuk mengembangkan dan mengimplementasikan inovasi, mulai dari identifikasi masalah, pencarian solusi, pengembangan ide, hingga implementasi dan evaluasi. Terdiri dari:
1. Lembar biodata pengusul, pernyataan kesediaan melaksanakan inovasi dari Ketua dan anggota Tim Pengusul.
2. Pengusul inovasi dapat dilakukan secara individu/ kelompok dari satuan unit kerja di RSJPD Harapan Kita.
3. Judul inovasi singkat, spesifik, dan jelas menggambarkan inovasi yang diusulkan, maksimal 15 kata.
4. Abstrak inovasi berisi: latar belakang, hasil kajian/ penelitian yang mendasari inovasi yang diusulkan dan memberikan deskripsi yang akurat dan singkat tentang rencana inovasi yang diusulkan (maksimal 300 kata).
5. Pendahuluan berisi: latar belakang, rumusan masalah, studi yang sudah dilakukan (apabila ada).
6. Bentuk inovasi yang diusulkan.
7. Target capaian dari pelaksanaan inovasi.
8. Rencana pengembangan inovasi.`,
  ],
  [
    'Ketika saya mengalami kendala dalam mengunggah dokumen, apakah dokumen yang telah saya unggah tersimpan?',
    'Dokumen yang telah diunggah telah tersimpan pada pangkalan data dan inovator dapat melanjutkan proses pendaftaran dan pengunggahan dokumen yang lain.',
  ],
  [
    'Bagaimana keamanan dokumen yang telah saya unggah?',
    'Dokumen yang telah diunggah dijamin keamanannya dan hanya dapat diakses oleh inovator dan Tim Kerja PSL',
  ],
  [
    'Jika saya mengalami kendala dalam menggunakan Sinoval, apakah ada pihak yang dapat saya hubungi?',
    'Anda dapat menghubungi Tim Inovasi & Pengembangan Usaha atau Instalasi SIRS',
  ],
]

// Kontak resmi RSJPD Harapan Kita (sumber: pjnhk.go.id)
export const CONTACTS = [
  ['Contact Center', '1500 034', 'tel:1500034'],
  ['WhatsApp', '0811 911 5045', 'https://wa.me/628119115045'],
  ['Gawat darurat (SPGDT)', '(021) 568 2424', 'tel:+62215682424'],
  ['Email', 'info@pjnhk.go.id', 'mailto:info@pjnhk.go.id'],
]
export const ADDRESS = 'Jl. Letjen S. Parman Kav. 87, Slipi, Jakarta Barat 11420'
