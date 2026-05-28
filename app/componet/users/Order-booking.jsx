import React from 'react'
import Order from './Order'
import Booking from './Booking'

function OrderAndBooking() {
  return (
    <div className='flex flex-col gap-4'>
     <div className='flex flex-col gap-6 p-6 border rounded-xl bg-white'>
      <h2 className='text-[16px] font-semibold'>Order History</h2>
       <Order />
       <Order />
     </div>

     <div className='flex flex-col gap-6 p-6 border rounded-xl bg-white'>
       <h2 className='text-[16px] font-semibold'>Upcoming Bookings</h2>
      <Booking />
     </div>

      <div className='flex flex-col gap-6 p-6 border rounded-xl bg-white'>
       <h2 className='text-[16px] font-semibold'>Past Bookings</h2>
      <Booking />
     </div>
    </div>
  )
}

export default OrderAndBooking
