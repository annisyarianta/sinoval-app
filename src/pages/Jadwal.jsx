import { Card, Head } from '../components/ui'

export function Jadwal() {
  const E = {
    9: 'Review usulan',
    14: 'Presentasi sesi 1',
    15: 'Presentasi sesi 2',
    22: 'Pengumuman pemenang',
  }
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
  return (
    <div>
      <Head t="Jadwal kegiatan" sub="Desember 2026" />
      <Card c="p-2 sm:p-4 scroll-x">
        <div className="grid grid-cols-7 min-w-[640px] text-sm">
          {days.map((d) => (
            <div key={d} className="mt font-semibold text-center py-2">
              {d}
            </div>
          ))}
          {Array.from({ length: 1 }).map((_, i) => (
            <div key={'b' + i}></div>
          ))}
          {Array.from({ length: 31 }).map((_, i) => {
            const d = i + 1
            return (
              <div key={d} className={'min-h-[84px] border ln p-2 ' + (d === 8 ? 'tn' : '')}>
                <span
                  className={
                    d === 8
                      ? 'inline-grid place-items-center w-6 h-6 rounded-full bg-lime text-[#0A3D47] font-bold'
                      : 'mt'
                  }
                >
                  {d}
                </span>
                {E[d] && (
                  <p className="mt-1.5 text-xs font-semibold rounded-md px-1.5 py-1 bg-teal/15 text-[#02736F]">
                    {E[d]}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
