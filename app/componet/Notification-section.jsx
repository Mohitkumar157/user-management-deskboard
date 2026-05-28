import React from 'react'

function Notification() {
  return (
    <div className='flex items-center gap-4'>
      <div className="icon border-2 border-[#E7E8E9] p-2 rounded-xl"><img src={"/Dark-Mode-Icon.png"}  alt="dark mode icon" className='w-6 h-6'/></div>
      <div className="icon border-2 border-[#E7E8E9] p-2 rounded-xl relative">
        <img src={"/Notifications-Icon.png"}  alt="Notifications icon" className='w-6 h-6'/>
        <p className='absolute bg-[#E53835] text-white w-6 h-6 -top-2 -right-1 flex justify-center items-center rounded-full'>1</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#016A4D] text-white flex items-center justify-center">
        M
      </div>
    </div>
  )
}

export default Notification
