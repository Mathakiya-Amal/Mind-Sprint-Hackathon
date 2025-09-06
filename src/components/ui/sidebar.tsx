
import React from 'react'
export const SidebarProvider: React.FC<{children: React.ReactNode}> = ({children}) => <>{children}</>
export const Sidebar: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <aside className={`w-72 h-screen ${className}`} {...p} />
)
export const SidebarHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <div className={`p-4 ${className}`} {...p} />
)
export const SidebarContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <div className={`p-2 ${className}`} {...p} />
)
export const SidebarGroup: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <div className={`mt-4 ${className}`} {...p} />
)
export const SidebarGroupLabel: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <div className={`text-xs uppercase text-gray-500 px-2 ${className}`} {...p} />
)
export const SidebarGroupContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({...p}) => <div {...p} />
export const SidebarMenu: React.FC<{children: React.ReactNode}> = ({children}) => <ul>{children}</ul>
export const SidebarMenuItem: React.FC<{children: React.ReactNode}> = ({children}) => <li className="mb-2">{children}</li>
export const SidebarMenuButton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({className='', ...p}) => (
  <div className={`rounded-lg ${className}`} {...p} />
)
