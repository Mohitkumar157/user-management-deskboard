"use client"
import React from 'react'
import UserManagementHeader from './UserManagementHeader'
import UserData from './UserData';
import SearchAndFilter from './SearchAndFilter';
import UserCard from './UserCard';


import { useUser } from '@/app/context/UserContext';


function UserManagement() {
    const {allUsers} = useUser()
   console.log("ALL users",allUsers);
    const totalUsers = allUsers?.length;

    return (
        <>
            <UserManagementHeader />
            <div className=" grid grid-cols-4 gap-6">
                <UserData title={"Total User"} totalUsers = {totalUsers}/>
                <UserData title="Prime User" />
                <UserData title="Non-Prime User" />
                <UserData title="Total Family members" />
            </div>
            <SearchAndFilter />
           <div className='overflow-y-scroll flex flex-col gap-4'>
             {allUsers && allUsers.map((userData) => (
                <UserCard key={userData.id} userData= {userData}/>
            ))}
            
           </div>
        </>
    )
}

export default UserManagement
