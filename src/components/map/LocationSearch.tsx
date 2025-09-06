
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'

const LocationSearch: React.FC<{ onLocationSelect: (pos: {lat:number, lng:number}) => void }> = ({ onLocationSelect }) => {
  const [query, setQuery] = useState('')

  const handleSearch = async () => {
    // Use browser geolocation if query empty; otherwise try Nominatim
    if (!query && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        onLocationSelect({ lat: pos.coords.latitude, lng: pos.coords.longitude })
      })
      return
    }
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`)
      const data = await res.json()
      if (data?.[0]) {
        onLocationSelect({ lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) })
      }
    } catch {}
  }

  return (
    <div className="flex gap-2">
      <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search location..." className="w-full rounded-xl px-4 py-3 bg-white/90 shadow border" />
      <Button onClick={handleSearch}>Search</Button>
    </div>
  )
}
export default LocationSearch
