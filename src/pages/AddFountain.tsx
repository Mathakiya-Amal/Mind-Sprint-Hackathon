
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { createPageUrl } from '@/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Button from '@/components/ui/button'
import { ArrowLeft, MapPin, Droplets } from 'lucide-react'
import AddFountainModal from '@/components/map/AddFountainModal'

export default function AddFountainPage() {
  const navigate = useNavigate()
  const mapCenter: [number, number] = [23.0225, 72.5714]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={() => navigate(createPageUrl('Map'))}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Add Water Fountain</h1>
            <p className="text-gray-600 mt-1">Help others find clean drinking water</p>
          </div>
        </div>
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-blue-500" /> Share a New Fountain Location
            </CardTitle>
            <p className="text-gray-600">By adding this fountain, you're helping reduce plastic waste and making clean water more accessible.</p>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <Droplets className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ready to add a fountain?</h3>
              <p className="text-gray-600 mb-6">Click the button below to get started with the fountain form.</p>
              <div className="max-w-md mx-auto">
                <AddFountainModal onClose={() => navigate(createPageUrl('Map'))} mapCenter={mapCenter} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
