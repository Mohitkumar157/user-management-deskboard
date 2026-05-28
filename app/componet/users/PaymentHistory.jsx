import React from 'react'
import Payment from './Payment'

function PaymentHistory() {
  return (
    <div className='p-6 flex flex-col gap-6 border rounded-xl bg-white'>
        <h2 className='text-[16px]'>Payment History</h2>
      <Payment />
      <Payment />
    </div>
  )
}

export default PaymentHistory
