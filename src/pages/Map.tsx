
import React, { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { Badge } from '@/components/ui/badge'
import Button from '@/components/ui/button'
import { Plus, Filter, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import FilterPanel from '@/components/map/FilterPanel'
import FountainDetailsPanel from '@/components/map/FountainDetailsPanel'
import AddFountainModal from '@/components/map/AddFountainModal'
import LocationSearch from '@/components/map/LocationSearch'
import { Base44 } from '@/api/base44'
import { useSession } from '@/supabase/SessionContext'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const createCustomIcon = (status: 'working'|'broken'|'unknown', size=[32,32]) => {
  const colors: any = { working:'#10B981', broken:'#EF4444', unknown:'#6B7280' }
  const svgIcon = `<svg width="${size[0]}" height="${size[1]}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="12" fill="${colors[status]}" stroke="white" stroke-width="3"/>
    <circle cx="16" cy="16" r="4" fill="white"/>
  </svg>`
  return L.divIcon({ html: svgIcon, className: 'custom-marker', iconSize: size, iconAnchor: [size[0]/2, size[1]/2] })
}

function LocationMarker({ onLocationSelect }:{ onLocationSelect?: (p:any)=>void }) {
  const [position, setPosition] = useState<any>(null)
  useMapEvents({
    click(e) { onLocationSelect?.(e.latlng) },
    locationfound(e) { setPosition(e.latlng) }
  })
  return position === null ? null : (
    <Marker position={position} icon={createCustomIcon('working')}>
      <Popup>You are here</Popup>
    </Marker>
  )
}

export default function MapPage() {
  const [fountains, setFountains] = useState<any[]>([])
  const [selectedFountain, setSelectedFountain] = useState<any|null>(null)
  const [isAddingFountain, setIsAddingFountain] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({ status:'all', bottle_spout:false, accessible_wheelchair:false })
  const [mapCenter, setMapCenter] = useState<[number, number]>([23.0225, 72.5714])
  const [userLocation, setUserLocation] = useState<[number, number]|null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const mapRef = useRef<any>()
  const { user } = useSession()

  const loadFountains = async () => {
    setIsLoading(true)
    try {
      const data = await Base44.list()
      setFountains(data)
    } catch (e) { console.error(e) }
    setIsLoading(false)
  }

  useEffect(()=>{ loadFountains(); getCurrentLocation() }, [])

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos)=>{
        const loc: [number,number] = [pos.coords.latitude, pos.coords.longitude]
        setMapCenter(loc); setUserLocation(loc)
      }, ()=>{})
    }
  }

  const filteredFountains = fountains.filter((f:any)=>{
    if (filters.status!=='all' && f.status !== filters.status) return false
    if (filters.bottle_spout && !f.bottle_spout) return false
    if (filters.accessible_wheelchair && !f.accessible_wheelchair) return false
    return true
  })

  const handleAddFountain = async (payload:any) => {
    await Base44.create(payload)
    setIsAddingFountain(false)
    loadFountains()
  }

  const handleFountainVerify = async (id:string, newStatus:'working'|'broken'|'unknown') => {
    try {
      const f = fountains.find((x:any)=>x.id===id)
      await Base44.update(id, { status: newStatus, verified_count: (f?.verified_count||0)+1, last_verified: new Date().toISOString() })
      await loadFountains()
      if (selectedFountain?.id===id) setSelectedFountain({ ...selectedFountain, status:newStatus })
    } catch(e){ console.error(e) }
  }

  return (
    <div className="h-screen relative overflow-hidden">
      <MapContainer center={mapCenter} zoom={13} className="h-full w-full z-0" ref={mapRef as any}>
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {userLocation && (
          <Marker position={userLocation} icon={createCustomIcon('working')}>
            <Popup>Your location</Popup>
          </Marker>
        )}
        {filteredFountains.map((f:any)=>(
          <Marker key={f.id} position={[f.lat, f.lon]} icon={createCustomIcon(f.status||'unknown') as any}
            eventHandlers={{ click: ()=>setSelectedFountain(f) }}>
            <Popup>
              <div className="text-center">
                <h3 className="font-semibold">{f.name}</h3>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <Badge className={
                    f.status==='working'?'bg-green-500 text-white':
                    f.status==='broken'?'bg-red-500 text-white':'bg-gray-500 text-white'
                  }>{f.status||'unknown'}</Badge>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
        <LocationMarker />
      </MapContainer>

      {isLoading && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="text-gray-700">Loading fountains...</span>
          </div>
        </div>
      )}

      <div className="absolute top-4 left-4 right-4 z-40">
        <LocationSearch onLocationSelect={(p)=>setMapCenter([p.lat, p.lng])} />
      </div>

      <div className="absolute top-20 right-4 z-40">
        <Button onClick={()=>setShowFilters(!showFilters)} variant="outline" size="icon" className={`${showFilters?'bg-blue-100':''}`}>
          <Filter className="w-5 h-5 text-blue-600" />
        </Button>
      </div>

      <div className="absolute bottom-6 right-6 z-40">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button onClick={()=> user ? setIsAddingFountain(true) : alert('Please sign in with Google from the sidebar first.')} className="px-6 py-3 text-lg font-semibold rounded-full">
            <Plus className="w-6 h-6 mr-2" /> Add Fountain
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showFilters && <FilterPanel filters={filters} setFilters={setFilters} onClose={()=>setShowFilters(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {selectedFountain && (
          <FountainDetailsPanel fountain={selectedFountain} onClose={()=>setSelectedFountain(null)} onVerify={handleFountainVerify} user={user} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAddingFountain && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <AddFountainModal onClose={()=>setIsAddingFountain(false)} onSubmit={handleAddFountain} mapCenter={mapCenter} />
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
