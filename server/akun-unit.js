import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'

const dir = import.meta.dirname
const file = process.env.DB_FILE || path.join(dir, 'sinoval.db')
if (!fs.existsSync(file)) {
  console.error('Database belum ada. Jalankan "npm run server" sekali dulu.')
  process.exit(1)
}
const db = new DatabaseSync(file)
const units = fs.readFileSync(path.join(dir, 'units.txt'), 'utf8').split('\n').map((x) => x.trim()).filter(Boolean)
const rows = []
let last = Math.max(0, ...db.prepare("SELECT id FROM users WHERE id LIKE 'UNIT%'").all().map((u) => +u.id.slice(4)))
const reset = process.argv.includes('reset')
for (const n of units) {
  const old = db.prepare("SELECT id FROM users WHERE n=? AND id LIKE 'UNIT%'").get(n)
  if (old && !reset) continue
  const id = old?.id || 'UNIT' + String(++last).padStart(3, '0')
  const pw = String(crypto.randomInt(100000, 1000000))
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = salt + ':' + crypto.scryptSync(pw, salt, 32).toString('hex')
  if (old) db.prepare('UPDATE users SET hash=? WHERE id=?').run(hash, id)
  else db.prepare("INSERT INTO users(id,n,role,hash) VALUES(?,?,'peserta',?)").run(id, n, hash)
  rows.push(`${id};"${n}";${pw}`)
}
if (rows.length) {
  const out = path.join(dir, `akun-unit-${Date.now()}.csv`)
  fs.writeFileSync(out, ['ID;Unit;PIN', ...rows].join('\n'))
  console.log(`${rows.length} PIN dibuat. Daftar PIN: ${out}`)
} else console.log('Semua unit sudah punya akun.')
