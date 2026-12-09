// DEMO SAJA. Kata sandi ini ikut terkirim ke browser, jadi tidak aman untuk produksi.
// Pada aplikasi sungguhan, peran (peserta / reviewer / admin) harus ditentukan server
// setelah login akun HADIR, bukan dicek di sisi klien.
export const ADMIN_PASSWORD = 'admin123'

export const ROLE_LABEL = { peserta: 'Peserta inovasi', reviewer: 'Reviewer', admin: 'Master Admin' }

export const PROFILE = {
  peserta: { name: 'Nama pengguna', id: '12345', initial: 'U' },
  reviewer: { name: 'Reviewer inovasi', id: '20413', initial: 'R' },
  admin: { name: 'Pengelola Inovasi', id: '10001', initial: 'A' },
}

// Master Admin tidak bisa dipilih; hanya didapat lewat kata sandi khusus.
export const resolveRole = (picked, password) => (password === ADMIN_PASSWORD ? 'admin' : picked)
