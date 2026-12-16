import crypto from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
const pw = process.argv[2]
if (!pw || pw.length < 8) throw new Error('Sandi minimal 8 karakter')
const db = new DatabaseSync(import.meta.dirname + '/sinoval.db')
for (const id of ['10001', '20413']) {
  const salt = crypto.randomBytes(16).toString('hex')
  const hash = salt + ':' + crypto.scryptSync(pw, salt, 32).toString('hex')
  const r = db.prepare('UPDATE users SET hash=?, active=1 WHERE id=?').run(hash, id)
  console.log(id, r.changes ? 'sandi diganti' : 'akun tidak ditemukan')
}
