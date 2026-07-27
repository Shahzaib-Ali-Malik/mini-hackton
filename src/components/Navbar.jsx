import { isAction } from '@reduxjs/toolkit'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router'
import { change } from '../Redux/Features/Theme'
import { themeChange } from '../Redux/Features/Theme'

const Navbar = () => {
    let dispatch = useDispatch()
    const theme = useSelector((state)=>state.theme.value)
    
    const changeTheme = theme ? "text-3xl font-extrabold text-zinc-600 tracking-tight" : "text-3xl font-extrabold text-white tracking-tight"
    const sytlingActive = ({isActive})=> isActive ? "px-5 py-1.5 rounded-full bg-teal-400 text-slate-950 font-semibold text-xs transition-all shadow-sm" : "px-5 py-1.5 rounded-full text-slate-400 hover:text-slate-200 text-xs font-medium transition-all"
  return (
    <header className="flex justify-between items-center p-3 ">
          <h2 className={changeTheme}>React Basics</h2>

          {/* Center Switcher Pill */}
          <div className="bg-[#0b1a29] border border-slate-800 rounded-full p-1 flex items-center gap-1">
            <NavLink onClick={()=>dispatch(change('FlashCard'))} to={'/'} className={sytlingActive}>Flashcards</NavLink>
            <NavLink onClick={()=>dispatch(change('QuizCard'))} to={'/quiz'} className={sytlingActive}>Quiz</NavLink>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4 text-slate-400">
            <button onClick={()=>dispatch(themeChange(!theme))} className="hover:text-slate-200 transition-colors cursor-pointer">
              
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
          </div>
        </header>
  )
}

export default Navbar