import { useState } from 'react'
import { byYear, STAGES, CURRENT_YEAR } from '../data'
import { Av, Card, Head, Track } from '../components/ui'
import { Empty } from '../components/dash'
import { isMine, teamLine } from '../store'
import { Chips, StagePill } from '../components/kit'

export function Progress({ year, me }) {
  const [f, setF] = useState('all')
  const all = byYear(year).filter((p) => !me || isMine(p, me))
  const rows = all.filter((p) => f === 'all' || String(p.s) === f)
  return (
    <div>
      <Head t="Progres inovasi" sub={`Pantau tahapan setiap usulan tahun ${year}`} />
      <div className="mb-4">
        <Chips
          value={f}
          onChange={setF}
          options={[
            ['all', 'Semua', all.length],
            ...STAGES.map((s, i) => [String(i), s, all.filter((p) => p.s === i).length]),
          ]}
        />
      </div>
      <div className="grid lg:grid-cols-3 gap-4 items-start">
        <div className="lg:col-span-2 space-y-4">
          {rows.length === 0 && (
            <Empty
              icon="list"
              title="Tidak ada usulan"
              text="Tidak ada usulan pada tahap ini di tahun terpilih."
            />
          )}
          {rows.map((p) => (
            <Card key={p.n} c="p-6 transition hover:shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold leading-snug">{p.n}</p>
                  <p className="mt text-xs mt-1">
                    {p.u} · daftar {p.d}
                  </p>
                  {p.owner && <p className="mt text-xs mt-0.5">{teamLine(p)}</p>}
                </div>
                <StagePill p={p} />
              </div>
              <div className="mt-7">
                <Track cur={p.s} />
              </div>
              <div className="flex items-center justify-between mt-6">
                <Av n={p.m} />
                {p.st === 'Reject' && (
                  <span className="text-xs font-semibold text-red-700 dark:text-red-300">
                    Tidak lolos pada tahap {STAGES[p.s]}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>
        <Card c="p-6">
          <p className="font-bold">Pengumuman</p>
          <div
            className="mt-4 rounded-xl p-4 text-sm text-white"
            style={{ background: 'linear-gradient(135deg,#008C88,#00798C)' }}
          >
            {year === CURRENT_YEAR ? (
              <>
                <b>Jadwal presentasi seleksi {year}</b>
                <p className="mt-1 text-white/90">
                  Presentasi 14–15 Desember melalui Zoom. Cek menu Jadwal untuk jam Anda.
                </p>
              </>
            ) : (
              <>
                <b>Seleksi {year} telah selesai</b>
                <p className="mt-1 text-white/90">Hasil akhir tersedia di menu Pemenang.</p>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
