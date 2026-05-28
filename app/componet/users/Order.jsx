import React from 'react'
import { ShoppingBag } from 'lucide-react';
import { Trash2 } from 'lucide-react';
function Order() {
  return (
    <div className='flex justify-between items-center p-4 rounded-xl bg-[#f2f2f2]'>

      <div className='flex gap-4 items-center'>
        <div className="icon bg-[#B3D9CE] p-3 w-fit rounded-md">
         <ShoppingBag  className='w-6 h-6 text-[#016A4D]'/>
      </div>
      <div className='flex flex-col gap-1'>
        <div className='flex gap-2 items-center'>
          <span>Order #1</span>
          <span className='bg-[#DCFCE7] text-[#016630] px-2 py-0.5 text-[12px]'>Delivered</span>
        </div>
        <p className='text-[#4A5565] text-[14px]'>Paracetamol 500mg - 30 tablets</p>
        <p className='flex gap-4'>
          <span className='text-[#6A7282] text-[12px]'>March 28, 2026</span>
          <span className='text-[#101828] text-[12px]'>₹250.00</span>
          </p>
      </div>
      </div>

      <div>
        <div className='flex gap-2.5 items-center'>
          <p className='px-3 py- border rounded-md bg-[#F3F3F5] text-[14px]'>Deleverded </p>
         <button 
          className="flex items-center justify-center rounded-md p-2.5 border bg-white   transition-all hover:bg-red-50" fdprocessedid="bn1zxp">
            <Trash2 className='w-4 h-4 text-[#E7000B]'/>
            </button>
        </div>
      </div>
    </div>
  )
}

export default Order
