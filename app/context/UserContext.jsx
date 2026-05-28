"use client"

import {createContext , useContext , useEffect ,useState } from "react"
import { users } from "../data/allusersData"

const UserContext = createContext();


export default function Provider({children}){
  const [allUsers , setAllUsers] = useState([]);

  useEffect(() =>{
    const storedUsers = localStorage.getItem("allUsers");
  if(storedUsers){
    setAllUsers(JSON.parse(storedUsers))
  }else{
    setAllUsers(users);
  }
  }, [])


 // Save user to localStorage;

  useEffect(() =>{
    if(users.length > 0){
        localStorage.setItem("allUsers", JSON.stringify(allUsers))
    }
  },[allUsers]);


 
  function addUser(newUser){
   setAllUsers((pre) => [
    ...pre,
    {
        ...newUser,
        id : Date.now()
    }
   ])
  }

  function deleteUser(id){
    setAllUsers((pre) => {
        return pre.filter((user) => user.id !== id);
    })
  }


  function updateUser(updatedUser){
    setAllUsers((pre) => 
        pre.map((user) => user.id === updateUser.id ? updatedUser : user)
    )
  }


  return <UserContext.Provider value={
    {
        allUsers,
        addUser,
        deleteUser,
        updateUser
    }
  }>
    {children}
  </UserContext.Provider>

}



// Custom Hook
export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error(
      "useUser must be used within Provider"
    );
  }

  return context;
}