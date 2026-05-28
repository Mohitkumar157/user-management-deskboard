import React from 'react'
function Payment() {
    return (


        <div className='flex justify-between items-center p-4 rounded-xl bg-[#f2f2f2]'>

            <div className='flex gap-4 items-center'>
                <div className="icon bg-[#B3D9CE] p-3 w-fit rounded-md">
                    <img src={"/expent.png"} alt='expent' className='w-6 h-6 text-[#016A4D]' />
                </div>
                <div className='flex flex-col gap-1'>
                    <div className='flex gap-2 items-center'>
                        <span>Consultation Fee</span>
                        <span className='bg-[#DCFCE7] text-[#016630] px-2 py-0.5 text-[12px]'>Completed</span>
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
                    <p className='text-[18px]'>₹ 150.00</p>

                </div>
            </div>
        </div>
    )
}

export default Payment
