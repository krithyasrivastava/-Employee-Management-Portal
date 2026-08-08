import React, { useEffect } from 'react'
import { createContext } from 'react'
export const AuthContext = createContext()
import { useState } from 'react'
import { getLocalStorage } from '../Utilities/LocalStorage'

const AuthProvider = ({children}) => {

    const [userData, setUserData] = useState(null)

    useEffect(()=>{
        const{ employees,admin}= getLocalStorage()
  setUserData({employees, admin})

    },[])
  

  return (
    <>
      <AuthContext.Provider  value={userData}>
        {children}
      </AuthContext.Provider>
    </>
  )
}

export default AuthProvider