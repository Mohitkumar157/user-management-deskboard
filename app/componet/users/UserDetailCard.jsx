import React from 'react'
import { ShoppingBag } from 'lucide-react';



function UserDetailCard() {
  return (
    <div>
     <div className="card flex items-center gap-4">
         <div className='h-[-webkit-fill-available] flex justify-between items-start w-full border border-[#F0F1F2] rounded-xl bg-white px-4 py-4'>
            <div className='flex flex-col gap-2'>
                <h2 className='card-title text-[Total Orders] text-[#8B9295]'>
                    Total Order
                </h2>
                <span className='text-2xl'>6</span>
            </div>

           <div className='bg-[#DBEAFE] p-3 rounded-md'> <ShoppingBag className='text-[#155DFC]'/></div>
        </div>

         <div className='h-[-webkit-fill-available] flex justify-between items-start w-full border border-[#F0F1F2] rounded-xl bg-white px-4 py-4'>
            <div className='flex flex-col gap-2'>
                <h2 className='card-title text-[Total Orders] text-[#8B9295] leading-4'>
                    Total Booking & <br />Appointment
                </h2>
                <span className='text-2xl text-[#22BB33]'>6</span>
            </div>

           <div className='bg-[#B3D9CE] p-3 rounded-md'> <img src={"/icon.png"} alt="appointment-logo" className='w-6 h-6' /></div>
        </div>

         <div className='h-[-webkit-fill-available] flex justify-between items-start w-full border border-[#F0F1F2] rounded-xl bg-white px-4 py-4'>
            <div className='flex flex-col gap-2'>
                <h2 className='card-title text-[Total Orders] text-[#8B9295]'>
                    Total Family Member
                </h2>
                <span className='text-2xl text-[#016A4D]'>6</span>
            </div>

            
        </div>

         <div className='h-[-webkit-fill-available] flex justify-between items-start w-full border border-[#F0F1F2] rounded-xl bg-white px-4 py-4'>
            <div className='flex flex-col gap-2'>
                <h2 className='card-title text-[Total Orders] text-[#8B9295]'>
                   Total Spent
                </h2>
                <span className='text-2xl'>₹24500.00</span>
            </div>
            
            <div className='bg-[#DCFCE7] p-3 rounded-md'>
               <img src={"/expent.png"} alt="spent" className='w-6 h-6'/>
            </div>
           
        </div>


     </div>
    </div>
  )
}

export default UserDetailCard
