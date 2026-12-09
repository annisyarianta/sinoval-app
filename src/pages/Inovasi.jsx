import { useState } from 'react'
import { byYear, STAGES } from '../data'
import { Av, Head, Tbl, Track } from '../components/ui'
import { Empty } from '../components/dash'
import { Chips, Modal, Search, StagePill } from '../components/kit'

export function Inovasi({ year }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [m, setM] = useState(null)
  const all = byYear(year)
  const rows = all.filter(
    (p) => (cat === 'all' || p.k === cat) && p.n.toLowerCase().includes(q.toLowerCase()),
  )
  const cnt = (k) => all.filter((p) => p.k === k).length
  return (
    <div>
      <Head
        t="Data inovasi"
        sub={`${all.length} usulan terdaftar pada tahun ${year}. Klik baris untuk melihat detail.`}
      >
        <Search value={q} onChange={setQ} placeholder="Cari judul inovasi" className="w-full sm:w-72" />
      </Head>
      <div className="mb-4">
        <Chips
          value={cat}
          onChange={setCat}
          options={[
            ['all', 'Semua', all.length],
            ['Pelayanan', 'Pelayanan', cnt('Pelayanan')],
            ['Non Pelayanan', 'Non pelayanan', cnt('Non Pelayanan')],
          ]}
        />
      </div>
      {rows.length === 0 ? (
        <Empty
          icon="db"
          title="Tidak ada usulan yang cocok"
          text="Ubah kata kunci atau filter, atau pilih tahun lain."
        />
      ) : (
        <Tbl head={['Judul', 'Kategori', 'Unit kerja', 'Tahap', 'Tanggal']}>
          {rows.map((p) => (
            <tr
              key={p.n}
              onClick={() => setM(p)}
              className="cursor-pointer hover:bg-[var(--tint)] transition-colors"
            >
              <td className="font-semibold max-w-xs">{p.n}</td>
              <td>
                <span className="pill tn mt">{p.k}</span>
              </td>
              <td className="mt">{p.u}</td>
              <td>
                <StagePill p={p} />
              </td>
              <td className="mt whitespace-nowrap">{p.d}</td>
            </tr>
          ))}
        </Tbl>
      )}
      {m && (
        <Modal title={m.n} sub="Detail usulan" onClose={() => setM(null)}>
          <div className="mt-6">
            <Track cur={m.s} />
          </div>
          <dl className="grid grid-cols-3 gap-y-2.5 text-sm mt-7">
            <dt className="mt">Unit kerja</dt>
            <dd className="col-span-2">{m.u}</dd>
            <dt className="mt">Kategori</dt>
            <dd className="col-span-2">{m.k}</dd>
            <dt className="mt">Tanggal daftar</dt>
            <dd className="col-span-2">{m.d}</dd>
            <dt className="mt">Tahap</dt>
            <dd className="col-span-2">
              {m.st === 'Reject' ? 'Ditolak pada tahap ' + STAGES[m.s] : STAGES[m.s]}
            </dd>
            <dt className="mt">Anggota tim</dt>
            <dd className="col-span-2">
              <Av n={m.m} />
            </dd>
          </dl>
        </Modal>
      )}
    </div>
  )
}
