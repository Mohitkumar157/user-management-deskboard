import React from 'react'
import { Calendar, Crown } from 'lucide-react';
import { Activity } from 'lucide-react';
import { SelectedByActive } from '../userManagement/SearchAndFilter';
import { userAgent } from 'next/server';

function UserProfile({profileData}) {
  console.log(profileData);
  
  const{fullName , userType, joinedDate , lastActive} = profileData;

  const uswerAvtar = (fullName[0] + fullName.slice(fullName.indexOf(" ") , )[1]).toUpperCase()
  console.log(uswerAvtar);
  
  return (
    <div className='flex items-center justify-between'>
        <div className='flex items-start gap-4'>
      <div className="UserAvatar w-20 h-20 rounded-full bg-(--personal-info-text) flex justify-center items-center text-[#016A4D] text-2xl">
        {uswerAvtar}
      </div>
      <div className="user-info flex flex-col gap-3">
          <h1 className='text-2xl text-[#101828]'>{fullName}</h1>
          <div className='flex gap-3'>
            <span className='bg-[#DCFCE7] text-[#016630] text-[12px] px-3 py-0.2 rounded-md flex justify-center items-center'>Active</span>
            <span className='border border-[#0000001A] text-[12px] px-3 py-0.2 rounded-md flex justify-center items-center'>Patent</span>
            <span className='border border-[#0000001A] text-[12px] text-[#4A5565] px-3 py-0.2 rounded-md flex justify-center items-center'>{userType}</span>
            <span className='text-[#4A5565]'>ID :#1</span>
          </div>

          <div className="joined flex items-center gap-4">
             <p className='text-[14px] text-[#4A5565] flex items-center gap-1'><Calendar className='w-4 h-4'/>Joined {joinedDate}</p>
             <p className='text-[14px] text-[#4A5565] flex items-center gap-1'><Activity className='w-4 h-4' />Last active {lastActive}</p>
          </div>
      </div>
    </div>


    <div className='flex items-center gap-2 '>
       <div className="flex cursor-pointer items-center gap-2 px-4 py-2.5 bg-linear-to-r from-[#FE9A00] to-[#E17100] rounded-md w-auto">
          <Crown className="w-4 h-4 text-white" />
          <p className="text-[14px] text-white w-full">Upgrade to Prime</p>
        </div>

        <SelectedByActive />
    </div>
    </div>
  )
}

export default UserProfile
