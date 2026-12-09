import { PROJ, WINNERS } from '../data'
import { I, Card } from '../components/ui'
import { Empty, Hero } from '../components/dash'

const unit = (n) => PROJ.find((p) => p.n === n)?.u

export function Pemenang({ year }) {
  const C = WINNERS[year]
  const total = C ? C.reduce((a, [, w]) => a + w.length, 0) : 0
  return (
    <div>
      <Hero title={`Pemenang inovasi ${year}`} sub="Hasil akhir penilaian periode ini">
        {C && (
          <span className="rounded-xl bg-white/15 border border-white/25 px-4 py-2 text-sm font-semibold backdrop-blur">
            {total} inovasi terpilih
          </span>
        )}
      </Hero>
      {!C ? (
        <Empty
          icon="trophy"
          title="Pemenang belum diumumkan"
          text="Pengumuman pemenang dijadwalkan 22 Desember. Cek menu Jadwal untuk detailnya."
        />
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {C.map(([k, w]) => (
            <Card key={k} c="overflow-hidden transition hover:shadow-lg">
              <div
                className="h-1.5"
                style={{ background: 'linear-gradient(90deg,#03B0AC,#05B0DD,#DCE020)' }}
              />
              <div className="p-6">
                <p className="font-bold mb-5">{k}</p>
                {w.length === 0 && <p className="mt text-sm">Tidak ada pemenang pada kategori ini.</p>}
                <ol className="space-y-4">
                  {w.map((x, i) => (
                    <li key={x} className="flex gap-3">
                      <span
                        className={
                          'shrink-0 w-9 h-9 rounded-full grid place-items-center font-extrabold text-sm ' +
                          (i === 0 ? 'text-[#0A3D47]' : 'text-white')
                        }
                        style={{
                          background:
                            k === 'Talenta unggulan'
                              ? 'linear-gradient(135deg,#05B0DD,#0386A8)'
                              : i === 0
                                ? 'linear-gradient(135deg,#DCE020,#B9C21A)'
                                : 'linear-gradient(135deg,#03B0AC,#00798C)',
                        }}
                      >
                        {k === 'Talenta unggulan' ? <I n="star" s={16} /> : i + 1}
                      </span>
                      <span>
                        <b className="text-sm block leading-snug">{x}</b>
                        {unit(x) && <span className="mt text-xs">{unit(x)}</span>}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
