
import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default'|'outline'|'ghost', size?: 'default'|'icon' }
const base = 'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition'
const variants = {
  default: 'bg-gradient-to-r from-blue-500 to-teal-500 text-white hover:from-blue-600 hover:to-teal-600',
  outline: 'border border-blue-200 bg-white/90 text-blue-700 hover:bg-blue-50',
  ghost: 'bg-transparent text-gray-600 hover:bg-gray-100'
}
const sizes = { default: '', icon: 'w-10 h-10 p-0 rounded-full' }
export const Button: React.FC<Props> = ({variant='default', size='default', className='', ...props}) => (
  <button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
)
export default Button
