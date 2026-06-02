const express = require('express')
const cors = require('cors')
const { clientOps, apptOps, collabOps } = require('./db')

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// ── Clients ──────────────────────────────────────────
app.get('/api/clients', (req, res) => {
  res.json(clientOps.getAll())
})
app.post('/api/clients', (req, res) => {
  try {
    const client = clientOps.create(req.body)
    res.status(201).json(client)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.put('/api/clients/:id', (req, res) => {
  try {
    const client = clientOps.update(req.params.id, req.body)
    res.json(client)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.delete('/api/clients/:id', (req, res) => {
  clientOps.delete(req.params.id)
  res.json({ ok: true })
})

// ── Appointments ─────────────────────────────────────
app.get('/api/appointments', (req, res) => {
  res.json(apptOps.getAll())
})
app.post('/api/appointments', (req, res) => {
  try {
    const appt = apptOps.create(req.body)
    res.status(201).json(appt)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.put('/api/appointments/:id', (req, res) => {
  try {
    const appt = apptOps.update(req.params.id, req.body)
    res.json(appt)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.delete('/api/appointments/:id', (req, res) => {
  apptOps.delete(req.params.id)
  res.json({ ok: true })
})

// ── Collabs ───────────────────────────────────────────
app.get('/api/collabs', (req, res) => {
  res.json(collabOps.getAll())
})
app.post('/api/collabs', (req, res) => {
  try {
    const collab = collabOps.create(req.body)
    res.status(201).json(collab)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.put('/api/collabs/:id', (req, res) => {
  try {
    const collab = collabOps.update(req.params.id, req.body)
    res.json(collab)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})
app.delete('/api/collabs/:id', (req, res) => {
  collabOps.delete(req.params.id)
  res.json({ ok: true })
})

app.listen(PORT, () => {
  console.log(`✅ 墨梨 CRM 後端啟動中 → http://localhost:${PORT}`)
})
