import React,{useState,useContext} from 'react'
import UserContext from '../context/userContext'

export default function Login() {

  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
 
  //sending data
  const {setUser} = useContext(UserContext)
  function handlerSubmit(e){
        e.preventDefault();
        setUser({userName,password});
  }

   return(
    <div>
      <h2>Login</h2>
      <input type='text' placeholder='userName' value={userName} onChange={(e)=>setUserName(e.target.value)}/>
      <input type='text' placeholder='password'value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button type='submit' onClick={handlerSubmit}>Login</button>
    </div>
   )
}