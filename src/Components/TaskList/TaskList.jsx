import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'

export const TaskList = ({data}) => {
    return (
        <>
            <div id='taskist' className="  mt-10 ml-2 mr-2 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-5">

               <AcceptTask data={data} />
               <NewTask data={data} />
               <CompleteTask data={data}/>

                {/* Card 4 */}
                <div className="flex-shrink-0 snap-start w-[340px] mt-5 h-[250px] bg-gradient-to-br from-rose-400 to-rose-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[3].category}</h3>
                        <h4>{data.tasks[3].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[3].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                </div>

                {/* Card 5 */}
                {/* <div className="flex-shrink-0 snap-start w-[340px] mt-5 h-[250px] bg-gradient-to-br  from-emerald-400 to-emerald-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[4].category}</h3>
                        <h4>{data.tasks[4].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[4].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                </div> */}

                {/* Card 6 */}
                {/* <div className="flex-shrink-0 snap-start w-[340px] mt-5 h-[250px] bg-gradient-to-br  from-sky-400 to-blue-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[5].category}</h3>
                        <h4>{data.tasks[5].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[5].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                </div> */}

                {/* Card 7 */}
                {/* <div className="flex-shrink-0 snap-start w-[340px] mt-5 h-[250px] bg-gradient-to-br  from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[6].category}</h3>
                        <h4>{data.tasks[6].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[6].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                </div>  */}

                {/* Card 8 */}
                {/* <div className="flex-shrink-0 snap-start w-[340px] mt-5 h-[250px] bg-gradient-to-br   from-rose-400 to-rose-600 rounded-3xl p-6 text-white shadow-[0_15px_40px_rgba(0,0,0,0.18)] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer">
                    <div className='flex justify-between items-center'>
                        <h3 className='bg-red-600 px-3 py-1 rounded'>{data.tasks[7].category}</h3>
                        <h4>{data.tasks[7].taskDate}</h4>
                    </div>
                    <h2 className='mt-5 text-2xl font-semibold'>{data.tasks[7].taskTitle}</h2>
                    <p className='mt-3 text-sm leading-7 h-28 overflow-y-auto pr-2'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Temporibus beatae aliquid obcaecati consectetur, eaque quos dolor error veritatis placeat explicabo. Pariatur accusantium illum vitae nesciunt, beatae illo voluptas magnam voluptatum!</p>
                </div> */}

            </div>
        </>
    )
}