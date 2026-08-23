import React, { useState } from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'
import { setLocalStorage } from '../../Utilities/LocalStorage'

const CreateTask = () => {

    const authdata = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [taskAssignTo, setTaskAssignTo] = useState('')
    const [taskCategory, setTaskCategory] = useState('')
    const [taskDesc, setTaskDesc] = useState('')

    const SubmitHandler = (e) => {
        e.preventDefault()

        const data = authdata.employees

        data.forEach((employee) => {

            if (employee.name === taskAssignTo) {

                employee.tasks.push({
                    active: false,
                    newTask: true,
                    completed: false,
                    failed: false,

                    taskTitle: taskTitle,
                    taskDescription: taskDesc,
                    taskDate: taskDate,
                    category: taskCategory
                })

                employee.taskNumbers.newTask =
                    employee.taskNumbers.newTask + 1
            }

        })

        // Updated employees ko localStorage me save karna
        setLocalStorage(data)
        authdata.updateEmployees(data)

        // Form clear
        setTaskTitle('')
        setTaskDate('')
        setTaskAssignTo('')
        setTaskCategory('')
        setTaskDesc('')

        console.log("Task created")
    }

    return (
        <>

            <div className="mt-10">

                <div className="max-w-6xl mx-auto bg-white/95 backdrop-blur-lg rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white p-10">

                    <h1 className="text-3xl font-bold text-[#2F6F5E] mb-2">
                        Create New Task
                    </h1>

                    <p className="text-gray-500 mb-8">
                        Assign a new task to your employee.
                    </p>

                    <form
                        onSubmit={SubmitHandler}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8"
                    >

                        {/* LEFT SIDE */}

                        <div className="space-y-6">

                            {/* Task Title */}

                            <div>
                                <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                    Task Title
                                </h3>

                                <input
                                    type="text"
                                    placeholder="Enter task title"
                                    value={taskTitle}
                                    onChange={(e) =>
                                        setTaskTitle(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                />
                            </div>


                            {/* Due Date */}

                            <div>
                                <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                    Due Date
                                </h3>

                                <input
                                    type="date"
                                    value={taskDate}
                                    onChange={(e) =>
                                        setTaskDate(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                />
                            </div>


                            {/* Assign To */}

                            <div>
                                <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                    Assign To
                                </h3>

                                <input
                                    type="text"
                                    placeholder="Employee Name"
                                    value={taskAssignTo}
                                    onChange={(e) =>
                                        setTaskAssignTo(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                />
                            </div>


                            {/* Category */}

                            <div>
                                <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                    Category
                                </h3>

                                <input
                                    type="text"
                                    placeholder="Design, Development, Testing..."
                                    value={taskCategory}
                                    onChange={(e) =>
                                        setTaskCategory(e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                />
                            </div>

                        </div>


                        {/* RIGHT SIDE */}

                        <div className="flex flex-col">

                            <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                Description
                            </h3>

                            <textarea
                                placeholder="Describe the task..."
                                value={taskDesc}
                                onChange={(e) =>
                                    setTaskDesc(e.target.value)
                                }
                                className="flex-1 min-h-[250px] rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none resize-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                            ></textarea>


                            {/* Create Button */}

                            <button
                                type="submit"
                                className="mt-8 bg-gradient-to-r from-[#2F6F5E] to-[#4F8A7B] text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                            >
                                Create Task
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </>
    )
}

export default CreateTask