import { useState } from 'react'
import { I, Logo, ThemeToggle } from '../components/ui'
import gedung from '../assets/gedung.jpg'
import { resolveRole } from '../auth'
import { login } from '../store'

const overlay =
  'linear-gradient(160deg, rgba(3,176,172,.82) 0%, rgba(0,121,140,.9) 55%, rgba(5,176,221,.55) 100%)'

const STEPS = ['Ajukan ide', 'Pantau penilaian', 'Laporkan hasil']

export function Login({ go, setRole, setUser }) {
  const [r, setR] = useState('peserta')
  const [show, setShow] = useState(false)
  const [pw, setPw] = useState('')
  const [nopeg, setNopeg] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  return (
    <div className="min-h-full lg:grid lg:grid-cols-[minmax(440px,5fr)_7fr]">
      {/* Banner gambar untuk layar kecil */}
      <div className="lg:hidden relative h-44 overflow-hidden">
        <img src={gedung} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: overlay }} />
        <p className="absolute bottom-4 left-6 right-6 text-white font-bold text-lg leading-snug">
          Setiap inovasi dimulai dari ide kecil.
        </p>
      </div>

      {/* Panel form */}
      <div className="relative overflow-hidden flex flex-col justify-center px-6 sm:px-14 py-10 lg:min-h-screen">
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'linear-gradient(135deg,#03B0AC,#05B0DD)' }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ background: 'linear-gradient(135deg,#DCE020,#03B0AC)' }}
        />

        <ThemeToggle className="absolute top-4 right-4 z-10" />
        <div className="relative w-full max-w-md mx-auto">
          <button type="button" className="lk text-sm font-semibold block mb-6" onClick={() => go('landing')}>
            Kembali ke beranda
          </button>
          <Logo h={44} />
          <h1 className="text-3xl font-extrabold tracking-tight mt-10">Selamat datang di SINOVAL</h1>
          <p className="mt mt-2">Sistem Informasi Inovasi Layanan RSJPD Harapan Kita.</p>

          <form
            className="sf border ln rounded-2xl p-6 mt-8 space-y-4 shadow-xl shadow-teal/10"
            onSubmit={async (e) => {
              e.preventDefault()
              setErr('')
              const role = resolveRole(r, pw)
              if (role !== 'peserta') {
                setUser(null)
                setRole(role)
                return go('app')
              }
              setBusy(true)
              try {
                setUser(await login(nopeg.trim(), pw))
                setRole('peserta')
                go('app')
              } catch (x) {
                setErr(x.message)
                setBusy(false)
              }
            }}
          >
            <div>
              <label className="text-sm font-semibold" htmlFor="u">
                Nomor pegawai
              </label>
              <div className="relative mt-1.5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 mt">
                  <I n="users" s={18} />
                </span>
                <input
                  id="u"
                  className="inp"
                  style={{ paddingLeft: '2.6rem' }}
                  placeholder="Nomor pegawai"
                  value={nopeg}
                  onChange={(e) => setNopeg(e.target.value)}
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold" htmlFor="p">
                Kata sandi
              </label>
              <div className="relative mt-1.5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 mt">
                  <I n="clip" s={18} />
                </span>
                <input
                  id="p"
                  type={show ? 'text' : 'password'}
                  className="inp"
                  style={{ paddingLeft: '2.6rem', paddingRight: '5.5rem' }}
                  placeholder="Kata sandi"
                  autoComplete="current-password"
                  value={pw}
                  onChange={(e) => setPw(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold lk"
                >
                  {show ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold mb-1.5">Masuk sebagai (demo)</legend>
              <div className="tn rounded-xl p-1 flex text-sm font-semibold">
                {['peserta', 'reviewer'].map((x) => (
                  <button
                    type="button"
                    key={x}
                    onClick={() => setR(x)}
                    aria-pressed={r === x}
                    className={
                      'flex-1 rounded-lg py-2 transition-colors ' + (r === x ? 'sf shadow-sm' : 'mt')
                    }
                  >
                    {x === 'peserta' ? 'Peserta' : 'Reviewer'}
                  </button>
                ))}
              </div>
            </fieldset>

            {err && (
              <p role="alert" className="text-sm font-semibold text-red-700 dark:text-red-300">
                {err}
              </p>
            )}
            <button
              disabled={busy}
              className="w-full rounded-xl py-3 font-bold text-white shadow-lg shadow-teal/30 hover:brightness-110 transition disabled:opacity-60"
              style={{ background: 'linear-gradient(90deg,#008C88,#00798C)' }}
            >
              Masuk
            </button>
          </form>

          <p className="text-sm mt-6 text-center">
            Belum punya akun?{' '}
            <button type="button" className="lk font-semibold" onClick={() => go('register')}>
              Daftar akun peserta
            </button>
          </p>
          <p className="text-sm mt mt-3 text-center">
            Master Admin masuk dengan kata sandi khusus.
            <br />
            Kendala akses? Hubungi Tim Inovasi & Pengembangan Usaha atau Instalasi SIRS.
          </p>
        </div>
      </div>

      {/* Panel gambar untuk layar besar */}
      <div className="hidden lg:block relative overflow-hidden">
        <img
          src={gedung}
          alt="Gedung RSJPD Harapan Kita"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: overlay }} />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,60,70,.75), transparent 55%)' }}
        />
        <div className="absolute left-12 right-12 bottom-12 text-white">
          <span className="block w-14 h-1.5 rounded bg-lime mb-6" />
          <p className="text-4xl font-extrabold leading-tight tracking-tight max-w-lg">
            Setiap inovasi dimulai dari ide kecil yang dikelola dengan baik.
          </p>
          <p className="mt-4 text-white/85 max-w-md">
            Dari pengajuan ide hingga evaluasi hasil implementasi, semuanya tercatat dalam satu aplikasi.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            {STEPS.map((s) => (
              <span
                key={s}
                className="rounded-full px-4 py-2 text-sm font-semibold bg-white/15 border border-white/25 backdrop-blur"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
