import LOGO from '../assets/logo.png'
import { IC, STAGES } from '../data'
import { useTheme } from '../theme'

export const I = ({ n, s = 18 }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={IC[n]} />
  </svg>
)

export const Pill = ({ t, tone }) => {
  const k = tone ?? t
  const c =
    k === 'Reject'
      ? 'bg-red-500/15 text-red-700 dark:text-red-300'
      : k === 'Pending'
        ? 'tn mt'
        : k === 'Accept'
          ? 'bg-teal/15 text-[#02736F] dark:text-[#5EE0DC]'
          : 'bg-cyan/15 text-[#036C8C] dark:text-[#6FD3EE]'
  return <span className={'pill ' + c}>{t}</span>
}

export const Av = ({ n }) => (
  <span className="flex -space-x-2">
    {Array.from({ length: n }).map((_, i) => (
      <span
        key={i}
        className="w-6 h-6 rounded-full border-2 border-[var(--sf)]"
        style={{ background: ['#03B0AC', '#05B0DD', '#DCE020', '#00798C'][i % 4] }}
      ></span>
    ))}
  </span>
)

export const Card = ({ c = '', children, ...rest }) => (
  <div className={'sf border ln rounded-2xl ' + c} {...rest}>
    {children}
  </div>
)

export const Head = ({ t, sub, children }) => (
  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
    <div>
      <span className="block w-10 h-1.5 rounded bg-lime mb-3" />
      <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{t}</h1>
      {sub && <p className="mt text-sm mt-1">{sub}</p>}
    </div>
    {children}
  </div>
)

export const Tbl = ({ head, children }) => (
  <Card c="scroll-x">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </Card>
)

export const Logo = ({ h = 36 }) => (
  <span className="logo">
    <img src={LOGO} alt="Kemenkes RSJPD Harapan Kita" style={{ height: h }} />
  </span>
)

export const Track = ({ cur }) => (
  <ol className="flex items-start w-full">
    {STAGES.map((s, i) => (
      <li key={s} className="flex-1 flex flex-col items-center text-center relative">
        {i > 0 && (
          <span
            className="absolute top-4 right-1/2 w-full h-0.5"
            style={{ background: i <= cur ? '#03B0AC' : 'var(--line)' }}
          ></span>
        )}
        <span
          className="relative z-10 w-8 h-8 rounded-full grid place-items-center text-xs font-bold"
          style={{
            background: i < cur ? '#03B0AC' : i === cur ? '#DCE020' : 'var(--sf)',
            border: i > cur ? '2px solid var(--line)' : '0',
            color: i < cur ? '#fff' : i === cur ? '#0A3D47' : 'var(--mute)',
          }}
        >
          {i < cur ? <I n="check" s={14} /> : i + 1}
        </span>
        <span className={'text-[11px] mt-2 leading-tight px-1 ' + (i === cur ? 'font-bold' : 'mt')}>{s}</span>
      </li>
    ))}
  </ol>
)

export const ThemeToggle = ({ className = '' }) => {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      className={'btn2 !p-2 ' + className}
      aria-label={dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
      title={dark ? 'Mode terang' : 'Mode gelap'}
    >
      <I n={dark ? 'sun' : 'moon'} />
    </button>
  )
}
