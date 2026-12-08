import { Card, Head } from '../components/ui'

export function Pemenang() {
  const C = [
    [
      'Pelayanan',
      [
        'Pengembangan instrumen PROMs pada rekam medis elektronik',
        'Formulir kepatuhan obat pre-kateterisasi',
      ],
    ],
    [
      'Manajemen',
      ['E-sign informed consent sewa linen berbasis RFID', 'Simplifikasi pengajuan angka kredit'],
    ],
    ['Talenta unggulan', ['Dashboard keselamatan lingkungan dan K3RS']],
  ]
  return (
    <div>
      <Head t="Pemenang inovasi 2026" sub="Hasil akhir penilaian periode berjalan" />
      <div className="grid md:grid-cols-3 gap-4">
        {C.map(([k, w]) => (
          <Card key={k} c="p-6">
            <p className="font-bold mb-4">{k}</p>
            <ol className="space-y-3">
              {w.map((x, i) => (
                <li key={x} className="flex gap-3 text-sm">
                  <span
                    className={
                      'shrink-0 w-7 h-7 rounded-full grid place-items-center font-bold text-xs ' +
                      (i === 0 ? 'bg-lime text-[#0A3D47]' : 'tn mt')
                    }
                  >
                    {i + 1}
                  </span>
                  <span className="font-medium">{x}</span>
                </li>
              ))}
            </ol>
          </Card>
        ))}
      </div>
    </div>
  )
}
