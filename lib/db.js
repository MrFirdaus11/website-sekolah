import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema'

let asli

// Database baru dibuka saat pertama dipakai, jadi server tanpa file database
// (misalnya Vercel) tetap bisa menjawab dengan pesan yang benar.
function buka() {
  if (!asli) {
    const sqlite = new Database('./db/sekolah.db')
    sqlite.pragma('journal_mode = WAL')
    sqlite.pragma('foreign_keys = ON')
    asli = drizzle(sqlite, { schema })
  }
  return asli
}

export const db = new Proxy({}, {
  get(_, nama) {
    const d = buka()
    const nilai = d[nama]
    return typeof nilai === 'function' ? nilai.bind(d) : nilai
  },
})
export default db
