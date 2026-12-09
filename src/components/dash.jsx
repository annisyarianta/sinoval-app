import { useState } from 'react'
import { I, Card } from './ui'

export const Hero = ({ title, sub, children }) => (
  <section
    className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mb-6 text-white"
    style={{ background: 'linear-gradient(120deg,#008C88 0%,#00798C 55%,#05B0DD 130%)' }}
  >
    <span
      aria-hidden="true"
      className="absolute -right-10 -top-14 w-60 h-60 rounded-full opacity-40"
      style={{ background: 'radial-gradient(circle at 35% 35%,#DCE020,transparent 70%)' }}
    />
    <span aria-hidden="true" className="absolute right-28 -bottom-20 w-52 h-52 rounded-full bg-white/10" />
    <div className="relative flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{title}</h1>
        <p className="mt-1.5 text-white/90">{sub}</p>
      </div>
      {children}
    </div>
  </section>
)

const TONES = {
  teal: ['#03B0AC', '#00798C', '#fff'],
  cyan: ['#05B0DD', '#0386A8', '#fff'],
  lime: ['#DCE020', '#B9C21A', '#0A3D47'],
  deep: ['#00798C', '#0A3D47', '#fff'],
}

export const Stat = ({ icon, label, value, note, tone = 'teal', onClick }) => {
  const [a, b, c] = TONES[tone]
  const act = onClick
    ? {
        onClick,
        role: 'button',
        tabIndex: 0,
        onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onClick()),
      }
    : {}
  return (
    <Card
      c={'p-5 ' + (onClick ? 'cursor-pointer transition hover:-translate-y-0.5 hover:shadow-lg' : '')}
      {...act}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="mt text-sm font-medium">{label}</p>
        <span
          className="w-10 h-10 rounded-xl grid place-items-center shrink-0"
          style={{ background: `linear-gradient(135deg,${a},${b})`, color: c }}
        >
          <I n={icon} />
        </span>
      </div>
      <p className="text-3xl font-extrabold mt-3 tracking-tight">{value}</p>
      {note && <p className="text-xs mt mt-1">{note}</p>}
    </Card>
  )
}

export const Empty = ({ icon = 'star', title, text }) => (
  <Card c="p-10 text-center">
    <span className="inline-grid place-items-center w-14 h-14 rounded-2xl tn lk mb-4">
      <I n={icon} s={26} />
    </span>
    <p className="font-bold">{title}</p>
    {text && <p className="mt text-sm mt-1 max-w-sm mx-auto">{text}</p>}
  </Card>
)

const pct = (v, t) => (t ? Math.round((v / t) * 100) : 0)

const Detail = ({ children, action, onAction }) => (
  <div
    role="status"
    className="mt-4 tn rounded-xl px-4 py-3 text-sm flex flex-wrap items-center justify-between gap-3 pop"
  >
    <span>{children}</span>
    {action && (
      <button className="btn !py-1.5 !px-3 !text-xs" onClick={onAction}>
        {action}
      </button>
    )}
  </div>
)

const Hint = () => <p className="mt text-xs mt-4">Klik salah satu untuk melihat detail.</p>

export const Donut = ({ data }) => {
  const [sel, setSel] = useState(null)
  const total = data.reduce((s, d) => s + d.value, 0)
  const cur = sel === null ? null : data[sel]
  let acc = 0
  return (
    <div className="flex items-center gap-6 flex-wrap">
      <div className="relative w-36 h-36 shrink-0">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15.9155" fill="none" stroke="var(--tint)" strokeWidth="4" />
          {data.map((d, i) => {
            const len = (d.value / total) * 100
            const el = (
              <circle
                key={d.label}
                cx="18"
                cy="18"
                r="15.9155"
                fill="none"
                stroke={d.color}
                strokeWidth={sel === i ? 5.4 : 4}
                strokeDasharray={`${Math.max(len - 1, 0)} ${100 - Math.max(len - 1, 0)}`}
                strokeDashoffset={-acc}
                strokeLinecap="round"
                opacity={sel === null || sel === i ? 1 : 0.3}
                style={{ cursor: 'pointer', transition: 'all .2s' }}
                onClick={() => setSel(sel === i ? null : i)}
              />
            )
            acc += len
            return el
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center pointer-events-none">
          <div>
            <p className="text-2xl font-extrabold leading-none">{cur ? cur.value : total}</p>
            <p className="text-xs mt mt-1">{cur ? cur.label : 'usulan'}</p>
          </div>
        </div>
      </div>
      <ul className="space-y-1 text-sm">
        {data.map((d, i) => (
          <li key={d.label}>
            <button
              onClick={() => setSel(sel === i ? null : i)}
              aria-pressed={sel === i}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 -mx-2 hover:bg-[var(--tint)] transition"
              style={sel === i ? { background: 'var(--tint)', fontWeight: 700 } : undefined}
            >
              <i className="w-3 h-3 rounded-full" style={{ background: d.color }} />
              <span>{d.label}</span>
              <b className="ml-1">{d.value}</b>
              <span className="mt text-xs">({pct(d.value, total)}%)</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const Funnel = ({ labels, values, pages = [], go }) => {
  const [sel, setSel] = useState(null)
  const mx = Math.max(...values, 1)
  return (
    <div>
      <ol className="space-y-2">
        {labels.map((l, i) => (
          <li key={l}>
            <button
              onClick={() => setSel(sel === i ? null : i)}
              aria-pressed={sel === i}
              className="w-full flex items-center gap-3 text-sm text-left rounded-xl p-1.5 hover:bg-[var(--tint)] transition"
              style={sel === i ? { boxShadow: '0 0 0 2px #DCE020', background: 'var(--tint)' } : undefined}
            >
              <span className="w-32 sm:w-40 mt shrink-0">{l}</span>
              <span className="flex-1 h-8 tn rounded-lg overflow-hidden">
                <span
                  className="flex items-center h-full rounded-lg px-3 text-xs font-bold text-white transition-all"
                  style={{
                    width: Math.max((values[i] / mx) * 100, values[i] ? 8 : 0) + '%',
                    background: `linear-gradient(90deg,#008C88,${i > 2 ? '#0386A8' : '#05A5C9'})`,
                  }}
                >
                  {values[i] > 0 && values[i]}
                </span>
              </span>
              {values[i] === 0 && <b className="w-6 text-right">0</b>}
            </button>
          </li>
        ))}
      </ol>
      {sel === null ? (
        <Hint />
      ) : (
        <Detail action={pages[sel] && go ? `Buka ${pages[sel][1]}` : null} onAction={() => go(pages[sel][0])}>
          <b>{labels[sel]}</b>: {values[sel]} usulan ({pct(values[sel], values[0])}% dari {values[0]} usulan
          masuk)
        </Detail>
      )}
    </div>
  )
}

export const Columns = ({ labels, values, year }) => {
  const [sel, setSel] = useState(null)
  const mx = Math.max(...values, 1)
  const total = values.reduce((a, b) => a + b, 0)
  return (
    <div>
      <div className="flex items-end gap-2 sm:gap-3 h-48 pt-6">
        {values.map((v, i) => (
          <button
            key={labels[i]}
            onClick={() => setSel(sel === i ? null : i)}
            aria-pressed={sel === i}
            aria-label={`${labels[i]}: ${v} usulan`}
            className="group flex-1 flex flex-col items-center justify-end h-full gap-1.5 rounded-lg"
          >
            <span className="text-xs font-bold">{v || ''}</span>
            <span
              className="w-full rounded-t-lg transition-all group-hover:brightness-110 group-hover:-translate-y-0.5"
              style={{
                height: Math.max((v / mx) * 100, v ? 4 : 1.5) + '%',
                background:
                  v === mx
                    ? 'linear-gradient(to top,#B9C21A,#DCE020)'
                    : 'linear-gradient(to top,#00798C,#03B0AC)',
                opacity: sel !== null && sel !== i ? 0.35 : v ? 1 : 0.25,
                boxShadow: sel === i ? '0 0 0 2px var(--ink)' : undefined,
              }}
            />
            <span className={'text-xs ' + (sel === i ? 'font-bold' : 'mt')}>{labels[i]}</span>
          </button>
        ))}
      </div>
      {sel === null ? (
        <Hint />
      ) : (
        <Detail>
          <b>
            {labels[sel]} {year}
          </b>
          : {values[sel]} usulan masuk ({pct(values[sel], total)}% dari total {total})
          {values[sel] === mx && values[sel] > 0 && ' · bulan puncak'}
        </Detail>
      )}
    </div>
  )
}

export const Bars = ({ rows, go }) => {
  const [sel, setSel] = useState(null)
  const mx = Math.max(...rows.map((r) => r[1]), 1)
  const total = rows.reduce((a, r) => a + r[1], 0)
  return (
    <div>
      <div className="space-y-1">
        {rows.map(([n, v], i) => (
          <button
            key={n}
            onClick={() => setSel(sel === i ? null : i)}
            aria-pressed={sel === i}
            className="w-full flex items-center gap-3 text-sm text-left rounded-lg px-2 py-1.5 -mx-2 hover:bg-[var(--tint)] transition"
            style={sel === i ? { background: 'var(--tint)', boxShadow: 'inset 3px 0 0 #DCE020' } : undefined}
          >
            <span className="w-36 mt shrink-0">{n}</span>
            <span className="flex-1 h-3 tn rounded-full overflow-hidden">
              <span
                className="block h-full rounded-full transition-all"
                style={{
                  width: (v / mx) * 100 + '%',
                  background: v === mx ? '#DCE020' : 'linear-gradient(90deg,#03B0AC,#05B0DD)',
                  opacity: sel !== null && sel !== i ? 0.4 : 1,
                }}
              />
            </span>
            <b className="w-7 text-right">{v}</b>
          </button>
        ))}
      </div>
      {sel === null ? (
        <Hint />
      ) : (
        <Detail action={go ? 'Lihat data inovasi' : null} onAction={() => go('inovasi')}>
          <b>{rows[sel][0]}</b>: {rows[sel][1]} usulan ({pct(rows[sel][1], total)}% dari seluruh direktorat)
        </Detail>
      )}
    </div>
  )
}
