import React from 'react'

const CreateTask = () => {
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

                        <form className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            {/* Left Side */}

                            <div className="space-y-6">

                                <div>
                                    <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                        Task Title
                                    </h3>

                                    <input
                                        type="text"
                                        placeholder="Enter task title"
                                        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                        Due Date
                                    </h3>

                                    <input
                                        type="date"
                                        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                        Assign To
                                    </h3>

                                    <input
                                        type="text"
                                        placeholder="Employee Name"
                                        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                    />
                                </div>

                                <div>
                                    <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                        Category
                                    </h3>

                                    <input
                                        type="text"
                                        placeholder="Design, Development, Testing..."
                                        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                    />
                                </div>

                            </div>

                            {/* Right Side */}

                            <div className="flex flex-col">

                                <h3 className="text-[#2F6F5E] font-semibold mb-2">
                                    Description
                                </h3>

                                <textarea
                                    placeholder="Describe the task..."
                                    className="flex-1 min-h-[250px] rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 outline-none resize-none transition focus:ring-4 focus:ring-[#2F6F5E]/20 focus:border-[#2F6F5E]"
                                ></textarea>

                                <button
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