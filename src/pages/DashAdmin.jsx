import { Card, Head } from '../components/ui'

export function DashAdmin() {
  const D = [
    ['Umum', 4],
    ['Perencanaan', 9],
    ['Medik & Keperawatan', 28],
    ['Penunjang', 17],
    ['Keuangan', 6],
    ['SDM', 14],
  ]
  const mx = 28
  return (
    <div>
      <Head t="Dashboard admin" sub="Ringkasan seluruh usulan inovasi" />
      <div className="grid sm:grid-cols-3 gap-4 mb-4">
        {[
          ['Total inovasi', 78],
          ['Pemenang inovasi', 0],
          ['Implementasi', 0],
        ].map(([l, v]) => (
          <Card key={l} c="p-5">
            <p className="mt text-sm">{l}</p>
            <p className="text-4xl font-extrabold mt-2">{v}</p>
          </Card>
        ))}
      </div>
      <div className="grid lg:grid-cols-5 gap-4">
        <Card c="p-6 lg:col-span-2">
          <p className="font-bold">Kategori usulan</p>
          <div className="flex items-center gap-6 mt-5">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#05B0DD" strokeWidth="5" />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#03B0AC"
                strokeWidth="5"
                strokeDasharray="58.6 88"
              />
            </svg>
            <ul className="text-sm space-y-2">
              <li className="flex items-center gap-2">
                <i className="w-3 h-3 rounded-full bg-teal"></i>Pelayanan <b>52</b>
              </li>
              <li className="flex items-center gap-2">
                <i className="w-3 h-3 rounded-full bg-cyan"></i>Non pelayanan <b>26</b>
              </li>
            </ul>
          </div>
        </Card>
        <Card c="p-6 lg:col-span-3">
          <p className="font-bold mb-4">Proposal per direktorat</p>
          <div className="space-y-3">
            {D.map(([n, v]) => (
              <div key={n} className="flex items-center gap-3 text-sm">
                <span className="w-36 mt shrink-0">{n}</span>
                <span className="flex-1 h-3 tn rounded-full overflow-hidden">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: (v / mx) * 100 + '%', background: v === mx ? '#DCE020' : '#03B0AC' }}
                  ></span>
                </span>
                <b className="w-6 text-right">{v}</b>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
