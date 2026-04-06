export const API_BASE = 'http://192.168.1.87:8080'

export type SessionStartPayload = {
  clutter_count: number
  target_name: string
}

export type MoveToPayload = {
  name: string
}

export type PushPayload = {
  dist_m: number
  side: 'left' | 'center' | 'right' | 'middle'
}

export type RobotApiResponse = {
  ok?: boolean
  action?: string
  step_id?: number | null
  last_status?: string
  last_error?: string | null
  [key: string]: any
}

async function request<T = RobotApiResponse>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const resp = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  })

  const data = await resp.json().catch(() => ({}))

  if (!resp.ok || data?.ok === false) {
    const msg =
      data?.detail?.[0]?.msg ||
      data?.last_error ||
      data?.last_status ||
      `HTTP ${resp.status}`
    throw new Error(msg)
  }

  return data as T
}

export const robotApi = {
  getSession() {
    return request('/session', { method: 'GET' })
  },

  startSession(payload: SessionStartPayload) {
    return request('/session/start', {
      method: 'POST',
      body: JSON.stringify(payload)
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

  initArm() {
    return request('/actions/initarm', { method: 'POST' })
  },

  initHand() {
    return request('/actions/inithand', { method: 'POST' })
  },

  moveTo(payload: MoveToPayload) {
    return request('/actions/move_to', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
  },

  lower() {
    return request('/actions/lower', { method: 'POST' })
  },

  push(payload: PushPayload) {
    return request('/actions/push', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
  },

  lift() {
    return request('/actions/lift', { method: 'POST' })
  },

  grasp() {
    return request('/actions/grasp', { method: 'POST' })
  }
}