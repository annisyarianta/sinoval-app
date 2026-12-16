import { useEffect, useState } from 'react'

const files = import.meta.glob('../assets/galeri/*.jpg', { eager: true, import: 'default' })
const PHOTOS = Object.keys(files).sort().map((k) => files[k])
const TILES = 8
const EFFECTS = ['fx-zoom', 'fx-up', 'fx-side', 'fx-flip']

export function Gallery() {
  const [play, setPlay] = useState(() => window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
  const [s, setS] = useState(() => ({
    tiles: Array.from({ length: TILES }, (_, i) => ({ now: i, old: null })),
    next: TILES,
    turn: 0,
  }))

  useEffect(() => {
    if (!play) return
    const t = setInterval(() => {
      setS(({ tiles, next, turn }) => {
        // Lompat 5 kotak tiap giliran agar posisinya terasa acak (4 kotak di ponsel)
        const count = window.innerWidth < 640 ? 4 : TILES
        const at = (turn * 5) % count
        let n = next
        while (tiles.some((x) => x.now === n % PHOTOS.length)) n++
        const copy = tiles.slice()
        copy[at] = { now: n % PHOTOS.length, old: tiles[at].now }
        return { tiles: copy, next: n + 1, turn: turn + 1 }
      })
    }, 1200)
    return () => clearInterval(t)
  }, [play])

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {s.tiles.map(({ now, old }, i) => (
          <figure
            key={i}
            className={
              'tile relative aspect-[3/2] overflow-hidden rounded-xl bg-[var(--tint)] ' + (i >= 4 ? 'hidden sm:block' : '')
            }
          >
            {old !== null && <img src={PHOTOS[old]} alt="" className="absolute inset-0 w-full h-full object-cover" />}
            <img
              key={now}
              src={PHOTOS[now]}
              alt={'Foto kegiatan inovasi ' + (now + 1)}
              loading="lazy"
              className={'absolute inset-0 w-full h-full object-cover ' + (old !== null ? EFFECTS[i % 4] : '')}
            />
          </figure>
        ))}
      </div>
      <button className="lk text-sm font-semibold mt-3" onClick={() => setPlay(!play)}>
        {play ? 'Jeda pergantian foto' : 'Putar pergantian foto'}
      </button>
    </div>
  )
}
