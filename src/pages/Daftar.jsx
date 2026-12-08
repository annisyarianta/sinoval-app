import { useState } from 'react'
import { I, Card, Head } from '../components/ui'

export function Daftar({ go, toast }) {
  const [st, setSt] = useState(1)
  const [f, setF] = useState('')
  const [mem, setMem] = useState(['', ''])
  return (
    <div className="max-w-3xl">
      <Head t="Daftar inovasi" sub="Dua langkah: data usulan, lalu dokumen pendukung" />
      <div className="flex gap-2 mb-5 text-sm font-semibold">
        {['Data usulan', 'Dokumen'].map((x, i) => (
          <span
            key={x}
            className={'pill !px-4 !py-1.5 ' + (st === i + 1 ? 'bg-[#00798C] text-white' : 'tn mt')}
          >
            {i + 1}. {x}
          </span>
        ))}
      </div>
      <Card c="p-6">
        {st === 1 ? (
          <form
            className="grid sm:grid-cols-2 gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              setSt(2)
            }}
          >
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold">Judul inovasi</label>
              <input className="inp mt-1.5" required value={f} onChange={(e) => setF(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-semibold">Direktorat</label>
              <select className="inp mt-1.5">
                <option>Perencanaan dan Pengembangan Strategi Layanan</option>
                <option>Medik dan Keperawatan</option>
                <option>SDM, Pendidikan dan Penelitian</option>
                <option>Keuangan dan Barang Milik Negara</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold">Unit kerja</label>
              <input className="inp mt-1.5" required />
            </div>
            <div>
              <label className="text-sm font-semibold">PIC</label>
              <input className="inp mt-1.5" required />
            </div>
            <div>
              <label className="text-sm font-semibold">No HP</label>
              <input className="inp mt-1.5" inputMode="tel" required />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button className="btn">Lanjut ke dokumen</button>
            </div>
          </form>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold">Kategori inovasi</label>
              <select className="inp mt-1.5">
                <option>Pelayanan</option>
                <option>Non pelayanan</option>
                <option>Talenta unggulan</option>
              </select>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1.5">Anggota tim</p>
              <div className="space-y-2">
                {mem.map((m, i) => (
                  <input
                    key={i}
                    className="inp"
                    placeholder={'Anggota ' + (i + 1)}
                    value={m}
                    onChange={(e) => setMem(mem.map((x, j) => (j === i ? e.target.value : x)))}
                  />
                ))}
              </div>
              <button className="lk text-sm font-semibold mt-2" onClick={() => setMem([...mem, ''])}>
                + Tambah anggota
              </button>
            </div>
            <div>
              <label className="text-sm font-semibold">Ringkasan usulan (maks. 300 kata)</label>
              <textarea className="inp mt-1.5 h-32"></textarea>
            </div>
            <label className="sm:col-span-2 border-2 border-dashed ln rounded-xl p-8 text-center cursor-pointer tn block">
              <span className="lk inline-block mb-2">
                <I n="up" s={24} />
              </span>
              <p className="font-semibold text-sm">Pilih file atau seret ke sini</p>
              <p className="mt text-xs mt-1">Format PDF, ukuran kurang dari 5 MB</p>
              <input type="file" accept="application/pdf" className="sr-only" />
            </label>
            <div className="sm:col-span-2 flex justify-between">
              <button className="btn2" onClick={() => setSt(1)}>
                Kembali
              </button>
              <button
                className="btn"
                onClick={() => {
                  toast('Usulan terkirim')
                  go('progress')
                }}
              >
                Kirim usulan
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
