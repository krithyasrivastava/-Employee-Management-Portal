import React, { useEffect, useState} from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { setLocalStorage } from './Utilities/LocalStorage'
import { getLocalStorage } from './Utilities/LocalStorage'
import { useContext } from 'react'
import { AuthContext } from './Context/AuthProvider'
const App = () => {
  // localStorage.clear()

  useEffect(() => {
    setLocalStorage()}, [])
    getLocalStorage()
  
  // },)

  const[user, setUser] = useState(null)
  const[loggedInUserData, setLoggedInUserData] = useState(null)
  const Authdata= useContext(AuthContext)
  

 useEffect(() => {
  if (Authdata){
    const loggedInUser = localStorage.getItem("loggedInUser")
    if (loggedInUser){
      const parsed = JSON.parse(loggedInUser)
      setUser({role: parsed.role})
      if (parsed.role === "admin") setLoggedInUserData(parsed.admin)
      if (parsed.role === "employee") setLoggedInUserData(parsed.employee)
    }
  }
}, [Authdata]) 

  const handleLogin=(email, password)=>{
    const admin = Authdata.admin.find((a)=> a.email==email && a.password==password)
    if (admin){
      setUser({role: "admin"})
      setLoggedInUserData(admin)
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin",admin: admin }))
    } else if (Authdata){
      const employee = Authdata.employees.find((e)=> e.email==email && e.password==password)
      if (employee){
        setUser({role: "employee"})
        setLoggedInUserData(employee)
        localStorage.setItem("loggedInUser", JSON.stringify({role: "employee", employee: employee}))
      }else {
      alert("Invalid credentials");
    }
     
    }else{
      alert("Invalid credentials")
    }

  }
  
  
  
  return (
   <>

   
   {!user? <Login handleLogin={handleLogin}/> :''}
   {user?.role=='admin'? <AdminDashboard data={loggedInUserData}/> :''}
   {user?.role=='employee'? <EmployeeDashboard data={loggedInUserData}/> :''}
   

   </> 
  )
}

export default App
