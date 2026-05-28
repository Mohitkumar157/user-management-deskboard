import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader , CardContent , CardTitle } from '@/components/ui/card'
function UserData({title , totalUsers}) {
  return (
    
      <Card>
        <CardHeader>
            <CardTitle>
                <h5 className='text-[#8B9295] text-[14px]'>{title}</h5>
            </CardTitle>
        </CardHeader>
        <CardContent>
         <h6 className='text-2xl'>{totalUsers}</h6>
        </CardContent>
      </Card>
  )
}

export default UserData
