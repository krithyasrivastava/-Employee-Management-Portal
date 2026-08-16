import React from 'react'

const AcceptTask = ({ data }) => {
  return (
    <>
     <div className="flex-shrink-0 snap-start w-[340px]  mt-5 h-[300px] bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[0].category}</h3>
                        <h4>{data.tasks[0].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[0].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                    <div>
                        <button className='bg-white text-black px-3 py-1 rounded mt-2 hover:bg-gray-200 transition-all duration-300'>Mark as Complete</button>
                        <button className='bg-white text-black px-3 py-1 rounded mt-2 ml-2 hover:bg-gray-200 transition-all duration-300'>Mark as Failed</button>
                    </div>
                </div>
    </>
  )
}

export default AcceptTask