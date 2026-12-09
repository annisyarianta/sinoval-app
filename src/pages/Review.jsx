import { useState } from 'react'
import { byYear } from '../data'
import { I, Head, Tbl, Pill } from '../components/ui'
import { Empty } from '../components/dash'
import { Chips, Modal } from '../components/kit'

const LBL = { Pending: 'Menunggu', Accept: 'Diteruskan', Reject: 'Ditolak' }

export function Review({ toast, year }) {
  const [m, setM] = useState(null)
  const [rows, setR] = useState(byYear(year))
  const [f, setF] = useState('all')
  const act = (s) => {
    setR(rows.map((r) => (r === m ? { ...r, st: s } : r)))
    toast(
      s === 'Reject'
        ? 'Usulan ditolak'
        : s === 'Accept'
          ? 'Usulan diteruskan ke asesmen'
          : 'Usulan dikembalikan untuk revisi',
    )
    setM(null)
  }
  const n = (k) => rows.filter((r) => r.st === k).length
  const view = rows.filter((r) => f === 'all' || r.st === f)
  return (
    <div>
      <Head
        t="Review usulan"
        sub={`Periksa kelengkapan usulan ${year}, tentukan bidang dan jadwal presentasi`}
      />
      <div className="mb-4">
        <Chips
          value={f}
          onChange={setF}
          options={[
            ['all', 'Semua', rows.length],
            ['Pending', 'Menunggu', n('Pending')],
            ['Accept', 'Diteruskan', n('Accept')],
            ['Reject', 'Ditolak', n('Reject')],
          ]}
        />
      </div>
      {view.length === 0 ? (
        <Empty
          icon="eye"
          title="Tidak ada usulan"
          text="Tidak ada usulan dengan status ini pada tahun terpilih."
        />
      ) : (
        <Tbl head={['Judul', 'Kategori', 'Bidang', 'Status', 'Jadwal presentasi', '']}>
          {view.map((p) => (
            <tr key={p.n} className="hover:bg-[var(--tint)] transition-colors">
              <td className="font-semibold max-w-xs">{p.n}</td>
              <td className="mt">{p.k}</td>
              <td>
                <select className="inp !w-36 !py-1.5" aria-label="Bidang inovasi">
                  <option>Pilih bidang</option>
                  <option>Manajemen</option>
                  <option>Research klinis</option>
                  <option>Non klinis</option>
                </select>
              </td>
              <td>
                <Pill t={LBL[p.st]} tone={p.st} />
              </td>
              <td>
                <input type="datetime-local" className="inp !py-1.5 !w-48" aria-label="Jadwal presentasi" />
              </td>
              <td>
                <button className="btn !p-2" onClick={() => setM(p)} aria-label="Tinjau proposal">
                  <I n="eye" s={16} />
                </button>
              </td>
            </tr>
          ))}
        </Tbl>
      )}
      {m && (
        <Modal title={m.n} sub="Tinjau usulan" onClose={() => setM(null)}>
          <dl className="grid grid-cols-3 gap-y-2.5 text-sm mt-5">
            <dt className="mt">Unit kerja</dt>
            <dd className="col-span-2">{m.u}</dd>
            <dt className="mt">Kategori</dt>
            <dd className="col-span-2">{m.k}</dd>
            <dt className="mt">Tanggal daftar</dt>
            <dd className="col-span-2">{m.d}</dd>
          </dl>
          <label className="text-sm font-semibold block mt-5" htmlFor="cat">
            Catatan untuk pengusul
          </label>
          <textarea
            id="cat"
            className="inp mt-1.5 h-24"
            placeholder="Wajib diisi jika ditolak atau direvisi"
          ></textarea>
          <div className="flex flex-wrap gap-2 justify-end mt-5">
            <button className="btn2" onClick={() => act('Reject')}>
              Ditolak
            </button>
            <button className="btn2" onClick={() => act('Pending')}>
              Direvisi
            </button>
            <button className="btn" onClick={() => act('Accept')}>
              Diteruskan
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
