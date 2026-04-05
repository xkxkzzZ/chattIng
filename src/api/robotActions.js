// src/api/robotActions.js

const BASE_URL = 'http://192.168.1.87:8080'

async function request(path, { method = 'GET', body } = {}) {
  const url = `${BASE_URL}${path}`

  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  }

  if (body !== undefined) {
    options.body = JSON.stringify(body)
  }

  const resp = await fetch(url, options)

  let data = null
  try {
    data = await resp.json()
  } catch {
    data = null
  }

  if (!resp.ok) {
    const detail = data?.detail

    let message = `HTTP ${resp.status} ${resp.statusText}`

    if (typeof detail === 'string') {
      message = detail
    } else if (Array.isArray(detail) && detail.length > 0) {
      message = detail.map((x) => x.msg || JSON.stringify(x)).join('; ')
    }

    const error = new Error(message)
    error.status = resp.status
    error.response = data
    throw error
  }

  return data
}

function normalizeSide(side) {
  const value = String(side || '').trim().toLowerCase()

  if (['left', 'center', 'right', 'middle'].includes(value)) {
    return value
  }

  throw new Error("side must be one of: left, center, right, middle")
}

function normalizePositiveDistance(dist) {
  const num = Number(dist)
  if (!Number.isFinite(num) || num <= 0) {
    throw new Error('dist_m must be a positive number')
  }
  return num
}

export const robotApi = {
  // system
  health() {
    return request('/health')
  },

  serverInfo() {
    return request('/server/info')
  },

  // session
  getSession() {
    return request('/session')
  },

  startSession({ clutter_count, target_name }) {
    const clutter = Number(clutter_count)

    if (!Number.isInteger(clutter) || clutter < 0) {
      throw new Error('clutter_count must be an integer >= 0')
    }

    if (!String(target_name || '').trim()) {
      throw new Error('target_name cannot be empty')
    }

    return request('/session/start', {
      method: 'POST',
      body: {
        clutter_count: clutter,
        target_name: String(target_name).trim()
      }
    })
  },

  saveSession() {
    return request('/session/save', { method: 'POST' })
  },

  doneSession() {
    return request('/session/done', { method: 'POST' })
  },

  resetSession() {
    return request('/session/reset', { method: 'POST' })
  },

  // logs
  getLogs() {
    return request('/logs')
  },

  toggleLogError(step_id) {
    const stepId = Number(step_id)
    if (!Number.isInteger(stepId) || stepId <= 0) {
      throw new Error('step_id must be an integer > 0')
    }

    return request('/logs/toggle', {
      method: 'POST',
      body: { step_id: stepId }
    })
  },

  // actions
  initarm() {
    return request('/actions/initarm', { method: 'POST' })
  },

  inithand() {
    return request('/actions/inithand', { method: 'POST' })
  },

  lift() {
    return request('/actions/lift', { method: 'POST' })
  },

  lower() {
    return request('/actions/lower', { method: 'POST' })
  },

  moveTo(name) {
    const value = String(name || '').trim()
    if (!value) {
      throw new Error('moveTo name cannot be empty')
    }

    return request('/actions/move_to', {
      method: 'POST',
      body: { name: value }
    })
  },

  pull(side, dist_m) {
    return request('/actions/pull', {
      method: 'POST',
      body: {
        side: normalizeSide(side),
        dist_m: normalizePositiveDistance(dist_m)
      }
    })
  },

  push(side, dist_m) {
    return request('/actions/push', {
      method: 'POST',
      body: {
        side: normalizeSide(side),
        dist_m: normalizePositiveDistance(dist_m)
      }
    })
  },

  grasp() {
    return request('/actions/grasp', { method: 'POST' })
  }
}

export function createActionCall({ title, path, payload, executor }) {
  return {
    title,
    path,
    payload,
    executor
  }
}