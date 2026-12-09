import { useState } from 'react'
import { byYear } from '../data'
import { I, Card, Head } from '../components/ui'
import { Empty } from '../components/dash'

const OPT = [
  ['1', 'Juara 1'],
  ['2', 'Juara 2'],
  ['T', 'Talenta unggulan'],
]

export function Assess({ toast, year }) {
  const [j, setJ] = useState({})
  const rows = byYear(year).filter((p) => p.st === 'Accept')
  const done = rows.filter((p) => j[p.n]).length

  const pick = (p, x) => {
    const n = { ...j }
    if (n[p.n] === x) delete n[p.n]
    else {
      if (x !== 'T') rows.forEach((o) => o.k === p.k && n[o.n] === x && delete n[o.n])
      n[p.n] = x
      toast(`${OPT.find((o) => o[0] === x)[1]} ditetapkan untuk kategori ${p.k}`)
    }
    setJ(n)
  }

  return (
    <div>
      <Head t="Assessment" sub={`Tetapkan juara ${year} berdasarkan hasil review dan presentasi`} />
      {rows.length === 0 ? (
        <Empty icon="star" title={`Belum ada usulan yang lolos di ${year}`} />
      ) : (
        <>
          <Card c="p-5 mb-4 flex items-center gap-5">
            <span
              className="w-12 h-12 rounded-xl grid place-items-center text-[#0A3D47]"
              style={{ background: 'linear-gradient(135deg,#DCE020,#B9C21A)' }}
            >
              <I n="trophy" />
            </span>
            <div className="flex-1">
              <p className="font-bold">
                {done} dari {rows.length} usulan sudah ditetapkan
              </p>
              <div className="h-2 tn rounded-full overflow-hidden mt-2">
                <span
                  className="block h-full rounded-full transition-all"
                  style={{
                    width: (done / rows.length) * 100 + '%',
                    background: 'linear-gradient(90deg,#03B0AC,#05B0DD)',
                  }}
                />
              </div>
            </div>
          </Card>
          <div className="grid lg:grid-cols-2 gap-4">
            {rows.map((p) => (
              <Card key={p.n} c="p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold leading-snug">{p.n}</p>
                  <span className="pill tn mt whitespace-nowrap">{p.k}</span>
                </div>
                <p className="mt text-xs mt-1">{p.u}</p>
                <div className="grid grid-cols-3 gap-2 mt-4" role="group" aria-label={'Juara untuk ' + p.n}>
                  {OPT.map(([x, l]) => (
                    <button
                      key={x}
                      onClick={() => pick(p, x)}
                      aria-pressed={j[p.n] === x}
                      className={
                        'rounded-xl border px-2 py-2.5 text-sm font-semibold transition ' +
                        (j[p.n] === x
                          ? 'border-transparent text-[#0A3D47] shadow-md'
                          : 'ln mt hover:bg-[var(--tint)]')
                      }
                      style={
                        j[p.n] === x ? { background: 'linear-gradient(135deg,#DCE020,#C4CC1C)' } : undefined
                      }
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
