import React from 'react'
import Header from '../Others/Header'
import CreateTask from '../Others/CreateTask'
import AllTask from '../Others/AllTask'

const AdminDashboard = () => {
    return (
        <>
            <div className="min-h-screen w-full bg-gradient-to-br from-[#eef8f5] via-white to-[#dff3ec] p-6">
                <Header />
                <CreateTask />
                <AllTask />

            </div>
        </>
    )
}

export default AdminDashboard