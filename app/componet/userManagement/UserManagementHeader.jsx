"use client";
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react';
import { useState } from 'react';
import AddUserModal from '../AddUser';

function UserManagementHeader() {
  const [isOpen , setIsOpen] = useState(false);
  return (
   <div className='flex justify-between items-center relative'>
   {
    isOpen &&  <div className='absolute left-[50%] top-[50%]'><AddUserModal setIsOpen ={setIsOpen}/> </div>
   }
     <div>
      <h1 className='title text-[#263238] text-2xl'>User Management</h1>
      <span className='sub-title text-[#6A7282]'>Manage user accounts and permissions</span>
    </div>
    <Button 
    className={`bg-[#263238] text-white py-4 px-4 text-[14px] font-thin cursor-pointer`}
    onClick = {() => setIsOpen(pre => !pre)}
    >
     <Plus />
     Add User
    </Button>
   </div>
  )
}

export default UserManagementHeader
