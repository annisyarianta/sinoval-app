// Struktur organisasi RSJPD Harapan Kita (sumber: bagan organisasi dari pengelola).
// Ubah di sini jika struktur berubah; form pendaftaran akun dan pengajuan inovasi ikut berubah.
export const ORG = [
  {
    nama: 'Direktorat Medik dan Keperawatan',
    tim: ['Tim Kerja Pelayanan Medik', 'Tim Kerja Pelayanan Perawatan', 'Tim Kerja Pelayanan Penunjang'],
    unit: [
      'Departemen Kardiovaskular Medik',
      'Departemen Bedah Kardiovaskular',
      'Departemen Penunjang',
      'Instalasi Bedah',
      'Instalasi Rawat Jalan',
      'Instalasi Diagnostik Invasif, Intervensi Non Bedah, dan Non Invasif',
      'Instalasi Rawat Inap',
      'Instalasi Prevensi, Rehabilitasi, dan Paliatif Kardiovaskular',
      'Instalasi Perawatan Intensif dan Kegawatdaruratan',
      'Instalasi Patologi Klinik dan Bank Darah',
      'Instalasi Radiologi dan Kardiologi Nuklir',
      'Instalasi Farmasi',
      'Instalasi Gizi',
    ],
  },
  {
    nama: 'Direktorat Sumber Daya Manusia, Pendidikan dan Penelitian',
    tim: [
      'Tim Kerja Organisasi dan SDM',
      'Tim Kerja Pendidikan dan Pengembangan SDM',
      'Tim Kerja Perencanaan dan Evaluasi Program',
    ],
    unit: ['Instalasi Pendidikan dan Pelatihan', 'Unit Fungsional Pendidikan', 'Clinical Research Unit (CRU)'],
  },
  {
    nama: 'Direktorat Perencanaan dan Pengembangan Strategi Layanan',
    tim: [
      'Tim Kerja Perencanaan dan Evaluasi Program',
      'Tim Kerja Perencanaan Anggaran',
      'Tim Kerja Pengembangan Strategi Layanan',
    ],
    unit: ['Instalasi Pemasaran dan Kerjasama Pelayanan', 'Instalasi Kerjasama Global dan Jejaring'],
  },
  {
    nama: 'Direktorat Keuangan dan BMN',
    tim: ['Tim Kerja Pelaksanaan Keuangan', 'Tim Kerja Akuntansi dan BMN'],
    unit: ['Instalasi Verifikasi dan Penjaminan Pasien'],
  },
  {
    nama: 'Direktorat Layanan Operasional',
    tim: ['Tim Kerja Hukum & Humas', 'Tim Kerja Tata Usaha dan Rumah Tangga'],
    unit: [
      'Instalasi Kesehatan Lingkungan dan K3RS',
      'Instalasi Sterilisasi Sentral, Laundry dan Pemulasaraan Jenazah',
      'Instalasi Pemeliharaan Sarana Rumah Sakit',
      'Instalasi SIMRS',
      'Instalasi Logistik',
      'Instalasi Rekam Medik',
    ],
  },
]

export const DIR = ORG.map((d) => d.nama)
export const isUnitOf = (dir, unit) => {
  const d = ORG.find((x) => x.nama === dir)
  return !!d && [...d.tim, ...d.unit].includes(unit)
}
