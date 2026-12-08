import { STAGES, PROJ, pc } from '../data'
import { I, Av, Head, Tbl } from '../components/ui'

export function DashPeserta({ go }) {
  return (
    <div>
      <Head t="Selamat datang kembali" sub={'Total inovasi Anda: ' + PROJ.length}>
        <button className="btn flex items-center gap-2" onClick={() => go('daftar')}>
          <I n="plus" s={16} /> Daftar inovasi
        </button>
      </Head>
      <Tbl head={['Judul inovasi', 'Tanggal daftar', 'Anggota', 'Status', '']}>
        {PROJ.map((p) => (
          <tr key={p.n}>
            <td className="font-semibold max-w-xs">{p.n}</td>
            <td className="mt whitespace-nowrap">{p.d}</td>
            <td>
              <Av n={p.m} />
            </td>
            <td>
              <span className={'pill ' + pc[p.s > 3 ? 1 : p.s > 1 ? 2 : 0]}>{STAGES[p.s]}</span>
            </td>
            <td>
              <button className="lk font-semibold text-sm" onClick={() => go('progress')}>
                Lihat
              </button>
            </td>
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
