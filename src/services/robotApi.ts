// src/services/robotApi.ts
import axios, { type AxiosInstance } from 'axios'

export interface StateResponse {
  ok?: boolean
  session_id?: string | number | null
  target_name?: string
  clutter_count?: number
  current_step?: number
  last_status?: string
  [key: string]: unknown
}

export interface ActionResponse {
  ok: boolean
  step_id?: number | null
  action: string
  out_path: string
  last_status: string
  logs_count: number
  [key: string]: unknown
}

export interface DebugRecord {
  id: string
  label: string
  method: 'GET' | 'POST'
  url: string
  requestBody?: unknown
  responseBody?: unknown
  status: 'pending' | 'confirmed' | 'running' | 'success' | 'error' | 'skipped'
  startedAt?: number
  endedAt?: number
  errorMessage?: string
}

export interface CreateSessionPayload {
  clutter_count: number
  target_name: string
}

export interface MoveToPayload {
  name: string
}

export interface PushPayload {
  dist_m: number
  side: 'left' | 'center' | 'right' | 'middle'
}

export class RobotApiClient {
  private http: AxiosInstance

  constructor(baseURL: string) {
    this.http = axios.create({
      baseURL,
      timeout: 60_000,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  async health() {
    const { data } = await this.http.get('/health')
    return data
  }

  async serverInfo() {
    const { data } = await this.http.get('/server/info')
    return data
  }

  async getSession(): Promise<StateResponse> {
    const { data } = await this.http.get('/session')
    return data
  }

  async startSession(payload: CreateSessionPayload): Promise<StateResponse> {
    const { data } = await this.http.post('/session/start', payload)
    return data
  }

  async resetSession(): Promise<StateResponse> {
    const { data } = await this.http.post('/session/reset')
    return data
  }

  async saveSession(): Promise<ActionResponse> {
    const { data } = await this.http.post('/session/save')
    return data
  }

  async doneSession(): Promise<ActionResponse> {
    const { data } = await this.http.post('/session/done')
    return data
  }

  async initArm(): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/initarm')
    return data
  }

  async initHand(): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/inithand')
    return data
  }

  async moveTo(payload: MoveToPayload): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/move_to', payload)
    return data
  }

  async lower(): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/lower')
    return data
  }

  async push(payload: PushPayload): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/push', payload)
    return data
  }

  async lift(): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/lift')
    return data
  }

  async grasp(): Promise<ActionResponse> {
    const { data } = await this.http.post('/actions/grasp')
    return data
  }
}

export function createRobotApi(baseURL: string) {
  return new RobotApiClient(baseURL)
}