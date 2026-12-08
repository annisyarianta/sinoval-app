import { useState } from 'react'
import { PROJ } from '../data'
import { I, Pill, Card, Head, Tbl } from '../components/ui'

export function Review({ toast }) {
  const [m, setM] = useState(null)
  const [rows, setR] = useState(PROJ)
  const act = (s) => {
    setR(rows.map((r) => (r === m ? { ...r, st: s } : r)))
    toast(
      s === 'Reject'
        ? 'Usulan ditolak'
        : s === 'Accept'
          ? 'Usulan diteruskan'
          : 'Usulan dikembalikan untuk revisi',
    )
    setM(null)
  }
  return (
    <div>
      <Head t="Review usulan" sub="Periksa kelengkapan, tentukan bidang dan jadwal presentasi" />
      <Tbl head={['Judul', 'Kategori', 'Bidang', 'Status', 'Jadwal', '']}>
        {rows.map((p) => (
          <tr key={p.n}>
            <td className="font-semibold max-w-xs">{p.n}</td>
            <td>{p.k}</td>
            <td>
              <select className="inp !w-36 !py-1.5" aria-label="Bidang inovasi">
                <option>Pilih bidang</option>
                <option>Manajemen</option>
                <option>Research klinis</option>
                <option>Non klinis</option>
              </select>
            </td>
            <td>
              <Pill t={p.st} />
            </td>
            <td>
              <input type="datetime-local" className="inp !py-1.5 !w-48" aria-label="Jadwal presentasi" />
            </td>
            <td>
              <button className="btn2 !p-2" onClick={() => setM(p)} aria-label="Lihat proposal">
                <I n="eye" s={16} />
              </button>
            </td>
          </tr>
        ))}
      </Tbl>
      {m && (
        <div
          className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
        >
          <Card c="w-full max-w-lg p-6 pop">
            <div className="flex justify-between gap-4">
              <div>
                <p className="mt text-sm">Format usulan inovasi</p>
                <h2 className="font-bold text-lg mt-1">{m.n}</h2>
              </div>
              <button onClick={() => setM(null)} aria-label="Tutup" className="mt">
                <I n="x" />
              </button>
            </div>
            <dl className="grid grid-cols-3 gap-y-2 text-sm mt-5">
              <dt className="mt">Unit kerja</dt>
              <dd className="col-span-2">{m.u}</dd>
              <dt className="mt">Kategori</dt>
              <dd className="col-span-2">{m.k}</dd>
              <dt className="mt">Tanggal daftar</dt>
              <dd className="col-span-2">{m.d}</dd>
            </dl>
            <label className="text-sm font-semibold block mt-5">Catatan untuk pengusul</label>
            <textarea
              className="inp mt-1.5 h-20"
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
          </Card>
        </div>
      )}
    </div>
  )
}
