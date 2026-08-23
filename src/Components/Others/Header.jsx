import React from 'react'

const Header = ({data}) => {

  const handleLogout=()=>{
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  } 
  
  return (
    <>
      <div className="w-full">
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] px-8 py-6 flex flex-col md:flex-row items-center justify-between border border-white/50">

          {/* Left Section */}
          <div>
            <h1 className="text-4xl font-bold text-[#2F6F5E] mt-1 leading-tight">
              Hello! <br />
              <span className="text-gray-800">{data.name} ☺️</span>
            </h1>
          </div>

          {/* Logout Button */}
          <button
            className="mt-6 md:mt-0 bg-[#2F6F5E] text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 hover:bg-[#285C50] hover:-translate-y-1 hover:shadow-2xl active:scale-95"
           onClick={handleLogout}>
            Log Out
          </button>

        </div>
      </div>
    </>
  )
}

export default Header
