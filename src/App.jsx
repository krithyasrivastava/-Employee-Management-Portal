import React, { useEffect, useState} from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { setLocalStorage } from './Utilities/LocalStorage'
import { getLocalStorage } from './Utilities/LocalStorage'
import { useContext } from 'react'
import { AuthContext } from './Context/AuthProvider'
const App = () => {

  // useEffect(() => {
  //   // setLocalStorage()
  //   // getLocalStorage()
  
  // },)

  const[user, setUser] = useState(null)
  const Authdata= useContext(AuthContext)
  console.log(Authdata)

  const handleLogin=(email, password)=>{
    if (email=='admin@me.com'&& password=='123'){
      setUser("admin")
      console.log(user)
    } else if (email=='employee@me.com'&& password=='123'){
     setUser("employee")
      console.log(user)
    }else{
      alert("Invalid credentials")
    }

  }
  
  

  return (
   <>

    <Login/> 
    <EmployeeDashboard/> 
    <AdminDashboard/> 
=======
   {!user? <Login handleLogin={handleLogin}/> :''}
   {user=='admin'? <AdminDashboard/> :''}
   {user=='employee'? <EmployeeDashboard/> :''}
   

   </> 
  )
}

export default App
