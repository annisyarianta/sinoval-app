// Penyimpanan di browser (localStorage) untuk akun dan usulan.
// CATATAN: ini pengganti sementara. Data hanya ada di browser tiap orang, tidak dibagi antar perangkat,
// dan tidak aman untuk produksi. Pada aplikasi sungguhan semua ini harus berada di server + database.
const K = { users: 'sinoval.users', subs: 'sinoval.subs', session: 'sinoval.session' }

const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d
  } catch {
    return d
  }
}
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v))
  } catch {
    throw new Error('Penyimpanan browser penuh atau dinonaktifkan.')
  }
}

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
async function hash(pw, salt) {
  if (!crypto?.subtle) throw new Error('Browser ini tidak mendukung penyimpanan kata sandi aman (butuh HTTPS).')
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 },
    key,
    256,
  )
  return hex(bits)
}

const pub = ({ nopeg, nama, dir, unit, hp }) => ({ nopeg, nama, dir, unit, hp })

export const listUsers = () => read(K.users, []).map(pub)

export async function register({ nopeg, nama, dir, unit, hp, sandi }) {
  const users = read(K.users, [])
  if (users.some((u) => u.nopeg === nopeg)) throw new Error('Nomor pegawai ini sudah terdaftar. Silakan masuk.')
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)))
  const u = { nopeg, nama, dir, unit, hp, salt, hash: await hash(sandi, salt) }
  write(K.users, [...users, u])
  write(K.session, nopeg)
  return pub(u)
}

export async function login(nopeg, sandi) {
  const u = read(K.users, []).find((x) => x.nopeg === nopeg)
  if (!u || (await hash(sandi, u.salt)) !== u.hash) throw new Error('Nomor pegawai atau kata sandi salah.')
  write(K.session, nopeg)
  return pub(u)
}

export const logout = () => {
  try {
    localStorage.removeItem(K.session)
  } catch {}
}
export const sessionUser = () => {
  const n = read(K.session, null)
  return listUsers().find((u) => u.nopeg === n) || null
}

export const getSubmissions = () => read(K.subs, [])
export function addSubmission(s) {
  write(K.subs, [...getSubmissions(), s])
}

export const isMine = (p, nopeg) => !!nopeg && (p.owner === nopeg || (p.members || []).includes(nopeg))
export const teamLine = (p) => {
  if (!p.owner) return ''
  const name = (n) => listUsers().find((u) => u.nopeg === n)?.nama || n
  const m = (p.members || []).map(name)
  return 'Pengusul: ' + name(p.owner) + (m.length ? ' · Anggota: ' + m.join(', ') : '')
}
