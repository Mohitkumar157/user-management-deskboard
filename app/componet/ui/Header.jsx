import React from 'react'
import SearchBar from '../SearchBar'
import Notification from '../Notification-section'

const Header = () => {
  return (
    <div className='flex justify-between items-center border border-[#ededed] border-t-0 py-2 px-4 min-h-16.5 '>
    <img src='/Collapse-Icon.png' alt='Collapse-Icon' className='w-4 h-4 object-cover'/>
     <SearchBar placeholder={"Search"}/>
      <Notification />
    </div>
  )
}

export default Header
