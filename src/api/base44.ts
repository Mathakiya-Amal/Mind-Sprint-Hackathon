
const BASE_URL = 'https://app.base44.com/api/apps/68baad926be659c7b01f97f1/entities/Fountain'
const API_KEY = import.meta.env.VITE_BASE44_API_KEY

export type FountainEntity = {
  id?: string
  name: string
  lat: number
  lon: number
  status?: 'working' | 'broken' | 'unknown'
  bottle_spout?: boolean
  accessible_wheelchair?: boolean
  location_type?: 'park'|'school'|'mall'|'street'|'transit'|'gym'|'office'|'other'
  notes?: string
  photo_url?: string
  verified_count?: number
  last_verified?: string
  address?: string
  created_by?: string
}

async function request(path: string = '', init: RequestInit = {}) {
  const headers: any = {
    'Content-Type': 'application/json',
    'api_key': API_KEY
  }
  const res = await fetch(`${BASE_URL}${path}`, { ...init, headers })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export const Base44 = {
  async list() { return request() },
  async create(data: FountainEntity) {
    return request('', { method: 'POST', body: JSON.stringify(data) })
  },
  async update(id: string, data: Partial<FountainEntity>) {
    return request(`/${id}`, { method: 'PUT', body: JSON.stringify(data) })
  },
}
