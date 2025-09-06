
import React from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const FountainDetailsPanel: React.FC<{
  fountain: any
  onClose: () => void
  onVerify: (id: string, status: 'working'|'broken'|'unknown') => void
  user: any
}> = ({ fountain, onClose, onVerify, user }) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 p-4">
      <div className="mx-auto max-w-xl bg-white rounded-2xl shadow p-4">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold">{fountain.name}</h3>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <Badge className={
            fountain.status==='working'?'bg-green-500 text-white':
            fountain.status==='broken'?'bg-red-500 text-white':'bg-gray-500 text-white'
          }>{fountain.status}</Badge>
          <span className="text-sm text-gray-600">{fountain.address || ''}</span>
        </div>
        <div className="mt-3 flex gap-2">
          <Button onClick={()=>onVerify(fountain.id,'working')}>Mark Working</Button>
          <Button variant="outline" onClick={()=>onVerify(fountain.id,'broken')}>Mark Broken</Button>
        </div>
      </div>
    </div>
  )
}
export default FountainDetailsPanel
