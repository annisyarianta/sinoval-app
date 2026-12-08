import { PROJ } from '../data'
import { I, Pill, Card, Head, Tbl } from '../components/ui'

export function Monev({ admin }) {
  const D = ['Laporan Monev', 'Manajemen risiko', 'Logbook', 'Dokumen lainnya']
  return (
    <div>
      <Head t="Monitoring dan evaluasi" sub="Laporan implementasi per triwulan, semester dan tahunan" />
      {!admin && (
        <Card c="p-6 mb-4">
          <div className="grid sm:grid-cols-2 gap-3">
            {D.map((d) => (
              <label
                key={d}
                className="border-2 border-dashed ln rounded-xl p-4 flex items-center gap-3 cursor-pointer tn"
              >
                <span className="lk">
                  <I n="up" />
                </span>
                <span>
                  <b className="text-sm block">{d}</b>
                  <span className="mt text-xs">Unggah PDF</span>
                </span>
                <input type="file" className="sr-only" />
              </label>
            ))}
          </div>
        </Card>
      )}
      <Tbl head={['Judul', ...D]}>
        {PROJ.slice(2, 4).map((p, i) => (
          <tr key={p.n}>
            <td className="font-semibold max-w-xs">{p.n}</td>
            {D.map((d, j) => (
              <td key={d}>
                <Pill t={(i + j) % 2 ? 'Pending' : 'Accept'} />
              </td>
            ))}
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
