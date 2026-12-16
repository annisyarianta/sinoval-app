import { useState } from 'react'
import { I, Card, Head } from '../components/ui'
import { CURRENT_YEAR } from '../data'
import { DIR, isUnitOf } from '../org'
import { UnitFields } from '../components/UnitFields'
import { addSubmission, listUsers } from '../store'

const MAX_WORDS = 300
const MAX_TITLE = 15
const MAX_MB = 5

const Field = ({ label, id, children }) => (
  <div>
    <label className="text-sm font-semibold" htmlFor={id}>
      {label}
    </label>
    <div className="mt-1.5">{children}</div>
  </div>
)

export function Daftar({ go, toast, user }) {
  const people = listUsers().filter((u) => u.nopeg !== user.nopeg)
  const [st, setSt] = useState(1)
  const [f, setF] = useState({ judul: '', dir: user.dir || DIR[0], unit: isUnitOf(user.dir, user.unit) ? user.unit : '', pic: user.nama, hp: user.hp, kat: 'Pelayanan', sum: '' })
  const [mem, setMem] = useState([''])
  const [file, setFile] = useState(null)
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const words = f.sum.trim() ? f.sum.trim().split(/\s+/).length : 0

  const titleWords = f.judul.trim() ? f.judul.trim().split(/\s+/).length : 0

  const onFile = (fl) => {
    if (!fl) return
    if (fl.type !== 'application/pdf') return (setErr('File harus berformat PDF.'), setFile(null))
    if (fl.size >= MAX_MB * 1024 * 1024)
      return (setErr(`Ukuran file harus kurang dari ${MAX_MB} MB.`), setFile(null))
    setErr('')
    setFile(fl)
  }
  const submit = () => {
    if (!file) return setErr('Unggah dokumen usulan (PDF) terlebih dahulu.')
    if (words > MAX_WORDS) return setErr(`Ringkasan maksimal ${MAX_WORDS} kata.`)
    const members = mem.filter(Boolean)
    try {
      addSubmission({
        y: CURRENT_YEAR,
        d: new Date().toISOString().slice(0, 10),
        n: f.judul.trim(),
        k: f.kat === 'Non pelayanan' ? 'Non Pelayanan' : f.kat,
        u: f.unit.trim(),
        s: 0,
        st: 'Pending',
        m: 1 + members.length,
        owner: user.nopeg,
        members,
        dir: f.dir,
        pic: f.pic,
        hp: f.hp,
        ringkasan: f.sum,
        dokumen: { nama: file.name, ukuran: file.size },
      })
    } catch (x) {
      return setErr(x.message)
    }
    toast('Usulan terkirim')
    go('progress')
  }

  return (
    <div className="max-w-3xl">
      <Head t="Daftar inovasi" sub="Dua langkah: data usulan, lalu dokumen pendukung" />

      <ol className="flex items-center mb-6" aria-label="Langkah pendaftaran">
        {['Data usulan', 'Dokumen'].map((x, i) => {
          const n = i + 1
          const on = st === n
          const ok = st > n
          return (
            <li key={x} className="flex items-center flex-1 last:flex-none">
              <span className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-full grid place-items-center text-sm font-bold"
                  style={{
                    background: ok ? '#03B0AC' : on ? '#DCE020' : 'var(--tint)',
                    color: ok ? '#fff' : on ? '#0A3D47' : 'var(--mute)',
                  }}
                >
                  {ok ? <I n="check" s={16} /> : n}
                </span>
                <span className={'text-sm ' + (on ? 'font-bold' : 'mt font-medium')}>{x}</span>
              </span>
              {i === 0 && (
                <span
                  className="flex-1 h-0.5 mx-4 rounded"
                  style={{ background: st > 1 ? '#03B0AC' : 'var(--line)' }}
                />
              )}
            </li>
          )
        })}
      </ol>

      <Card c="p-6 sm:p-8">
        {st === 1 ? (
          <form
            className="grid sm:grid-cols-2 gap-5"
            onSubmit={(e) => {
              e.preventDefault()
              if (titleWords <= MAX_TITLE) setSt(2)
            }}
          >
            <div className="sm:col-span-2">
              <Field label="Judul inovasi" id="judul">
                <input
                  id="judul"
                  className="inp"
                  required
                  value={f.judul}
                  onChange={set('judul')}
                  placeholder="Tulis judul yang singkat dan jelas"
                />
              </Field>
              <p
                role="status"
                className={
                  'text-xs mt-1.5 text-right ' +
                  (titleWords > MAX_TITLE ? 'text-red-700 dark:text-red-300 font-semibold' : 'mt')
                }
              >
                {titleWords}/{MAX_TITLE} kata
                {titleWords > MAX_TITLE && ', persingkat judul untuk melanjutkan'}
              </p>
            </div>
            <UnitFields dir={f.dir} unit={f.unit} onChange={(v) => setF({ ...f, ...v })} />
            <Field label="PIC" id="pic">
              <input id="pic" className="inp" required value={f.pic} onChange={set('pic')} />
            </Field>
            <Field label="No HP" id="hp">
              <input id="hp" className="inp" inputMode="tel" required value={f.hp} onChange={set('hp')} />
            </Field>
            <div className="sm:col-span-2 flex justify-end">
              <button className="btn">Lanjut ke dokumen</button>
            </div>
          </form>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 tn rounded-xl px-4 py-3 text-sm">
              <span className="mt">Usulan: </span>
              <b>{f.judul}</b>
              <span className="mt"> · {f.unit}</span>
            </div>
            <div className="sm:col-span-2">
              <Field label="Kategori inovasi" id="kat">
                <select id="kat" className="inp" value={f.kat} onChange={set('kat')}>
                  <option>Pelayanan</option>
                  <option>Non pelayanan</option>
                  <option>Talenta unggulan</option>
                </select>
              </Field>
            </div>
            <div>
              <p className="text-sm font-semibold mb-1.5">Anggota tim</p>
              {people.length === 0 ? (
                <p className="text-sm mt tn rounded-xl p-3">
                  Belum ada pegawai lain yang membuat akun. Minta rekan satu tim membuat akun SINOVAL terlebih dahulu.
                </p>
              ) : (
                <>
                  <div className="space-y-2">
                    {mem.map((m, i) => (
                      <div key={i} className="flex gap-2">
                        <select
                          className="inp"
                          aria-label={'Anggota ' + (i + 1)}
                          value={m}
                          onChange={(e) => setMem(mem.map((x, j) => (j === i ? e.target.value : x)))}
                        >
                          <option value="">Pilih anggota {i + 1}</option>
                          {people
                            .filter((u) => u.nopeg === m || !mem.includes(u.nopeg))
                            .map((u) => (
                              <option key={u.nopeg} value={u.nopeg}>
                                {u.nama} · {u.nopeg} · {u.unit}
                              </option>
                            ))}
                        </select>
                        {mem.length > 1 && (
                          <button
                            type="button"
                            className="btn2 !p-2 shrink-0"
                            aria-label={'Hapus anggota ' + (i + 1)}
                            onClick={() => setMem(mem.filter((_, j) => j !== i))}
                          >
                            <I n="x" s={16} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {mem.length < people.length && (
                    <button type="button" className="lk text-sm font-semibold mt-2" onClick={() => setMem([...mem, ''])}>
                      + Tambah anggota
                    </button>
                  )}
                </>
              )}
            </div>
            <div>
              <Field label="Ringkasan usulan" id="sum">
                <textarea id="sum" className="inp h-32" value={f.sum} onChange={set('sum')} />
              </Field>
              <p
                className={
                  'text-xs mt-1.5 text-right ' +
                  (words > MAX_WORDS ? 'text-red-700 dark:text-red-300 font-semibold' : 'mt')
                }
              >
                {words}/{MAX_WORDS} kata
              </p>
            </div>
            <label
              className="sm:col-span-2 border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer tn block transition hover:brightness-95"
              style={{ borderColor: file ? '#03B0AC' : 'var(--line)' }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                onFile(e.dataTransfer.files[0])
              }}
            >
              <span className="lk inline-block mb-2">
                <I n={file ? 'file' : 'up'} s={26} />
              </span>
              {file ? (
                <>
                  <p className="font-semibold text-sm">{file.name}</p>
                  <p className="mt text-xs mt-1">
                    {(file.size / 1024 / 1024).toFixed(2)} MB · klik untuk mengganti
                  </p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-sm">Pilih file atau seret ke sini</p>
                  <p className="mt text-xs mt-1">Format PDF, ukuran kurang dari {MAX_MB} MB</p>
                </>
              )}
              <input
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={(e) => onFile(e.target.files[0])}
              />
            </label>
            {err && (
              <p role="alert" className="sm:col-span-2 text-sm font-semibold text-red-700 dark:text-red-300">
                {err}
              </p>
            )}
            <div className="sm:col-span-2 flex justify-between">
              <button className="btn2" onClick={() => setSt(1)}>
                Kembali
              </button>
              <button className="btn" onClick={submit}>
                Kirim usulan
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
