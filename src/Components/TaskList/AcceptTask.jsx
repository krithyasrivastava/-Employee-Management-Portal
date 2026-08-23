import React from 'react'

const AcceptTask = ({ data }) => {
  return (
    <>
     <div className="flex-shrink-0 snap-start w-[340px]  mt-5 h-[300px] bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.category}</h3>
                        <h4>{data.taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>{data.taskDescription}</p>
                    <div>
                        <button className='bg-white text-black px-3 py-1 rounded mt-2 hover:bg-gray-200 transition-all duration-300'>Mark as Complete</button>
                        <button className='bg-white text-black px-3 py-1 rounded mt-2 ml-2 hover:bg-gray-200 transition-all duration-300'>Mark as Failed</button>
                    </div>
                </div>
    </>
  )
}

export default AcceptTask