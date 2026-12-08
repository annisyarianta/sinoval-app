import { Head, Tbl } from '../components/ui'

export function Users() {
  const U = [
    ['Pengelola Inovasi', '10001', 'Master Admin'],
    ['Penguji A', '20413', 'Non admin'],
    ['Penguji B', '20587', 'Non admin'],
    ['Pengusul C', '31092', 'Non admin'],
  ]
  return (
    <div>
      <Head t="Pengguna" sub="Atur peran dan hak akses" />
      <Tbl head={['Nama', 'Nopeg', 'Peran', '']}>
        {U.map(([n, id, r]) => (
          <tr key={id}>
            <td className="font-semibold">{n}</td>
            <td className="mt">{id}</td>
            <td>
              <select className="inp !w-40 !py-1.5" defaultValue={r} aria-label={'Peran ' + n}>
                <option>Master Admin</option>
                <option>Non admin</option>
              </select>
            </td>
            <td>
              <button className="lk text-sm font-semibold">Nonaktifkan</button>
            </td>
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
