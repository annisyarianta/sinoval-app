import { STAGES, SUMMARY, MONTHS } from '../data'
import { Card } from '../components/ui'
import { Hero, Stat, Donut, Funnel, Columns, Bars } from '../components/dash'

export function DashAdmin({ go, year }) {
  const s = SUMMARY[year]
  const delta = s.prev ? Math.round(((s.total - s.prev) / s.prev) * 100) : null
  return (
    <div>
      <Hero title="Halo, Pengelola Inovasi" sub={`Ringkasan seluruh usulan inovasi tahun ${year}`}>
        <span className="rounded-xl bg-white/15 border border-white/25 px-4 py-2 text-sm font-semibold backdrop-blur">
          {s.total} usulan terdaftar
        </span>
      </Hero>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-4">
        <Stat
          icon="db"
          label="Total inovasi"
          onClick={() => go('inovasi')}
          value={s.total}
          tone="teal"
          note={
            delta === null ? 'Tahun pertama di aplikasi' : `${delta > 0 ? '+' : ''}${delta}% dari ${year - 1}`
          }
        />
        <Stat
          icon="eye"
          label="Menunggu review"
          onClick={() => go('review')}
          value={s.wait}
          tone="cyan"
          note={s.wait ? 'Perlu diperiksa admin' : 'Semua usulan sudah ditinjau'}
        />
        <Stat
          icon="trophy"
          label="Pemenang inovasi"
          onClick={() => go('pemenang')}
          value={s.win}
          tone="lime"
          note={s.win ? 'Sudah diumumkan' : 'Belum diumumkan'}
        />
        <Stat
          icon="check"
          label="Implementasi"
          onClick={() => go('monev')}
          value={s.impl}
          tone="deep"
          note={s.impl ? 'Wajib mengisi laporan Monev' : 'Belum ada yang berjalan'}
        />
      </div>

      <div className="grid lg:grid-cols-5 gap-4 mb-4">
        <Card c="p-6 lg:col-span-3">
          <p className="font-bold">Perjalanan usulan</p>
          <p className="mt text-sm mb-5">Jumlah usulan yang mencapai tiap tahap</p>
          <Funnel
            labels={STAGES}
            values={s.funnel}
            go={go}
            pages={[
              ['inovasi', 'Data inovasi'],
              ['review', 'Review'],
              ['assess', 'Assessment'],
              ['pemenang', 'Pemenang'],
              ['monev', 'Monev'],
            ]}
          />
        </Card>
        <Card c="p-6 lg:col-span-2">
          <p className="font-bold">Kategori usulan</p>
          <p className="mt text-sm mb-5">Pelayanan dan non pelayanan</p>
          <Donut
            data={[
              { label: 'Pelayanan', value: s.pel, color: '#03B0AC' },
              { label: 'Non pelayanan', value: s.non, color: '#05B0DD' },
            ]}
          />
        </Card>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        <Card c="p-6 lg:col-span-3">
          <p className="font-bold">Usulan masuk per bulan</p>
          <p className="mt text-sm">Bulan puncak ditandai kuning. Klik batang untuk detail</p>
          <Columns labels={MONTHS} values={s.month} year={year} />
        </Card>
        <Card c="p-6 lg:col-span-2">
          <p className="font-bold mb-5">Proposal per direktorat</p>
          <Bars rows={s.dir} go={go} />
        </Card>
      </div>
    </div>
  )
}
