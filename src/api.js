const BASE = '/api'

async function req(method, url, body) {
  const res = await fetch(BASE + url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export const api = {
  // Clients
  getClients: () => req('GET', '/clients'),
  createClient: (data) => req('POST', '/clients', data),
  updateClient: (id, data) => req('PUT', `/clients/${id}`, data),
  deleteClient: (id) => req('DELETE', `/clients/${id}`),

  // Appointments
  getAppointments: () => req('GET', '/appointments'),
  createAppointment: (data) => req('POST', '/appointments', data),
  updateAppointment: (id, data) => req('PUT', `/appointments/${id}`, data),
  deleteAppointment: (id) => req('DELETE', `/appointments/${id}`),

  // Collabs
  getCollabs: () => req('GET', '/collabs'),
  createCollab: (data) => req('POST', '/collabs', data),
  updateCollab: (id, data) => req('PUT', `/collabs/${id}`, data),
  deleteCollab: (id) => req('DELETE', `/collabs/${id}`)
}
