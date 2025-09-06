
import React from 'react'
export const Badge: React.FC<{ className?: string, children: React.ReactNode }> = ({className='', children}) => (
  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>{children}</span>
)
