import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

export const TaskList = ({data}) => {
    return (
        <>
            <div id='taskist' className="  mt-10 ml-2 mr-2 flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-5">
                {data.tasks.map((elem, index)=>{
                    if(elem.active){
                        return <AcceptTask data={elem} key={index }/>

                    }
                    if(elem.newTask){
                        return <NewTask data={elem} key={index }/>
                    }
                    if(elem.completed){
                    return <CompleteTask data={elem} key={index }/>
                    }
                    if(elem.failed){
                    return <FailedTask data={elem} key={index }/>
                    }
                    return null

                })}

               {/* <AcceptTask data={data} />
               <NewTask data={data} />
               <CompleteTask data={data}/>
               <FailedTask data={data}/> */}

             
            </div>
        </>
    )
}