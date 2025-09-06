
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { createPageUrl } from '@/utils'
import { MapPin, Plus, Droplets } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { useSession } from '@/supabase/SessionContext'

const navigationItems = [
  { title: 'Map', url: createPageUrl('Map'), icon: MapPin },
  { title: 'Add Fountain', url: createPageUrl('AddFountain'), icon: Plus },
]

const Layout: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const location = useLocation()
  const { user, isLoading, signInWithGoogle, signOut } = useSession()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="hidden md:block">
          <SidebarProvider>
            <Sidebar className="border-r border-blue-100 bg-white/80 backdrop-blur-sm">
              <SidebarHeader className="border-b border-blue-100 p-6 flex items-center justify-between">
                <Link to={createPageUrl('Map')} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Droplets className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">RefillMap</h2>
                    <p className="text-sm text-gray-500">Find & Share Water Fountains</p>
                  </div>
                </Link>
                <div>
                  {user ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">{user.email}</span>
                      <Button variant="outline" onClick={signOut}>Sign out</Button>
                    </div>
                  ) : (
                    <Button onClick={signInWithGoogle}>Sign in with Google</Button>
                  )}
                </div>
              </SidebarHeader>
              <SidebarContent className="p-4">
                <SidebarGroup>
                  <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {navigationItems.map((item) => (
                        <SidebarMenuItem key={item.title}>
                          <SidebarMenuButton 
                            className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-lg mb-1 ${
                              location.pathname === item.url ? 'bg-gradient-to-r from-blue-500 to-teal-500 text-white' : ''
                            }`}
                          >
                            <Link to={item.url} className="flex items-center gap-3 px-4 py-3">
                              <item.icon className="w-5 h-5" />
                              <span className="font-medium">{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup className="mt-8">
                  <SidebarGroupLabel>Impact Stats</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <div className="space-y-3">
                      <div className="p-4 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl">
                        <div className="flex items-center gap-2">
                          <Droplets className="w-5 h-5 text-blue-500" />
                          <span className="text-sm text-gray-700">Bottles Saved</span>
                        </div>
                        <p className="text-2xl font-bold text-blue-600 mt-1">1,247</p>
                      </div>
                      <div className="p-4 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-teal-500" />
                          <span className="text-sm text-gray-700">Fountains</span>
                        </div>
                        <p className="text-2xl font-bold text-teal-600 mt-1">89</p>
                      </div>
                    </div>
                  </SidebarGroupContent>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
          </SidebarProvider>
        </div>
        {/* Main */}
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  )
}
export default Layout
