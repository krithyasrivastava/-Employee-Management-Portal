import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { getLocalStorage } from '../Utilities/LocalStorage'
import { useContext } from 'react'

import { setLocalStorage } from '../Utilities/LocalStorage'


export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [userData, setUserData] = useState({
        employees: [],
        admin: []
    })

    useEffect(() => {

        const { employees, admin } = getLocalStorage()

        setUserData({
            employees: employees || [],
            admin: admin || []
        })

    }, [])


    const updateEmployees = (employees) => {

        setUserData((prev) => ({
            ...prev,
            employees: employees
        }))

    }


    return (
        <AuthContext.Provider
            value={{
                ...userData,
                updateEmployees
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider