import { byYear, EVENTS, CURRENT_YEAR } from '../data'
import { Card } from '../components/ui'
import { Hero, Stat, Empty } from '../components/dash'
import { Pill } from '../components/ui'

export function DashReviewer({ go, year }) {
  const rows = byYear(year)
  const wait = rows.filter((p) => p.st === 'Pending').length
  const pass = rows.filter((p) => p.st === 'Accept').length
  const rej = rows.filter((p) => p.st === 'Reject').length
  const judge = rows.filter((p) => p.st === 'Accept' && p.s === 2).length
  const upcoming = Object.entries(EVENTS).filter(([d]) => +d >= 8)

  return (
    <div>
      <Hero title="Halo, Reviewer" sub={`Tugas review dan penilaian inovasi tahun ${year}`}>
        <div className="flex gap-2">
          <button
            className="rounded-xl px-5 py-2.5 font-bold text-[#0A3D47] bg-lime hover:brightness-95 transition"
            onClick={() => go('review')}
          >
            Mulai review
          </button>
          <button
            className="rounded-xl px-5 py-2.5 font-semibold bg-white/15 border border-white/25 backdrop-blur"
            onClick={() => go('assess')}
          >
            Assessment
          </button>
        </div>
      </Hero>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        <Stat icon="eye" label="Menunggu review" onClick={() => go('review')} value={wait} tone="cyan" />
        <Stat icon="check" label="Diteruskan" onClick={() => go('assess')} value={pass} tone="teal" />
        <Stat
          icon="star"
          label="Siap dinilai"
          onClick={() => go('assess')}
          value={judge}
          tone="lime"
          note="Tahap judging"
        />
        <Stat icon="x" label="Ditolak" onClick={() => go('review')} value={rej} tone="deep" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          {rows.length === 0 ? (
            <Empty icon="eye" title={`Belum ada usulan di ${year}`} />
          ) : (
            <Card>
              <p className="font-bold p-5 pb-3">Antrean usulan</p>
              {rows.map((p) => (
                <div key={p.n} className="flex items-center justify-between gap-4 px-5 py-4 border-t ln">
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{p.n}</p>
                    <p className="mt text-xs mt-1">
                      {p.k} · {p.u}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Pill t={p.st} />
                    <button className="lk text-sm font-semibold" onClick={() => go('review')}>
                      Buka
                    </button>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
        <Card c="p-6 h-fit">
          <p className="font-bold mb-4">Jadwal terdekat</p>
          {year === CURRENT_YEAR ? (
            <ul className="space-y-3">
              {upcoming.map(([d, t]) => (
                <li key={d} className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-xl tn grid place-items-center text-center leading-none">
                    <span>
                      <b className="text-lg block">{d}</b>
                      <span className="text-[10px] mt">Des</span>
                    </span>
                  </span>
                  <span className="text-sm font-medium">{t}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt text-sm">Periode {year} sudah selesai.</p>
          )}
        </Card>
      </div>
    </div>
  )
}
