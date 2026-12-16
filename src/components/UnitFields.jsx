import { ORG } from '../org'

const L = ({ id, children }) => (
  <label className="text-sm font-semibold block mb-1.5" htmlFor={id}>
    {children}
  </label>
)

// Pilihan direktorat; daftar unit kerja mengikuti direktorat yang dipilih.
export function UnitFields({ dir, unit, onChange, idp = '' }) {
  const d = ORG.find((x) => x.nama === dir) || ORG[0]
  return (
    <>
      <div>
        <L id={idp + 'dir'}>Direktorat</L>
        <select id={idp + 'dir'} className="inp" value={d.nama} onChange={(e) => onChange({ dir: e.target.value, unit: '' })}>
          {ORG.map((x) => (
            <option key={x.nama}>{x.nama}</option>
          ))}
        </select>
      </div>
      <div>
        <L id={idp + 'unit'}>Unit kerja</L>
        <select id={idp + 'unit'} className="inp" required value={unit} onChange={(e) => onChange({ dir: d.nama, unit: e.target.value })}>
          <option value="">Pilih unit kerja</option>
          <optgroup label="Tim Kerja">
            {d.tim.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </optgroup>
          <optgroup label="Departemen / Instalasi / Unit">
            {d.unit.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </optgroup>
        </select>
      </div>
    </>
  )
}
