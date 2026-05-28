import React from 'react'
import { Tabs, TabsList, TabsTrigger  , TabsContent} from "@/components/ui/tabs"
import InfoContainer from './InfoContainer'
import OrderAndBooking from './Order-booking'
import PaymentHistory from './PaymentHistory'
import FamilyMembers from './FamilyMembers'



function UserProfileTabs() {
  return (
    <Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview"
    className="
    rounded-none
    border-b-2
    border-transparent
    px-4
    py-3
    text-[#6B7280]
    transition-colors
    duration-200

    data-[state=active]:border-b-[#016A4D]
    data-[state=active]:text-[#016A4D]
    data-[state=active]:shadow-none
  "
    >
      Overview
    </TabsTrigger>

    <TabsTrigger value="orders"
     className="
    rounded-none
    border-b-2
    border-transparent
    px-4
    py-3
    text-[#6B7280]
    transition-colors
    duration-200

    data-[state=active]:border-b-[#016A4D]
    data-[state=active]:text-[#016A4D]
    data-[state=active]:shadow-none
  "
    >
      Orders & Bookings
    </TabsTrigger>

    <TabsTrigger value="payments"
     className="
    rounded-none
    border-b-2
    border-transparent
    px-4
    py-3
    text-[#6B7280]
    transition-colors
    duration-200

    data-[state=active]:border-b-[#016A4D]
    data-[state=active]:text-[#016A4D]
    data-[state=active]:shadow-none
  "
    >
      Payments
    </TabsTrigger>

    <TabsTrigger value="family"
     className="
    rounded-none
    border-b-2
    border-transparent
    px-4
    py-3
    text-[#6B7280]
    transition-colors
    duration-200

    data-[state=active]:border-b-[#016A4D]
    data-[state=active]:text-[#016A4D]
    data-[state=active]:shadow-none
  "
    >
      Family Members
    </TabsTrigger>
  </TabsList>

  <TabsContent value="overview">
    <InfoContainer />
  </TabsContent>

  <TabsContent value="orders">
   <OrderAndBooking />
  </TabsContent>

  <TabsContent value="payments">
   <PaymentHistory />
  </TabsContent>

  <TabsContent value="family">
   <FamilyMembers />
  </TabsContent>
</Tabs>
  )
}

export default UserProfileTabs
