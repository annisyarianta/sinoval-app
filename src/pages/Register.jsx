import { useState } from 'react'
import { Logo, ThemeToggle } from '../components/ui'
import { register } from '../store'
import { UnitFields } from '../components/UnitFields'
import { DIR } from '../org'

const MIN_PW = 8
const F = ({ id, label, children }) => (
  <div>
    <label className="text-sm font-semibold" htmlFor={id}>
      {label}
    </label>
    <div className="mt-1.5">{children}</div>
  </div>
)

export function Register({ go, setRole, setUser }) {
  const [f, setF] = useState({ nopeg: '', nama: '', dir: DIR[0], unit: '', hp: '', sandi: '', ulang: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!/^\d+$/.test(f.nopeg.trim())) return setErr('Nomor pegawai hanya berisi angka.')
    if (f.sandi.length < MIN_PW) return setErr(`Kata sandi minimal ${MIN_PW} karakter.`)
    if (f.sandi !== f.ulang) return setErr('Konfirmasi kata sandi tidak sama.')
    setErr('')
    setBusy(true)
    try {
      setUser(await register({ ...f, nopeg: f.nopeg.trim(), nama: f.nama.trim(), unit: f.unit.trim(), hp: f.hp.trim() }))
      setRole('peserta')
      go('app')
    } catch (x) {
      setErr(x.message)
      setBusy(false)
    }
  }

  return (
    <div className="min-h-full px-5 py-10 relative">
      <ThemeToggle className="absolute top-4 right-4" />
      <div className="max-w-md mx-auto">
        <button type="button" className="lk text-sm font-semibold block mb-6" onClick={() => go('login')}>
          Kembali ke halaman masuk
        </button>
        <Logo h={40} />
        <h1 className="text-3xl font-extrabold tracking-tight mt-8">Buat akun peserta</h1>
        <p className="mt mt-2">Khusus pegawai RSJPD Harapan Kita. Akun diperlukan untuk mengajukan inovasi.</p>
        <form className="sf border ln rounded-2xl p-6 mt-6 space-y-4 shadow-xl" onSubmit={submit}>
          <F id="nopeg" label="Nomor pegawai">
            <input id="nopeg" className="inp" inputMode="numeric" required value={f.nopeg} onChange={set('nopeg')} autoComplete="username" />
          </F>
          <F id="nama" label="Nama lengkap">
            <input id="nama" className="inp" required value={f.nama} onChange={set('nama')} autoComplete="name" />
          </F>
          <UnitFields dir={f.dir} unit={f.unit} onChange={(v) => setF({ ...f, ...v })} idp="reg-" />
          <F id="hp" label="No HP">
            <input id="hp" className="inp" inputMode="tel" required value={f.hp} onChange={set('hp')} autoComplete="tel" />
          </F>
          <F id="sandi" label={`Kata sandi (minimal ${MIN_PW} karakter)`}>
            <input id="sandi" type="password" className="inp" required value={f.sandi} onChange={set('sandi')} autoComplete="new-password" />
          </F>
          <F id="ulang" label="Ulangi kata sandi">
            <input id="ulang" type="password" className="inp" required value={f.ulang} onChange={set('ulang')} autoComplete="new-password" />
          </F>
          {err && (
            <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-300">
              {err}
            </p>
          )}
          <button className="btn w-full justify-center" disabled={busy}>
            {busy ? 'Memproses…' : 'Buat akun dan masuk'}
          </button>
        </form>
      </div>
    </div>
  )
}
