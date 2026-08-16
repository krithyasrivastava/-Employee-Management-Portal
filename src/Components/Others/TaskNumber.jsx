import React from 'react'

const TaskNumber = ({data}) => {
  return (
    <>
      <div className="mt-15 ml-2 mr-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* New Task */}
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <h2 className="text-4xl font-bold">{data.taskNumbers.newTask}</h2>
          <h3 className="text-lg font-medium mt-2 tracking-wide">
            New Task
          </h3>
        </div>

        {/* Completed */}
        <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <h2 className="text-4xl font-bold">{data.taskNumbers.completed}</h2>
          <h3 className="text-lg font-medium mt-2 tracking-wide">
            Completed
          </h3>
        </div>

        {/* Accepted */}
        <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <h2 className="text-4xl font-bold">{data.taskNumbers.active}</h2>
          <h3 className="text-lg font-medium mt-2 tracking-wide">
            Accepted
          </h3>
        </div>

        {/* Failed */}
        <div className="bg-gradient-to-br from-rose-400 to-rose-600 rounded-3xl p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
          <h2 className="text-4xl font-bold">{data.taskNumbers.failed}</h2>
          <h3 className="text-lg font-medium mt-2 tracking-wide">
            Failed
          </h3>
        </div>

      </div>
    </>
  )
}

export default TaskNumber