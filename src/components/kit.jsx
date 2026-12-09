import { useEffect, useRef, useState } from 'react'
import { I, Card } from './ui'
import { STAGES, pc, CURRENT_YEAR } from '../data'

export const Chips = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-2" role="group">
    {options.map(([k, l, n]) => (
      <button
        key={k}
        onClick={() => onChange(k)}
        aria-pressed={value === k}
        className={
          'rounded-full px-4 py-1.5 text-sm font-semibold border transition ' +
          (value === k
            ? 'text-white border-transparent shadow-md shadow-teal/20'
            : 'sf ln mt hover:bg-[var(--tint)]')
        }
        style={value === k ? { background: 'linear-gradient(90deg,#008C88,#00798C)' } : undefined}
      >
        {l}
        {n !== undefined && (
          <span className={'ml-2 text-xs ' + (value === k ? 'text-white/80' : '')}>{n}</span>
        )}
      </button>
    ))}
  </div>
)

export const Search = ({ value, onChange, placeholder = 'Cari', className = '' }) => (
  <div className={'relative ' + className}>
    <span className="absolute left-3 top-1/2 -translate-y-1/2 mt">
      <I n="search" s={16} />
    </span>
    <input
      className="inp"
      style={{ paddingLeft: '2.3rem' }}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={placeholder}
    />
  </div>
)

export const StagePill = ({ p }) => (
  <span
    className={
      'pill whitespace-nowrap ' +
      (p.st === 'Reject' ? 'bg-red-500/15 text-red-700 dark:text-red-300' : pc[p.s > 3 ? 1 : p.s > 1 ? 2 : 0])
    }
  >
    {p.st === 'Reject' ? 'Ditolak' : STAGES[p.s]}
  </span>
)

export const Modal = ({ title, sub, onClose, children }) => {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <Card c="w-full max-w-lg p-6 pop max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between gap-4">
          <div>
            {sub && <p className="mt text-sm">{sub}</p>}
            <h2 className="font-bold text-lg mt-1 leading-snug">{title}</h2>
          </div>
          <button onClick={onClose} aria-label="Tutup" className="mt self-start">
            <I n="x" />
          </button>
        </div>
        {children}
      </Card>
    </div>
  )
}

export const YearSelect = ({ years, value, onChange }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const h = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const k = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', h)
    document.addEventListener('keydown', k)
    return () => {
      document.removeEventListener('mousedown', h)
      document.removeEventListener('keydown', k)
    }
  }, [open])
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="btn2 flex items-center gap-2.5 !pl-3"
      >
        <span className="lk">
          <I n="cal" s={18} />
        </span>
        <span className="mt font-medium hidden sm:inline">Tahun</span>
        <b>{value}</b>
        <span className={'mt transition-transform ' + (open ? 'rotate-180' : '')}>
          <I n="chev" s={16} />
        </span>
      </button>
      {open && (
        <Card
          c="absolute left-0 top-12 w-52 p-1.5 shadow-xl pop z-50"
          role="listbox"
          aria-label="Pilih tahun"
        >
          {years.map((y) => (
            <button
              key={y}
              role="option"
              aria-selected={y === value}
              onClick={() => {
                onChange(y)
                setOpen(false)
              }}
              className="w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-left hover:bg-[var(--tint)] transition"
              style={
                y === value
                  ? { background: 'var(--tint)', fontWeight: 700, boxShadow: 'inset 3px 0 0 #DCE020' }
                  : undefined
              }
            >
              <span>
                {y}
                {y === CURRENT_YEAR && <span className="ml-2 text-xs mt font-medium">berjalan</span>}
              </span>
              {y === value && (
                <span className="lk">
                  <I n="check" s={16} />
                </span>
              )}
            </button>
          ))}
        </Card>
      )}
    </div>
  )
}
