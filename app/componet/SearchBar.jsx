"use client"
import React from 'react'
import { Search } from 'lucide-react'
function SearchBar({className , placeholder}) {
  return (
  <div className={`search-bar border border-[#8B9295] rounded-md flex items-center gap-2 px-4 py-2 min-w-[40%] max-w-[40%] ${className}`}>
     <Search  className='text-[#8B9295]'/>
     <input type="text" placeholder={placeholder} className='outline-0 w-full'/>
  </div>
  )
}

export default SearchBar
