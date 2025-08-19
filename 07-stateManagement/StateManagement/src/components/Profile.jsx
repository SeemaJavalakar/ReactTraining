import React,{useState,useContext} from 'react'
import UserContext from '../context/userContext'

export default function Profile(){
  //accessing data
  const {user} = useContext(UserContext);

  if(!user) 
  {
    return <div>Please login</div>
  }

  return(
    <div>
      welcome {user.userName}
    </div>
  )
}