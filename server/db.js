const path = require('path')
const fs = require('fs')

const DB_PATH = path.join(__dirname, 'molin.db.json')

// 預設資料結構
const defaultData = { clients: [], appointments: [], collabs: [], _nextId: 1 }

function load() {
  if (fs.existsSync(DB_PATH)) {
    try { return JSON.parse(fs.readFileSync(DB_PATH, 'utf8')) }
    catch { return { ...defaultData } }
  }
  return { ...defaultData }
}

function save(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8')
}

function nextId(data) {
  const id = data._nextId++
  save(data)
  return id
}

// ── Clients ──────────────────────────────────────────
const clientOps = {
  getAll: () => {
    const d = load()
    return [...d.clients].sort((a, b) => b.id - a.id)
  },
  create: (row) => {
    const d = load()
    const item = { ...row, id: nextId(d), created_at: new Date().toISOString() }
    d.clients.push(item)
    save(d)
    return item
  },
  update: (id, row) => {
    const d = load()
    const idx = d.clients.findIndex(c => c.id == id)
    if (idx === -1) throw new Error('Not found')
    d.clients[idx] = { ...d.clients[idx], ...row, id: d.clients[idx].id }
    save(d)
    return d.clients[idx]
  },
  delete: (id) => {
    const d = load()
    d.clients = d.clients.filter(c => c.id != id)
    save(d)
  }
}

// ── Appointments ─────────────────────────────────────
const apptOps = {
  getAll: () => {
    const d = load()
    return [...d.appointments].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  },
  create: (row) => {
    const d = load()
    const item = { ...row, paid: row.paid || 0, unpaid: row.unpaid || 0, id: nextId(d), created_at: new Date().toISOString() }
    d.appointments.push(item)
    save(d)
    return item
  },
  update: (id, row) => {
    const d = load()
    const idx = d.appointments.findIndex(a => a.id == id)
    if (idx === -1) throw new Error('Not found')
    d.appointments[idx] = { ...d.appointments[idx], ...row, id: d.appointments[idx].id }
    save(d)
    return d.appointments[idx]
  },
  delete: (id) => {
    const d = load()
    d.appointments = d.appointments.filter(a => a.id != id)
    save(d)
  }
}

// ── Collabs ───────────────────────────────────────────
const collabOps = {
  getAll: () => {
    const d = load()
    return [...d.collabs].sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'))
  },
  create: (row) => {
    const d = load()
    const item = { ...row, fee: row.fee || 0, id: nextId(d), created_at: new Date().toISOString() }
    d.collabs.push(item)
    save(d)
    return item
  },
  update: (id, row) => {
    const d = load()
    const idx = d.collabs.findIndex(c => c.id == id)
    if (idx === -1) throw new Error('Not found')
    d.collabs[idx] = { ...d.collabs[idx], ...row, id: d.collabs[idx].id }
    save(d)
    return d.collabs[idx]
  },
  delete: (id) => {
    const d = load()
    d.collabs = d.collabs.filter(c => c.id != id)
    save(d)
  }
}

module.exports = { clientOps, apptOps, collabOps }
