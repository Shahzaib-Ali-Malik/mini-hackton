import React from 'react'
import { useSelector } from 'react-redux'

const Sidebar = () => {
  const newValue = useSelector((state)=>state.sidebar.value);
  const theme = useSelector((state)=>state.theme.value);

  const changeTheme = theme ? "w-64 h-screen border-r border-slate-800/80 flex flex-col overflow-auto justify-between p-5 shrink-0 bg-white text-black" : "w-64 h-screen bg-[#081522] border-r border-slate-800/80 flex flex-col overflow-auto justify-between p-5 shrink-0"
  
  return (
    <aside  className="w-64 h-screen bg-[#081522] border-r border-slate-800/80 flex flex-col overflow-auto justify-between p-5 shrink-0" className={changeTheme}>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-teal-400  mb-1">{newValue}</h2>
            <p className="text-xs font-semibold text-slate-400 tracking-wide mb-6">3 Active Decks</p>

            <nav className="space-y-2">
              {/* Active Deck */}
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-teal-500/15 border border-teal-500/30 text-teal-300 font-medium text-sm transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                React Basics
              </button>

              {/* Inactive Decks */}
              
              
            </nav>
          </div>

          <button className="w-full py-2.5 px-4 bg-teal-400 hover:bg-teal-300 text-slate-950 font-semibold rounded-lg text-sm flex items-center justify-center gap-2 transition-all shadow-md">
            <span className="text-lg leading-none">+</span> Add New Deck
          </button>
        </aside>
  )
}

export default Sidebar