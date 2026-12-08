import { useState } from 'react'
import { FAQ } from '../data'
import { Card, Logo, Track } from '../components/ui'

export function Landing({ go }) {
  const [o, setO] = useState(0)
  return (
    <div className="min-h-full">
      <header className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden md:flex gap-1 text-sm font-medium">
          {['Home', 'Daftar inovasi', 'Jadwal kegiatan', 'FAQ'].map((x) => (
            <a
              key={x}
              href="#"
              onClick={(e) => {
                e.preventDefault()
                x === 'Daftar inovasi' && go('login')
              }}
              className="px-3 py-2 rounded-lg mt hover:tn"
            >
              {x}
            </a>
          ))}
        </nav>
        <button className="btn2" onClick={() => go('login')}>
          Masuk
        </button>
      </header>
      <section className="max-w-6xl mx-auto px-5 pt-14 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Ayo wujudkan ide menjadi inovasi nyata.
          </h1>
          <p className="mt text-lg mt-5 max-w-md">
            Ajukan ide, pantau penilaian, dan laporkan hasil implementasi dalam satu aplikasi.
          </p>
          <div className="flex gap-3 mt-8">
            <button className="btn !px-6 !py-3 !text-base" onClick={() => go('login')}>
              Mulai ajukan ide
            </button>
            <a href="#alur" className="btn2 !py-3 !px-6 !text-base">
              Lihat alur
            </a>
          </div>
          <p className="mt text-sm mt-6">RSJPD Harapan Kita bisa!</p>
        </div>
        <Card c="p-6 sm:p-8">
          <p className="font-bold mb-1">Perjalanan satu usulan</p>
          <p className="mt text-sm mb-8">Contoh: Dashboard keselamatan lingkungan dan K3RS</p>
          <Track cur={2} />
          <div className="mt-8 tn rounded-xl p-4 text-sm">
            <b>Tahap Judging.</b>{' '}
            <span className="mt">Siapkan presentasi sesuai jadwal yang ditetapkan panitia.</span>
          </div>
        </Card>
      </section>
      <section id="alur" className="max-w-3xl mx-auto px-5 pb-20">
        <h2 className="text-2xl font-bold mb-5">Pertanyaan umum</h2>
        <div className="sf border ln rounded-2xl divide-y" style={{ borderColor: 'var(--line)' }}>
          {FAQ.map(([q, a], i) => (
            <div key={q} className="border-[var(--line)]">
              <button
                className="w-full flex justify-between items-center gap-4 text-left px-5 py-4 font-semibold"
                onClick={() => setO(o === i ? -1 : i)}
                aria-expanded={o === i}
              >
                {q}
                <span className="lk text-xl">{o === i ? '−' : '+'}</span>
              </button>
              {o === i && <p className="mt text-sm px-5 pb-4 pop">{a}</p>}
            </div>
          ))}
        </div>
      </section>
      <footer className="border-t ln text-center text-sm mt py-6">
        © 2026 RSJPD Harapan Kita · Tim Kerja Pengembangan Strategi Layanan dan SIMRS
      </footer>
    </div>
  )
}
