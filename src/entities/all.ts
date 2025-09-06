
import { Base44, type FountainEntity } from '@/api/base44'
import { useSession } from '@/supabase/SessionContext'
// This file exports simple Facade-like objects

export const Fountain = {
  list: async () => {
    const data = await Base44.list()
    return Array.isArray(data) ? data : (data.items ?? [])
  },
  create: async (payload: FountainEntity) => {
    return Base44.create(payload)
  },
  update: async (id: string, payload: Partial<FountainEntity>) => {
    return Base44.update(id, payload)
  }
}

export const User = {
  async me() {
    // This is a thin wrapper used by the provided pages; at runtime we read session from supabase directly.
    return null
  },
  async loginWithRedirect() { /* handled by SessionContext */ },
}
