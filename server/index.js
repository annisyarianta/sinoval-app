import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'

const dir = import.meta.dirname
const db = new DatabaseSync(process.env.DB_FILE || path.join(dir, 'sinoval.db'))
db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, n TEXT NOT NULL, role TEXT CHECK(role IN('admin','reviewer','peserta')), hash TEXT NOT NULL, active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid TEXT REFERENCES users(id), exp INTEGER);
CREATE TABLE IF NOT EXISTS proposals(pid INTEGER PRIMARY KEY, y INTEGER, d TEXT, n TEXT, k TEXT, dir TEXT, u TEXT, pic TEXT, hp TEXT, members TEXT, summary TEXT, m INTEGER, s INTEGER DEFAULT 0, st TEXT DEFAULT 'Pending', bidang TEXT, jadwal TEXT, note TEXT, award TEXT, owner TEXT REFERENCES users(id), UNIQUE(y,n));
CREATE TABLE IF NOT EXISTS files(fid INTEGER PRIMARY KEY, pid INTEGER REFERENCES proposals(pid), kind TEXT, name TEXT, data BLOB, UNIQUE(pid,kind));`)

const run = (q, ...a) => db.prepare(q).run(...a)
const get = (q, ...a) => db.prepare(q).get(...a)
const all = (q, ...a) => db.prepare(q).all(...a)
const fail = (msg, code = 400) => { throw Object.assign(new Error(msg), { code }) }
const hash = (pw, salt = crypto.randomBytes(16).toString('hex')) => salt + ':' + crypto.scryptSync(pw, salt, 32).toString('hex')
const addUser = (id, n, role, pw) => run('INSERT INTO users(id,n,role,hash) VALUES(?,?,?,?)', id, n, role, hash(pw))

if (!get('SELECT 1 FROM users')) {
  const pw = process.env.SEED_PASSWORD || crypto.randomBytes(6).toString('base64url')
  addUser('10001', 'Pengelola Inovasi', 'admin', pw)
  addUser('20413', 'Penguji A', 'reviewer', pw)
  addUser('31140', 'Pengusul D', 'peserta', pw)
  const { p, w } = JSON.parse(fs.readFileSync(path.join(dir, 'seed.json')))
  for (const x of p) {
    const win = (w[x.y] || []).find(([, list]) => list.includes(x.n))
    const award = !win ? null : win[0] === 'Talenta unggulan' ? 'T' : String(win[1].indexOf(x.n) + 1)
    run('INSERT INTO proposals(y,d,n,k,u,m,s,st,award,owner) VALUES(?,?,?,?,?,?,?,?,?,?)', x.y, x.d, x.n, x.k, x.u, x.m, x.s, x.st, award, '31140')
  }
  console.log(`Akun awal 10001 (admin), 20413 (reviewer), 31140 (peserta). Sandi: ${pw}`)
}

const pdf = (f) => {
  const data = Buffer.from(f?.data || '', 'base64')
  if (data.subarray(0, 4).toString() !== '%PDF' || data.length >= 5 * 1024 * 1024) fail('File harus PDF, kurang dari 5 MB.')
  return [String(f.name), data]
}
const saveFile = (pid, kind, f) => run('INSERT OR REPLACE INTO files(pid,kind,name,data) VALUES(?,?,?,?)', pid, kind, ...pdf(f))
const need = (me, ...roles) => roles.includes(me.role) || fail('Tidak diizinkan.', 403)
const proposal = (id) => get('SELECT * FROM proposals WHERE pid=?', +id) || fail('Usulan tidak ditemukan.', 404)
const tries = new Map()

async function api(req, res, url) {
  let raw = ''
  for await (const c of req) if ((raw += c).length > 8e6) fail('Data terlalu besar.', 413)
  const b = raw ? JSON.parse(raw) : {}
  const [, , a, id] = url.pathname.split('/')
  const route = `${req.method} ${a}`
  const token = /sid=(\w+)/.exec(req.headers.cookie || '')?.[1] || ''
  const cookie = (v, age) => res.setHeader('Set-Cookie', `sid=${v}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${process.env.HTTPS ? '; Secure' : ''}`)

  if (route === 'GET units') return all("SELECT id,n FROM users WHERE id LIKE 'UNIT%' AND role='peserta' AND active=1 ORDER BY n")
  if (route === 'POST login') {
    const key = `${req.socket.remoteAddress}|${b.id}`
    let t = tries.get(key)
    if (!t || t.until < Date.now()) tries.set(key, (t = { n: 0, until: Date.now() + 9e5 }))
    if (++t.n > 10) fail('Terlalu banyak percobaan. Coba lagi 15 menit lagi.', 429)
    const u = get('SELECT * FROM users WHERE id=? AND active=1', String(b.id))
    if (!u || u.role !== b.as || hash(String(b.pw), u.hash.split(':')[0]) !== u.hash) fail(b.as === 'peserta' ? 'PIN salah.' : 'Nomor pegawai atau sandi salah.', 401)
    tries.delete(key)
    const sid = crypto.randomBytes(24).toString('hex')
    run('INSERT INTO sessions VALUES(?,?,?)', sid, u.id, Date.now() + 288e5)
    cookie(sid, 28800)
    return {}
  }
  const me = get('SELECT u.id,u.n,u.role FROM sessions s JOIN users u ON u.id=s.uid WHERE token=? AND exp>? AND active=1', token, Date.now()) || fail('Silakan masuk.', 401)

  if (route === 'POST logout') return run('DELETE FROM sessions WHERE token=?', token), cookie('', 0), {}
  if (route === 'GET data') {
    const own = me.role === 'peserta'
    const proposals = all('SELECT * FROM proposals ORDER BY pid DESC')
      .filter((p) => !own || p.owner === me.id || p.award)
      .map((p) => {
        const mine = !own || p.owner === me.id
        const files = mine ? all('SELECT fid,kind,name FROM files WHERE pid=?', p.pid) : []
        // peserta lain hanya boleh melihat data pemenang
        return mine ? { ...p, mine, files } : { pid: p.pid, y: p.y, n: p.n, k: p.k, u: p.u, award: p.award, mine, files }
      })
    return { me, proposals, users: me.role === 'admin' ? all('SELECT id,n,role,active FROM users') : [] }
  }
  if (route === 'POST proposals') {
    need(me, 'peserta')
    if (me.id.startsWith('UNIT')) b.unit = me.n
    const req_ = ['judul', 'dir', 'unit', 'pic', 'hp', 'kat'].every((k) => String(b[k] || '').trim())
    if (!req_) fail('Lengkapi semua data usulan.')
    if (String(b.sum || '').trim().split(/\s+/).length > 300) fail('Ringkasan maksimal 300 kata.')
    pdf(b.file)
    const now = new Date().toLocaleDateString('sv')
    const mem = (b.members || []).filter(Boolean)
    if (get('SELECT 1 FROM proposals WHERE y=? AND n=?', +now.slice(0, 4), b.judul.trim())) fail('Judul sudah dipakai.')
    const r = run('INSERT INTO proposals(y,d,n,k,dir,u,pic,hp,members,summary,m,owner) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)', +now.slice(0, 4), now, b.judul.trim(), b.kat, b.dir, b.unit, b.pic, b.hp, mem.join(', '), b.sum || '', mem.length + 1, me.id)
    saveFile(r.lastInsertRowid, 'Usulan', b.file)
    return {}
  }
  if (route === 'PUT review') {
    need(me, 'reviewer', 'admin')
    const p = proposal(id)
    if (p.award) fail('Usulan sudah ditetapkan sebagai pemenang.')
    if (!['Accept', 'Pending', 'Reject'].includes(b.st)) fail('Status tidak valid.')
    if (b.st !== 'Accept' && !b.note?.trim()) fail('Catatan wajib diisi jika ditolak atau direvisi.')
    run('UPDATE proposals SET st=?,s=?,note=?,bidang=?,jadwal=? WHERE pid=?', b.st, b.st === 'Accept' ? 2 : 1, b.note || '', b.bidang || '', b.jadwal || '', p.pid)
    return {}
  }
  if (route === 'PUT award') {
    need(me, 'reviewer', 'admin')
    const p = proposal(id)
    if (p.st !== 'Accept') fail('Usulan belum lolos review.')
    if (![null, '1', '2', 'T'].includes(b.award)) fail('Pilihan tidak valid.')
    if (b.award === '1' || b.award === '2') run('UPDATE proposals SET award=NULL,s=2 WHERE y=? AND k=? AND award=?', p.y, p.k, b.award)
    run('UPDATE proposals SET award=?,s=? WHERE pid=?', b.award, b.award ? 4 : 2, p.pid)
    return {}
  }
  if (route === 'PUT monev') {
    need(me, 'peserta')
    const p = proposal(id)
    if (p.owner !== me.id || p.s !== 4) fail('Tidak diizinkan.', 403)
    if (!['Laporan Monev', 'Manajemen risiko', 'Logbook', 'Dokumen lainnya'].includes(b.kind)) fail('Jenis dokumen tidak valid.')
    saveFile(p.pid, b.kind, b.file)
    return {}
  }
  if (route === 'GET files') {
    const f = get('SELECT f.*,p.owner FROM files f JOIN proposals p USING(pid) WHERE fid=?', +id) || fail('File tidak ada.', 404)
    if (me.role === 'peserta' && f.owner !== me.id) fail('Tidak diizinkan.', 403)
    res.writeHead(200, { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(f.name)}` })
    return res.end(f.data)
  }
  if (route === 'POST users') {
    need(me, 'admin')
    if (!b.id || !b.n || String(b.pw || '').length < 8) fail('Isi nopeg, nama, dan sandi minimal 8 karakter.')
    if (get('SELECT 1 FROM users WHERE id=?', b.id)) fail('Nopeg sudah terdaftar.')
    return addUser(b.id, b.n, b.role, b.pw), {}
  }
  if (route === 'PUT users') {
    need(me, 'admin')
    if (id === me.id) fail('Akun sendiri tidak bisa diubah.')
    run('UPDATE users SET role=COALESCE(?,role), active=COALESCE(?,active) WHERE id=?', b.role ?? null, b.active ?? null, id)
    return {}
  }
  fail('Tidak ditemukan.', 404)
}

const dist = path.join(dir, '..', 'dist')
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg' }
http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x')
  try {
    if (url.pathname.startsWith('/api/')) {
      const out = await api(req, res, url)
      if (!res.writableEnded) res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(out))
      return
    }
    let f = path.join(dist, path.normalize(url.pathname))
    if (!f.startsWith(dist) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(dist, 'index.html')
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }).end(fs.readFileSync(f))
  } catch (e) {
    if (!(e.code >= 400)) console.error(e)
    res.writeHead(e.code >= 400 ? e.code : 500, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: e.code >= 400 ? e.message : 'Terjadi kesalahan server.' }))
  }
}).listen(process.env.PORT || 3001, () => console.log('API di http://localhost:' + (process.env.PORT || 3001)))
