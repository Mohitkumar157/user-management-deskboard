import React from 'react'
import PersonalInformationCard from './PersonalInfoCard'
import UserAddress from './UserAddress'
function InfoContainer() {
  return (
    <div className='grid md:grid-cols-2 gap-4'>
    <PersonalInformationCard />
    <UserAddress />
    </div>
  )
}

export default InfoContainer
