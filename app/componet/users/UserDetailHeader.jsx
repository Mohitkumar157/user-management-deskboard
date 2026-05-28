import React from 'react'
import Accordion from '../ui/Accordion'

function UserDetailHeader({user}) {
  return (
    <div className='user-details-header'>
      <Accordion accordionTitle="Back to User Management"/>
     
    </div>
  )
}

export default UserDetailHeader
