import React from 'react'
import UserDetails from '../../componet/UserDetails'

async function page({params}) {

console.log("params", params);
const idObj = await params


  return (
    <div className='bg-[#f5f5f5]'>
        <UserDetails id = {idObj?.id}/>
    </div>
  )
}

export default page
