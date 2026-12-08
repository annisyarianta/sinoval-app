export const IC = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  cal: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  trophy:
    "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  clip: "M9 4h6v3H9zM7 5H5v16h14V5h-2M9 13l2 2 4-4",
  star: "M12 3l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.8 6.1 21l1.2-6.5L2.5 9.9 9.1 9z",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21a2 2 0 0 0 4 0",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  plus: "M12 5v14M5 12h14",
  up: "M12 16V4M6 10l6-6 6 6M4 20h16",
  x: "M6 6l12 12M18 6L6 18",
  check: "M5 12l5 5 9-10",
};

export const STAGES = [
  "Submitted",
  "Review",
  "Judging",
  "Final announcement",
  "Implementation",
];

export const PROJ = [
  {
    n: "Formulir kepatuhan penghentian obat pre-kateterisasi di EMR",
    d: "2026-10-17",
    m: 3,
    s: 1,
    k: "Pelayanan",
    u: "Unit Rawat Jalan JKN",
    st: "Accept",
  },
  {
    n: "E-sign informed consent sewa linen berbasis RFID",
    d: "2026-10-17",
    m: 4,
    s: 3,
    k: "Non Pelayanan",
    u: "Instalasi Sterilisasi Sentral & Laundry",
    st: "Accept",
  },
  {
    n: "Pengembangan instrumen PROMs pada rekam medis elektronik",
    d: "2026-10-09",
    m: 3,
    s: 4,
    k: "Pelayanan",
    u: "Komite Mutu RS",
    st: "Accept",
  },
  {
    n: "Dashboard keselamatan lingkungan dan K3RS",
    d: "2026-10-17",
    m: 2,
    s: 0,
    k: "Non Pelayanan",
    u: "Instalasi Kesehatan Lingkungan",
    st: "Pending",
  },
  {
    n: "Simplifikasi akselerasi pengajuan angka kredit jabatan fungsional",
    d: "2026-10-17",
    m: 3,
    s: 1,
    k: "Non Pelayanan",
    u: "Unit Pengembangan SDM",
    st: "Reject",
  },
];

export const pc = [
  "bg-cyan/15 text-[#036C8C]",
  "bg-teal/15 text-[#02736F]",
  "bg-lime/40 text-[#4B4F00]",
];

export const MSG = [
  "Batas unggah dokumen Monev triwulan IV: 31 Desember",
  "Usulan Anda berpindah ke tahap Review",
  "Pengumuman pemenang tersedia di menu Pemenang",
];

export const NAV = {
  peserta: [
    ["dash", "Dashboard", "home"],
    ["progress", "Progres inovasi", "list"],
    ["jadwal", "Jadwal", "cal"],
    ["pemenang", "Pemenang", "trophy"],
    ["monev", "Monev", "clip"],
  ],
  admin: [
    ["dash", "Dashboard", "chart"],
    ["inovasi", "Data inovasi", "db"],
    ["users", "Pengguna", "users"],
    ["review", "Review", "eye"],
    ["assess", "Assessment", "star"],
    ["jadwal", "Jadwal", "cal"],
    ["pemenang", "Pemenang", "trophy"],
    ["monev", "Monev", "clip"],
  ],
};

export const YEARS = [2024, 2025, 2026];

// Usulan tahun lalu (contoh), hanya dipakai dashboard
export const PROJ_ARSIP = [
  {
    n: "Aplikasi antrean farmasi rawat jalan",
    d: "2025-09-12",
    m: 3,
    s: 4,
    k: "Pelayanan",
    u: "Instalasi Farmasi",
    st: "Accept",
  },
  {
    n: "Pelacakan alat steril berbasis barcode",
    d: "2025-09-20",
    m: 2,
    s: 3,
    k: "Non Pelayanan",
    u: "Instalasi Sterilisasi Sentral & Laundry",
    st: "Accept",
  },
];

// Ringkasan per tahun. dir: [direktorat, pelayanan, non pelayanan]; funnel: jumlah per tahap
export const HIST = {
  2024: {
    dir: [
      ["Umum", 1, 0],
      ["Perencanaan", 2, 1],
      ["Medik & Keperawatan", 8, 3],
      ["Penunjang", 5, 2],
      ["Keuangan", 1, 1],
      ["SDM", 3, 2],
    ],
    funnel: [0, 0, 0, 6, 23],
    menang: 6,
    impl: 23,
  },
  2025: {
    dir: [
      ["Umum", 1, 1],
      ["Perencanaan", 4, 2],
      ["Medik & Keperawatan", 14, 6],
      ["Penunjang", 8, 3],
      ["Keuangan", 1, 2],
      ["SDM", 6, 3],
    ],
    funnel: [0, 2, 4, 15, 30],
    menang: 9,
    impl: 30,
  },
  2026: {
    dir: [
      ["Umum", 2, 2],
      ["Perencanaan", 6, 3],
      ["Medik & Keperawatan", 20, 8],
      ["Penunjang", 12, 5],
      ["Keuangan", 2, 4],
      ["SDM", 10, 4],
    ],
    funnel: [31, 27, 20, 0, 0],
    menang: 0,
    impl: 0,
  },
};
export const ALL = [...PROJ, ...PROJ_ARSIP];
