import { useState } from 'react'
import { PROJ } from '../data'
import { Head, Tbl } from '../components/ui'

export function Assess({ toast }) {
  const [j, setJ] = useState({})
  return (
    <div>
      <Head t="Assessment" sub="Tetapkan juara berdasarkan hasil review dan presentasi" />
      <Tbl head={['Judul', 'Kategori', 'Bidang', 'Juara']}>
        {PROJ.filter((p) => p.st === 'Accept').map((p) => (
          <tr key={p.n}>
            <td className="font-semibold max-w-xs">{p.n}</td>
            <td>{p.k}</td>
            <td className="mt">Non klinis</td>
            <td>
              <div className="flex gap-3 text-sm">
                {['1', '2', 'Talenta unggulan'].map((x) => (
                  <label key={x} className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name={p.n}
                      checked={j[p.n] === x}
                      onChange={() => {
                        setJ({ ...j, [p.n]: x })
                        toast('Juara ' + x + ' ditetapkan')
                      }}
                    />
                    {x}
                  </label>
                ))}
              </div>
            </td>
          </tr>
        ))}
      </Tbl>
    </div>
  )
}
