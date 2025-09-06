
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Base44 } from '@/api/base44'
import { useSession } from '@/supabase/SessionContext'

const AddFountainModal: React.FC<{
  onClose?: () => void
  onSubmit?: (payload: any) => Promise<void> | void
  mapCenter?: [number, number]
}> = ({ onClose, onSubmit, mapCenter = [40.7128, -74.006] }) => {
  const [form, setForm] = useState<any>({
    name: '',
    address: '',
    lat: mapCenter[0],
    lon: mapCenter[1],
    status: 'working',
    location_type: 'other',
    bottle_spout: false,
    accessible_wheelchair: false,
  })
  const [saving, setSaving] = useState(false)
  const { user } = useSession()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = { ...form, created_by: user?.email ?? 'anonymous' }
    if (onSubmit) await onSubmit(payload as any)
    else await Base44.create(payload as any)
    setSaving(false)
    onClose?.()
  }

  const useCurrent = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition((pos) => {
      setForm((f: any) => ({ ...f, lat: pos.coords.latitude, lon: pos.coords.longitude }))
    })
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <Card>
        <CardHeader>
          <CardTitle>Add New Fountain</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input className="w-full border rounded px-3 py-2" placeholder="Fountain Name/Description *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <input className="w-full border rounded px-3 py-2" placeholder="Address or Location" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-sm">Latitude</label>
                <input className="w-full border rounded px-3 py-2" value={form.lat} onChange={e => setForm({ ...form, lat: parseFloat(e.target.value) })} />
              </div>
              <div className="flex-1">
                <label className="block text-sm">Longitude</label>
                <input className="w-full border rounded px-3 py-2" value={form.lon} onChange={e => setForm({ ...form, lon: parseFloat(e.target.value) })} />
              </div>
              <Button type="button" variant="outline" onClick={useCurrent}>Use Current Location</Button>
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-sm">Current Status</label>
                <select className="w-full border rounded px-3 py-2" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="working">Working</option>
                  <option value="broken">Broken</option>
                  <option value="unknown">Unknown</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm">Location Type</label>
                <select className="w-full border rounded px-3 py-2" value={form.location_type} onChange={e => setForm({ ...form, location_type: e.target.value })}>
                  <option value="other">Other</option>
                  <option value="park">Park</option>
                  <option value="school">School</option>
                  <option value="mall">Mall</option>
                  <option value="street">Street</option>
                  <option value="transit">Transit</option>
                  <option value="gym">Gym</option>
                  <option value="office">Office</option>
                </select>
              </div>
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.bottle_spout} onChange={e => setForm({ ...form, bottle_spout: e.target.checked })} /> Has bottle filling station
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={form.accessible_wheelchair} onChange={e => setForm({ ...form, accessible_wheelchair: e.target.checked })} /> Wheelchair accessible
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
              <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Fountain'}</Button>
              <button
                type="submit"
                className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
              >
                Add Fountain
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
export default AddFountainModal
