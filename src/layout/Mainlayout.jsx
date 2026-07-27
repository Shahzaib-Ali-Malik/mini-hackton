import React from 'react'
import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import { useSelector } from 'react-redux'


const Mainlayout = () => {
  const theme = useSelector((state)=>state.theme.value)
  const changeTheme = theme ? "h-screen w-screen flex flex-col bg-white text-black" : "h-full w-full flex flex-col bg-[#021224]"
  return (
    
    <div className={changeTheme}>
    <Navbar/>
    <div className="flex-1 overflow-y-auto no-scrollbar">
      <Outlet/>
    </div>
    </div>
  )
}

export default Mainlayout