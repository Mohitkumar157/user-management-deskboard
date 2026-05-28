import React from 'react'
import MemberCard from './MemberCard'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

function FamilyMembers() {
  return (
    <div className='p-6 flex flex-col gap-6 border rounded-xl bg-white'>
        <div className='flex items-center justify-between'>
            <h2 className='text-[16px]'>Family Members</h2>
            <Button className={"bg-[#263238] h-auto text-sm px-4! py-2!"}>
                <Plus className='w-4 h-4'/>
               Add Member
            </Button>
        </div>
      <MemberCard />
    </div>
  )
}

export default FamilyMembers
