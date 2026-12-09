import { useState } from 'react'
import { EVENTS, CURRENT_YEAR } from '../data'
import { Card, Head } from '../components/ui'

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const FULL = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function Jadwal({ year }) {
  const [sel, setSel] = useState(null)
  const first = (new Date(year, 11, 1).getDay() + 6) % 7
  const evs = Object.entries(EVENTS)
  return (
    <div>
      <Head
        t="Jadwal kegiatan"
        sub={`Desember ${year}. Klik agenda atau tanggal bertanda untuk menyorotnya.`}
      />
      <div className="grid lg:grid-cols-3 gap-4 items-start">
        <Card c="p-2 sm:p-4 scroll-x lg:col-span-2">
          <div className="grid grid-cols-7 min-w-[560px] text-sm gap-1">
            {DAYS.map((d) => (
              <div key={d} className="mt font-semibold text-center py-2">
                {d}
              </div>
            ))}
            {Array.from({ length: first }).map((_, i) => (
              <div key={'b' + i} />
            ))}
            {Array.from({ length: 31 }).map((_, i) => {
              const d = i + 1
              const today = year === CURRENT_YEAR && d === 8
              const ev = EVENTS[d]
              const on = sel === d
              return (
                <button
                  key={d}
                  disabled={!ev}
                  onClick={() => setSel(on ? null : d)}
                  className={
                    'min-h-[78px] rounded-xl border ln p-2 text-left transition ' +
                    (ev ? 'hover:-translate-y-0.5 hover:shadow-md cursor-pointer' : 'cursor-default')
                  }
                  style={{
                    background: on ? 'var(--tint)' : undefined,
                    boxShadow: on ? '0 0 0 2px #DCE020' : undefined,
                  }}
                >
                  <span
                    className={
                      today
                        ? 'inline-grid place-items-center w-6 h-6 rounded-full bg-lime text-[#0A3D47] font-bold'
                        : 'mt'
                    }
                  >
                    {d}
                  </span>
                  {ev && (
                    <span className="block mt-1.5 text-[11px] leading-tight font-semibold rounded-md px-1.5 py-1 bg-teal/15 text-[#02736F] dark:text-[#5EE0DC]">
                      {ev}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </Card>
        <Card c="p-6">
          <p className="font-bold mb-4">Agenda Desember</p>
          <ul className="space-y-2">
            {evs.map(([d, t]) => {
              const on = sel === +d
              return (
                <li key={d}>
                  <button
                    onClick={() => setSel(on ? null : +d)}
                    aria-pressed={on}
                    className="w-full flex items-center gap-3 rounded-xl p-2.5 text-left hover:bg-[var(--tint)] transition"
                    style={on ? { background: 'var(--tint)', boxShadow: 'inset 3px 0 0 #DCE020' } : undefined}
                  >
                    <span
                      className="w-12 h-12 rounded-xl grid place-items-center text-center leading-none text-white shrink-0"
                      style={{ background: 'linear-gradient(135deg,#03B0AC,#00798C)' }}
                    >
                      <span>
                        <b className="text-lg block">{d}</b>
                        <span className="text-[10px] text-white/85">Des</span>
                      </span>
                    </span>
                    <span>
                      <b className="text-sm block">{t}</b>
                      <span className="mt text-xs">{FULL[new Date(year, 11, +d).getDay()]}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </Card>
      </div>
    </div>
  )
}
