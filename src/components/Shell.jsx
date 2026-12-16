import { useState } from 'react'
import { MSG, NAV, YEARS, CURRENT_YEAR } from '../data'
import { PROFILE, ROLE_LABEL } from '../auth'
import { I, Card, Logo, ThemeToggle } from './ui'
import { YearSelect } from './kit'
import { DashPeserta } from '../pages/DashPeserta'
import { DashAdmin } from '../pages/DashAdmin'
import { DashReviewer } from '../pages/DashReviewer'
import { Daftar } from '../pages/Daftar'
import { Progress } from '../pages/Progress'
import { Jadwal } from '../pages/Jadwal'
import { Pemenang } from '../pages/Pemenang'
import { Monev } from '../pages/Monev'
import { Inovasi } from '../pages/Inovasi'
import { Users } from '../pages/Users'
import { Review } from '../pages/Review'
import { Assess } from '../pages/Assess'

export function Shell({ role, user, go }) {
  const me = role === 'peserta' ? user?.nopeg : null
  const prof = user && role === 'peserta' ? { name: user.nama, id: user.nopeg, initial: user.nama[0].toUpperCase() } : PROFILE[role]
  const [pg, setPg] = useState('dash')
  const [nb, setNb] = useState(false)
  const [bell, setBell] = useState(false)
  const [pf, setPf] = useState(false)
  const [tt, setTt] = useState('')
  const [year, setYear] = useState(CURRENT_YEAR)
  const toast = (m) => {
    setTt(m)
    setTimeout(() => setTt(''), 2400)
  }
  const admin = role === 'admin'
  const P = {
    dash:
      role === 'admin' ? (
        <DashAdmin go={setPg} year={year} />
      ) : role === 'reviewer' ? (
        <DashReviewer go={setPg} year={year} />
      ) : (
        <DashPeserta go={setPg} year={year} user={user} />
      ),
    daftar: <Daftar go={setPg} toast={toast} user={user} />,
    progress: <Progress year={year} me={me} />,
    jadwal: <Jadwal year={year} />,
    pemenang: <Pemenang year={year} />,
    monev: <Monev admin={role !== 'peserta'} year={year} toast={toast} me={me} />,
    inovasi: <Inovasi year={year} />,
    users: <Users />,
    review: <Review toast={toast} year={year} />,
    assess: <Assess toast={toast} year={year} />,
  }
  const side = (
    <nav className="flex flex-col gap-1 px-3" aria-label="Menu utama">
      {NAV[role].map(([k, l, ic]) => (
        <button
          key={k}
          className={'nav ' + (pg === k ? 'on' : '')}
          onClick={() => {
            setPg(k)
            setNb(false)
          }}
          aria-current={pg === k ? 'page' : undefined}
        >
          <I n={ic} />
          {l}
        </button>
      ))}
    </nav>
  )
  return (
    <div className="min-h-full lg:flex">
      <aside className="hidden lg:flex flex-col gap-6 w-64 shrink-0 sf border-r ln py-5 sticky top-0 h-screen">
        <div className="px-4">
          <Logo h={32} />
        </div>
        {side}
        <p className="mt-auto px-6 text-xs mt">{ROLE_LABEL[role]}</p>
      </aside>
      {nb && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/40" onClick={() => setNb(false)}>
          <aside className="sf w-64 h-full py-5 flex flex-col gap-6" onClick={(e) => e.stopPropagation()}>
            <div className="px-4">
              <Logo h={32} />
            </div>
            {side}
          </aside>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <header
          className="flex items-center justify-between px-5 lg:px-10 py-3 sticky top-0 z-30"
          style={{ background: 'var(--bg)' }}
        >
          <button className="lg:hidden btn2 !p-2" onClick={() => setNb(true)} aria-label="Buka menu">
            <I n="list" />
          </button>
          <YearSelect years={YEARS} value={year} onChange={setYear} />
          <div className="flex items-center gap-2 relative">
            <ThemeToggle />
            <button
              className="btn2 !p-2 relative"
              onClick={() => {
                setBell(!bell)
                setPf(false)
              }}
              aria-label="Notifikasi"
            >
              <I n="bell" />
              <i className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-lime border border-[var(--sf)]"></i>
            </button>
            <button
              className="w-10 h-10 rounded-full grid place-items-center font-bold text-white"
              style={{ background: 'linear-gradient(135deg,#03B0AC,#05B0DD)' }}
              onClick={() => {
                setPf(!pf)
                setBell(false)
              }}
              aria-label="Menu akun"
            >
              {prof.initial}
            </button>
            {bell && (
              <Card c="absolute right-0 top-12 w-80 p-2 shadow-xl pop z-50">
                {MSG.map((m) => (
                  <p key={m} className="text-sm p-3 rounded-lg hover:tn">
                    {m}
                  </p>
                ))}
              </Card>
            )}
            {pf && (
              <Card c="absolute right-0 top-12 w-52 p-2 shadow-xl pop z-50">
                <p className="px-3 py-2 text-sm">
                  <b>{prof.name}</b>
                  <br />
                  <span className="mt">{prof.id}</span>
                </p>
                <button className="nav" onClick={() => go('login')}>
                  Keluar
                </button>
              </Card>
            )}
          </div>
        </header>
        <main key={pg + year} className="px-5 lg:px-10 pb-16 pt-2">
          {P[pg]}
        </main>
      </div>
      {tt && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-xl px-5 py-3 text-sm font-semibold pop"
          style={{ background: '#0A3D47', color: '#fff', borderLeft: '4px solid #DCE020' }}
        >
          {tt}
        </div>
      )}
    </div>
  )
}
