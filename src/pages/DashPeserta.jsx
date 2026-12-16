import { STAGES, byYear, pc, EVENTS, CURRENT_YEAR } from '../data'
import { isMine, teamLine } from '../store'
import { I, Av, Card } from '../components/ui'
import { Hero, Stat, Empty } from '../components/dash'

export function DashPeserta({ go, year, user }) {
  const mine = byYear(year).filter((p) => isMine(p, user?.nopeg))
  const proc = mine.filter((p) => p.st !== 'Reject' && p.s < 4).length
  const impl = mine.filter((p) => p.s === 4).length
  const rej = mine.filter((p) => p.st === 'Reject').length
  const upcoming = Object.entries(EVENTS).filter(([d]) => +d >= 8)

  return (
    <div>
      <Hero title={user ? `Halo, ${user.nama.split(' ')[0]}` : 'Selamat datang kembali'} sub={`Inovasi Anda pada tahun ${year}`}>
        {year === CURRENT_YEAR && (
          <button
            className="flex items-center gap-2 rounded-xl px-5 py-2.5 font-bold text-[#0A3D47] bg-lime hover:brightness-95 transition"
            onClick={() => go('daftar')}
          >
            <I n="plus" s={18} /> Daftar inovasi
          </button>
        )}
      </Hero>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        <Stat
          icon="db"
          label="Total inovasi"
          onClick={() => go('progress')}
          value={mine.length}
          tone="teal"
        />
        <Stat icon="list" label="Sedang diproses" onClick={() => go('progress')} value={proc} tone="cyan" />
        <Stat icon="check" label="Implementasi" onClick={() => go('monev')} value={impl} tone="deep" />
        <Stat icon="x" label="Perlu perbaikan" onClick={() => go('progress')} value={rej} tone="lime" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          {mine.length === 0 ? (
            <Empty
              icon="plus"
              title={`Belum ada usulan di ${year}`}
              text="Usulan yang Anda ajukan akan tampil di sini beserta tahapannya."
            />
          ) : (
            <Card c="divide-y">
              {mine.map((p) => (
                <div key={p.n} className="p-5 border-b ln last:border-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug">{p.n}</p>
                      <p className="mt text-xs mt-1">
                        {p.u} · daftar {p.d}
                      </p>
                      {p.owner && <p className="mt text-xs mt-0.5">{teamLine(p)}</p>}
                    </div>
                    <span
                      className={
                        'pill whitespace-nowrap ' +
                        (p.st === 'Reject'
                          ? 'bg-red-500/15 text-red-700 dark:text-red-300'
                          : pc[p.s > 3 ? 1 : p.s > 1 ? 2 : 0])
                      }
                    >
                      {p.st === 'Reject' ? 'Ditolak' : STAGES[p.s]}
                    </span>
                  </div>
                  <div className="flex gap-1.5 mt-4" aria-hidden="true">
                    {STAGES.map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 flex-1 rounded-full"
                        style={{
                          background:
                            i <= p.s
                              ? p.st === 'Reject' && i === p.s
                                ? '#DC2626'
                                : '#03B0AC'
                              : 'var(--tint)',
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <Av n={p.m} />
                    <button className="lk text-sm font-semibold" onClick={() => go('progress')}>
                      Lihat progres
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
            <p className="mt text-sm">
              Periode {year} sudah selesai. Pilih 2026 untuk melihat jadwal berjalan.
            </p>
          )}
        </Card>
      </div>
    </div>
  )
}
