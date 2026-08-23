import React, { useContext } from 'react'
import TaskCard from './TaskCard'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {

  const authdata = useContext(AuthContext)

  return (
    <div className="mt-10 overflow-auto bg-white/95 backdrop-blur-lg rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] p-8">

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[#2F6F5E]">
          Created Tasks
        </h1>
      </div>

      <div>
        {authdata.employees.map((employee) =>
          employee.tasks.map((task, index) => (
            <TaskCard
              key={`${employee.id}-${index}`}
              employee={employee}
              task={task}
            />
          ))
        )}
      </div>

    </div>
  )
}

export default AllTask