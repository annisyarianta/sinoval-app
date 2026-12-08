import { PROJ } from '../data'
import { Card, Head, Track } from '../components/ui'

export function Progress() {
  return (
    <div>
      <Head t="Progres inovasi" sub="Pantau tahapan setiap usulan Anda" />
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {PROJ.slice(0, 4).map((p) => (
            <Card key={p.n} c="p-6">
              <p className="font-semibold mb-6">{p.n}</p>
              <Track cur={p.s} />
            </Card>
          ))}
        </div>
        <Card c="p-6 h-fit">
          <p className="font-bold">Pengumuman</p>
          <div className="mt-4 tn rounded-xl p-4 text-sm">
            <b>Jadwal presentasi seleksi 2026</b>
            <p className="mt mt-1">
              Presentasi berlangsung 14–15 Desember melalui Zoom. Cek menu Jadwal untuk jam Anda.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
