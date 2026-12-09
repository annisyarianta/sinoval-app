import { useState } from 'react'
import { Head, Tbl } from '../components/ui'
import { Chips, Search } from '../components/kit'

const U0 = [
  { n: 'Pengelola Inovasi', id: '10001', r: 'Master Admin', on: true },
  { n: 'Penguji A', id: '20413', r: 'Reviewer', on: true },
  { n: 'Penguji B', id: '20587', r: 'Reviewer', on: true },
  { n: 'Pengusul C', id: '31092', r: 'Peserta', on: false },
  { n: 'Pengusul D', id: '31140', r: 'Peserta', on: true },
]
const TONE = {
  'Master Admin': 'bg-lime/40 text-[#4B4F00] dark:text-[#E6EA6A]',
  Reviewer: 'bg-cyan/15 text-[#036C8C] dark:text-[#6FD3EE]',
  Peserta: 'bg-teal/15 text-[#02736F] dark:text-[#5EE0DC]',
}

export function Users() {
  const [u, setU] = useState(U0)
  const [q, setQ] = useState('')
  const [f, setF] = useState('all')
  const set = (id, patch) => setU(u.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const rows = u.filter(
    (x) => (f === 'all' || x.r === f) && (x.n + x.id).toLowerCase().includes(q.toLowerCase()),
  )
  const c = (r) => u.filter((x) => x.r === r).length
  return (
    <div>
      <Head t="Pengguna" sub="Atur peran dan status akun: Master Admin, Reviewer, dan Peserta">
        <Search value={q} onChange={setQ} placeholder="Cari nama atau nopeg" className="w-full sm:w-72" />
      </Head>
      <div className="mb-4">
        <Chips
          value={f}
          onChange={setF}
          options={[
            ['all', 'Semua', u.length],
            ['Master Admin', 'Master Admin', c('Master Admin')],
            ['Reviewer', 'Reviewer', c('Reviewer')],
            ['Peserta', 'Peserta', c('Peserta')],
          ]}
        />
      </div>
      <Tbl head={['Pengguna', 'Nopeg', 'Peran', 'Aktif']}>
        {rows.map((x) => (
          <tr key={x.id} className="hover:bg-[var(--tint)] transition-colors">
            <td>
              <span className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-full grid place-items-center text-white font-bold text-sm"
                  style={{ background: 'linear-gradient(135deg,#03B0AC,#05B0DD)', opacity: x.on ? 1 : 0.45 }}
                >
                  {x.n[0]}
                </span>
                <b className={x.on ? '' : 'mt'}>{x.n}</b>
              </span>
            </td>
            <td className="mt">{x.id}</td>
            <td>
              <span className="flex items-center gap-2">
                <span className={'pill ' + TONE[x.r]}>{x.r}</span>
                <select
                  className="inp !w-36 !py-1.5"
                  value={x.r}
                  onChange={(e) => set(x.id, { r: e.target.value })}
                  aria-label={'Peran ' + x.n}
                >
                  <option>Master Admin</option>
                  <option>Reviewer</option>
                  <option>Peserta</option>
                </select>
              </span>
            </td>
            <td>
              <button
                role="switch"
                aria-checked={x.on}
                aria-label={'Aktif ' + x.n}
                onClick={() => set(x.id, { on: !x.on })}
                className="w-11 h-6 rounded-full relative transition-colors"
                style={{ background: x.on ? '#03B0AC' : 'var(--line)' }}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                  style={{ left: x.on ? '1.4rem' : '0.15rem' }}
                />
              </button>
            </td>
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
