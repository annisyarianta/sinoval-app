import { useEffect, useRef, useState } from 'react'
import { ADDRESS, CONTACTS, FAQ, FLOW, PANDUAN_URL, STAGES } from '../data'
import { Logo, ThemeToggle } from '../components/ui'
import { Gallery } from '../components/Gallery'
import gedung from '../assets/gedung.jpg'

const MENU = [
  ['tentang', 'Tentang'],
  ['alur', 'Alur inovasi'],
  ['galeri', 'Galeri'],
  ['faq', 'FAQ'],
  ['kontak', 'Kontak'],
]
const wrap = 'max-w-6xl mx-auto px-5'
const h2 = 'text-2xl sm:text-3xl font-extrabold tracking-tight'

export function Landing({ go }) {
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(0)
  const bar = useRef(null)
  const photo = useRef(null)

  // Muncul saat digeser, garis progres, dan parallax foto
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
      { threshold: 0.15 },
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
      if (motion && photo.current && window.scrollY < 900)
        photo.current.style.transform = `translateY(${window.scrollY * 0.25}px) scale(1.08)`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  const login = () => {
    window.scrollTo(0, 0)
    go('login')
  }
  return (
    <div className="min-h-full">
      <header className="sticky top-0 z-30 border-b ln" style={{ background: 'var(--bg)' }}>
        <div className={wrap + ' py-3 flex items-center justify-between gap-3'}>
          <Logo h={32} />
          <nav className="hidden md:flex gap-1 text-sm font-semibold" aria-label="Bagian halaman">
            {MENU.map(([id, l]) => (
              <a key={id} href={'#' + id} className="px-3 py-2 rounded-lg mt hover:bg-[var(--tint)]">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            <ThemeToggle />
            <button className="btn" onClick={login}>
              Masuk
            </button>
          </div>
        </div>
        <div ref={bar} aria-hidden="true" className="h-1 bg-lime origin-left" style={{ transform: 'scaleX(0)' }} />
      </header>

      <section className="relative text-white overflow-hidden">
        <img ref={photo} src={gedung} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(90deg,rgba(0,70,82,.94),rgba(0,121,140,.82) 55%,rgba(3,176,172,.45))' }}
        />
        <div className={wrap + ' relative py-24 sm:py-36 hero-in'}>
          <span className="block w-14 h-1.5 rounded bg-lime mb-6" />
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.08] max-w-3xl">
            Ide dari unit kerja Anda bisa jadi layanan yang lebih baik.
          </h1>
          <p className="mt-5 text-lg text-white/90 max-w-xl">
            SINOVAL adalah Sistem Informasi Inovasi Layanan RSJPD Harapan Kita, tempat mengajukan, menilai, dan
            memantau inovasi.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button className="rounded-xl px-6 py-3 font-bold bg-lime text-[#0A3D47]" onClick={login}>
              Ajukan inovasi
            </button>
            <a href="#alur" className="rounded-xl px-6 py-3 font-semibold border border-white/50 hover:bg-white/10">
              Lihat alurnya
            </a>
          </div>
        </div>
      </section>

      <section id="tentang" className={wrap + ' py-16 scroll-mt-16 grid lg:grid-cols-2 gap-8 rv'}>
        <h2 className={h2}>Satu tempat untuk seluruh perjalanan inovasi</h2>
        <p className="mt leading-relaxed">
          Pengusul mengirim ide beserta dokumen pendukung, reviewer memeriksa dan menilai, lalu inovasi yang
          diterapkan dilaporkan melalui Monitoring dan Evaluasi (Monev). Setiap orang dapat melihat posisi usulan
          tanpa harus bertanya satu per satu.
        </p>
      </section>

      <section id="alur" className="sf border-y ln scroll-mt-16">
        <div className={wrap + ' py-16 rv'}>
          <h2 className={h2}>Alur inovasi</h2>
          <p className="mt mt-2">Pilih tahap untuk melihat apa yang terjadi.</p>
          <ol className="grid sm:grid-cols-5 gap-2 mt-8">
            {STAGES.map((s, i) => (
              <li key={s}>
                <button
                  onClick={() => setStep(i)}
                  aria-pressed={step === i}
                  className="w-full h-full text-left pt-3 pb-2 border-t-4 transition-colors"
                  style={{ borderColor: i <= step ? '#03B0AC' : 'var(--line)' }}
                >
                  <b className="block text-2xl lk">{i + 1}</b>
                  <span className={'text-sm ' + (step === i ? 'font-bold' : 'mt')}>{FLOW[i][0]}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="tn rounded-xl p-5 mt-5" aria-live="polite">
            {FLOW[step][1]}
          </p>
        </div>
      </section>

      <section id="galeri" className={wrap + ' py-16 scroll-mt-16 rv'}>
        <h2 className={h2}>Galeri inovasi</h2>
        <p className="mt mt-2 mb-8">Momen pengumuman dan penghargaan inovasi di RSJPD Harapan Kita.</p>
        <Gallery />
      </section>

      <section id="faq" className="max-w-3xl mx-auto px-5 pb-20 scroll-mt-16 rv">
        <h2 className={h2 + ' mb-6'}>Pertanyaan umum</h2>
        {FAQ.map(([q, a, panduan], i) => (
          <div key={q} className="border-b ln">
            <button
              className="w-full flex justify-between gap-4 text-left py-4 font-semibold"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
            >
              {q}
              <span className="lk text-xl">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (
              <div className="mt text-sm pb-4 pop leading-relaxed whitespace-pre-line">
                {a}
                {panduan &&
                  (PANDUAN_URL ? (
                    <a className="lk font-semibold underline block mt-2" href={PANDUAN_URL} target="_blank" rel="noreferrer">
                      Klik di sini
                    </a>
                  ) : (
                    <span className="block mt-2 font-semibold">Klik di sini (tautan belum tersedia)</span>
                  ))}
              </div>
            )}
          </div>
        ))}
      </section>

      <section id="kontak" className="scroll-mt-16 text-white" style={{ background: '#0A3D47' }}>
        <div className={wrap + ' py-16 rv'}>
          <h2 className={h2}>Kontak RSJPD Harapan Kita</h2>
          <p className="mt-3 text-white/85 max-w-2xl">
            Rumah Sakit Jantung dan Pembuluh Darah Harapan Kita adalah pusat rujukan nasional kardiovaskular. Untuk
            kendala aplikasi SINOVAL, hubungi Tim Inovasi & Pengembangan Usaha atau Instalasi SIRS.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {CONTACTS.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('https') ? '_blank' : undefined}
                rel="noreferrer"
                className="rounded-2xl border border-white/20 bg-white/10 p-5 transition hover:-translate-y-1 hover:bg-white/20"
              >
                <span className="block text-sm text-white/75">{label}</span>
                <b className="block text-lg mt-1 break-words">{value}</b>
              </a>
            ))}
          </div>
          <p className="mt-8 text-white/85">{ADDRESS}</p>
          <a
            className="inline-block mt-2 font-semibold underline text-lime"
            href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('RSJPD Harapan Kita ' + ADDRESS)}
            target="_blank"
            rel="noreferrer"
          >
            Buka di Google Maps
          </a>
        </div>
      </section>

      <footer className="border-t ln text-center text-sm mt px-5 py-6">
        © 2026 RSJPD Harapan Kita · Tim Kerja Pengembangan Strategi Layanan dan SIMRS
      </footer>
    </div>
  )
}
