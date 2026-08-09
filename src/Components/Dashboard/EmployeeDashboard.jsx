import React from 'react'
import Header from '../Others/Header'
import TaskNumber from '../Others/TaskNumber'
import { TaskList } from '../TaskList/TaskList'

const EmployeeDashboard = ({data}) => {
  console.log(data)
  
  return (
    <>
  
    <Header data={data}/>
    <TaskNumber data={data}/>
    <TaskList data={data}/>
    </>
  )
}

export default EmployeeDashboard