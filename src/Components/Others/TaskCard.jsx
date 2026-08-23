import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const TaskCard = ({ employee ,task}) => {
  
     
  return (
    <>
    {/* Task Card */}
        <div className=" mb-5 bg-gradient-to-r from-[#2F6F5E] to-[#4F8A7B] rounded-3xl p-6 text-white shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">

          <div className="flex justify-between items-center">
           

            <h3 className="text-sm opacity-90">
              {task.taskDate}
            </h3>
          </div>

          <h2 className="text-3xl font-bold mt-5">
            {task.taskTitle}
          
          </h2>

          <p className="mt-3 text-white/90 leading-7">
            {task.taskDescription}
          </p>

          <div className="grid grid-cols-2 gap-5 mt-8">

            <div className="bg-white/15 rounded-xl p-4">
              <h4 className="text-sm text-white/70">
                Assigned To
              </h4>

              <p className="font-semibold text-lg">
                {employee.name}
              </p>
            </div>

            <div className="bg-white/15 rounded-xl p-4">
              <h4 className="text-sm text-white/70">
                Category
              </h4>

              <p className="font-semibold text-lg">
                {task.category}
              </p>
            </div>

          </div>

          <div className="mt-8 flex justify-end">
            <button className="bg-white text-[#2F6F5E] px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
              Completed : {task.completed ? "Yes" : "No"}
            </button>
          </div>

        </div>
        
    </>
    
  )
}

export default TaskCard
