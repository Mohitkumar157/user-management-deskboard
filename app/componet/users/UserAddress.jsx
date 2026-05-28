import React from 'react'
import { Plus } from 'lucide-react'
import Address from './Address'

function UserAddress() {
  return (
    <div className='rounded-3xl border bg-white p-6'>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[16px] font-semibold text-[#1F2937]">
          Address
        </h2>

        <button
          className="
            flex items-center gap-2
            rounded-xl border
            px-4 py-2
            text-base font-medium
            transition-all
            hover:bg-gray-50
          "
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>




      <div className='max-h-37.5 overflow-y-scroll flex flex-col gap-5'>
        <Address />
      <Address />
      </div>
    </div>
  )
}

export default UserAddress
