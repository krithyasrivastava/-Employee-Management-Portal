import React from 'react'
import Header from '../Others/Header'
import TaskNumber from '../Others/TaskNumber'
import { TaskList } from '../TaskList/TaskList'

const EmployeeDashboard = () => {
  return (
    <>
    <Header/>
    <TaskNumber/>
    <TaskList/>
    </>
  )
}

export default EmployeeDashboard