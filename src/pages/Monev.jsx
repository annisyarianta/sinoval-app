import { useState } from 'react'
import { byYear } from '../data'
import { I, Card, Head } from '../components/ui'
import { Empty } from '../components/dash'
import { isMine } from '../store'

const D = ['Laporan Monev', 'Manajemen risiko', 'Logbook', 'Dokumen lainnya']

export function Monev({ admin, year, toast, me }) {
  const rows = byYear(year).filter((p) => p.s === 4 && (!me || isMine(p, me)))
  const [done, setDone] = useState(() =>
    Object.fromEntries(rows.flatMap((p, i) => D.map((d, j) => [p.n + '|' + d, (i + j) % 2 === 0]))),
  )
  const up = (p, d, f) => {
    if (!f) return
    setDone({ ...done, [p.n + '|' + d]: true })
    toast(`${d} terunggah: ${f.name}`)
  }
  return (
    <div>
      <Head
        t="Monitoring dan evaluasi"
        sub={`Laporan implementasi tahun ${year}: per triwulan, semester dan tahunan`}
      />
      {rows.length === 0 ? (
        <Empty
          icon="clip"
          title={`Belum ada inovasi yang berjalan di ${year}`}
          text="Menu ini terisi setelah pemenang diumumkan dan inovasi masuk tahap implementasi."
        />
      ) : (
        <div className="grid lg:grid-cols-2 gap-4">
          {rows.map((p) => {
            const n = D.filter((d) => done[p.n + '|' + d]).length
            return (
              <Card key={p.n} c="p-6">
                <p className="font-semibold leading-snug">{p.n}</p>
                <p className="mt text-xs mt-1">{p.u}</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="flex-1 h-2 tn rounded-full overflow-hidden">
                    <span
                      className="block h-full rounded-full transition-all"
                      style={{
                        width: (n / D.length) * 100 + '%',
                        background: n === D.length ? '#DCE020' : 'linear-gradient(90deg,#03B0AC,#05B0DD)',
                      }}
                    />
                  </div>
                  <b className="text-xs">
                    {n}/{D.length} dokumen
                  </b>
                </div>
                <ul className="mt-4 divide-y" style={{ borderColor: 'var(--line)' }}>
                  {D.map((d) => {
                    const ok = done[p.n + '|' + d]
                    return (
                      <li
                        key={d}
                        className="flex items-center justify-between gap-3 py-3 border-[var(--line)]"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium">
                          <span className={ok ? 'lk' : 'mt'}>
                            <I n="file" s={18} />
                          </span>
                          {d}
                        </span>
                        <span className="flex items-center gap-2">
                          <span
                            className={
                              'pill ' + (ok ? 'bg-teal/15 text-[#02736F] dark:text-[#5EE0DC]' : 'tn mt')
                            }
                          >
                            {ok ? 'Terunggah' : 'Belum ada'}
                          </span>
                          {!admin && (
                            <label className="btn2 !py-1 !px-2.5 !text-xs cursor-pointer inline-flex items-center gap-1.5 focus-within:outline focus-within:outline-2">
                              <I n="up" s={14} /> {ok ? 'Ganti' : 'Unggah'}
                              <input
                                type="file"
                                accept="application/pdf"
                                className="sr-only"
                                onChange={(e) => up(p, d, e.target.files[0])}
                              />
                            </label>
                          )}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
