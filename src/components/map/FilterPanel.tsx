
import React from 'react'
import { Button } from '@/components/ui/button'

const FilterPanel: React.FC<{
  filters: any
  setFilters: (v:any)=>void
  onClose: () => void
}> = ({ filters, setFilters, onClose }) => {
  return (
    <div className="absolute top-24 right-4 z-50 bg-white/95 rounded-xl shadow p-4 w-64">
      <h4 className="font-semibold mb-2">Filters</h4>
      <div className="space-y-3 text-sm">
        <div>
          <label className="block mb-1">Status</label>
          <select className="w-full border rounded px-2 py-1" value={filters.status} onChange={e=>setFilters({...filters, status: e.target.value})}>
            <option value="all">All</option>
            <option value="working">Working</option>
            <option value="broken">Broken</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={filters.bottle_spout} onChange={e=>setFilters({...filters, bottle_spout: e.target.checked})} />
          Has bottle filling
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={filters.accessible_wheelchair} onChange={e=>setFilters({...filters, accessible_wheelchair: e.target.checked})} />
          Wheelchair accessible
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
