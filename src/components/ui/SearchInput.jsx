import React from 'react'
import { Search } from 'lucide-react'

const SearchInput = ({ 
  placeholder = 'Search...', 
  value, 
  onChange, 
  variant = 'default',
  className = '',
  ...props 
}) => {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
        placeholder={placeholder}
        {...props}
      />
    </div>
  )
}

export default SearchInput