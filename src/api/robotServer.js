const BASE_URL = import.meta.env.VITE_ROBOT_SERVER_URL || '192.168.1.87:8080'

async function request(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  })

  const rawText = await res.text()
  let data = null

  try {
    data = rawText ? JSON.parse(rawText) : null
  } catch {
    data = rawText
  }

  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`)
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

export const robotServer = {
  health() {
    return request('/health')
  },

  startSession(payload) {
    return request('/session/start', {
      method: 'POST',
      body: payload
    })
  },

  resetSession() {
    return request('/session/reset', {
      method: 'POST'
    })
  },

  initarm() {
    return request('/actions/initarm', {
      method: 'POST'
    })
  },

  inithand() {
    return request('/actions/inithand', {
      method: 'POST'
    })
  },

  moveto(name) {
    return request('/actions/move_to', {
      method: 'POST',
      body: { name }
    })
  },

  lower() {
    return request('/actions/lower', {
      method: 'POST'
    })
  },

  push(dist_m, side) {
    return request('/actions/push', {
      method: 'POST',
      body: { dist_m, side }
    })
  },

  grasp() {
    return request('/actions/grasp', {
      method: 'POST'
    })
  },

  lift() {
    return request('/actions/lift', {
      method: 'POST'
    })
  }
}