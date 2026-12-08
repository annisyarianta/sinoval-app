import { useState } from 'react'
import { PROJ } from '../data'
import { Head, Tbl } from '../components/ui'

export function Inovasi() {
  const [q, setQ] = useState('')
  return (
    <div>
      <Head t="Data inovasi" sub={PROJ.length + ' usulan terdaftar'}>
        <input
          className="inp !w-64"
          placeholder="Cari judul inovasi"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Cari"
        />
      </Head>
      <Tbl head={['Judul', 'Tanggal', 'Kategori', 'Unit kerja', 'Laporan Monev']}>
        {PROJ.filter((p) => p.n.toLowerCase().includes(q.toLowerCase())).map((p) => (
          <tr key={p.n}>
            <td className="font-semibold max-w-xs">{p.n}</td>
            <td className="mt whitespace-nowrap">{p.d}</td>
            <td>{p.k}</td>
            <td className="mt">{p.u}</td>
            <td>
              <span className="mt">Belum ada</span>
            </td>
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
