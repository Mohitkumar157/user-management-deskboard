"use client"
import { useMemo } from "react"
import { useUser } from "../context/UserContext"
import Accordion from "./ui/Accordion"
import UserDetailCard from "./users/UserDetailCard"
import UserProfile from "./users/UserProfile"
import UserProfileTabs from "./users/UserProfileTabs"


function UserDetails({id}) {
  // console.log("ID", id);
  
  const {allUsers} = useUser()
 console.log("ALL", allUsers);
 
  const userData = useMemo(() => {
    return allUsers.find((user) => user._id === id);
  }, [id]);

  console.log("USERDSSHDHDH", userData);
  
  return (
    <div className="container h-full">
      <Accordion accordionTitle="Back to User Management"  className ="cursor-pointer"/>
      <UserProfile profileData = {userData}/>
      <UserDetailCard />
      <UserProfileTabs />
    </div>
  )
}

export default UserDetails
