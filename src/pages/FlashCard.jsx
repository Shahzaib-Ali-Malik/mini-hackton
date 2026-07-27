import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changing, nextQ, prevQuestion } from '../Redux/Features/FlashCardSlice';

function FlashCard() {
    let dispatch = useDispatch()
    const currentQInd = useSelector((state)=>state.flashCardSlc.currentQuestionIndex)
    const allQuestion = useSelector((state)=>state.flashCardSlc.questions)
    const isFlipped = useSelector((state)=>state.flashCardSlc.isFlipped);
    const theme = useSelector((state)=>state.theme.value);
    const persentage = ((currentQInd + 1)/ allQuestion.length) * 100    

  const currentQuestionObj = allQuestion[currentQInd];
  const question = allQuestion[currentQInd].question;
  const allOptions = allQuestion[currentQInd].options;
  const selectCorrectIndex = allQuestion[currentQInd].correctAnswerIndex;
  const CorrectOption = allOptions[selectCorrectIndex];
  
    

  const changeTheme = theme ? "flex h-screen w-full bg-white text-black font-sans antialiased overflow-hidden" : "flex h-screen w-full bg-[#060e17] text-white font-sans antialiased overflow-hidden"

  
  return (
    <div className={changeTheme}>      

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col justify-between p-8 relative">
        {/* Top Navbar */}
        

        {/* Center Flashcard Viewer */}
        <div  className="flex-1 flex items-center justify-center gap-8 max-w-5xl mx-auto w-full px-4">
          {/* Left Arrow Button */}
          <button onClick={()=>dispatch(prevQuestion())} className="w-12 h-12 rounded-full bg-[#0a1520] border border-slate-800 text-teal-400 flex items-center justify-center hover:bg-slate-800/60 transition-all shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Flashcard Box */}
          <div onClick={()=>dispatch(changing(!isFlipped))} className="flex-1 max-w-2xl h-96 bg-[#0a1520] border border-slate-800/90 rounded-2xl flex flex-col justify-between p-8 relative shadow-2xl shadow-teal-950/20 cursor-pointer group">
            {/* Tag */}
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
              {isFlipped ? 'QUESTION' : 'Answer'}
            </div>

            {/* Main Question Text */}
            <div className="text-center px-6">
              <p className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
                {isFlipped ? question : CorrectOption}
              </p>
            </div>

            {/* Click to Flip Indicator */}
            <div className="flex flex-col items-center gap-1.5 text-slate-400 group-hover:text-teal-400 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <span className="text-[11px] font-bold tracking-widest uppercase">CLICK TO FLIP</span>
            </div>
          </div>

          {/* Right Arrow Button */}
          <button onClick={()=>dispatch(nextQ())} className="w-12 h-12 rounded-full bg-[#0a1520] border border-slate-800 text-teal-400 flex items-center justify-center hover:bg-slate-800/60 transition-all shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Progress Footer */}
        <div className="max-w-5xl mx-auto w-full px-4">
          <div className="flex justify-between items-center text-xs font-medium text-slate-400 mb-2">
            <span>Card <strong className="text-white">{currentQInd + 1}</strong> of {allQuestion.length}</span>
            <span>{persentage}% Complete</span>
          </div>
          <div className="w-full bg-slate-800/60 h-1.5 rounded-full overflow-hidden">
            <div style={{width:`${persentage}%`}} className="bg-teal-400 h-full  rounded-full transition-all duration-300"></div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default FlashCard