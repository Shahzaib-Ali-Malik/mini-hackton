import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectedAnswer, nextQuestion } from "../Redux/Features/QuizCardSlice";

function QuizCard() {
  let dispatch = useDispatch();
  let currentQInd = useSelector((state) => state.quizCard.currentQuestionIndex);
  let allQuestions = useSelector((state) => state.quizCard.questions);
  let score = useSelector((state) => state.quizCard.score);
  const selectedOption = useSelector((state) => state.quizCard.selectedOption);
  const theme = useSelector((state) => state.theme.value);
  const isFinished = currentQInd >= allQuestions.length ;

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#050c14] text-white">
        <div className="bg-[#091726] border border-slate-800 p-8 rounded-2xl text-center max-w-md w-full">
          <h2 className="text-2xl font-bold mb-4 text-teal-400">
            Quiz Completed!
          </h2>
          <p className="text-lg text-slate-200">
            Your Final Score:
            <span className="font-bold text-teal-300">{score}</span> /{allQuestions.length}
          </p>
        </div>
      </div>
    );

  }

  const currentQuestionObj = allQuestions[currentQInd];
  const catagory = allQuestions[currentQInd].category;
  const currentQuestion = allQuestions[currentQInd].question;
  const options = allQuestions[currentQInd].options;
  const correctAnswerInd = allQuestions[currentQInd].correctAnswerIndex;

  const progressBar = ((currentQInd + 1) / allQuestions.length) * 100;
  let optionIndex = ["A", "B", "C", "D"];

  // CHECKING LOGIC HERE
  
  
  
  let isAnswered = selectedOption !== null;

  const changeTheme = theme
    ? "w-full h-screen overflow-hidden flex flex-col bg-white text-black font-sans antialiased overflow-hidden select-none"
    : "w-full h-screen overflow-hidden flex flex-col bg-[#050c14] text-white font-sans antialiased overflow-hidden select-none";


  return (
    <div className={changeTheme}>
      {/* MAIN LAYOUT BODY */}
      <div className="flex-1 flex overflow-hidden">
        {/* QUIZ MAIN CONTENT AREA */}
        <main className="flex-1 flex flex-col justify-between p-6 overflow-y-auto max-w-5xl mx-auto w-full">
          {/* Top Control Bar */}
          <div>
            {/* Score & Progress Header */}
            <div className="flex justify-between items-center px-4 mb-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                Score: {score}/{allQuestions.length}
              </div>

              {/* Progress Bar */}
              <div className="w-64 bg-slate-800/80 h-2 rounded-full overflow-hidden">
                <div
                  style={{ width: `${progressBar}%` }}
                  className="bg-teal-400 h-full  rounded-full"
                ></div>
              </div>

              <span className="text-xs font-medium text-slate-400">
                Question <span>{currentQInd + 1}</span> of {allQuestions.length}
              </span>
            </div>

            {/* Quiz Question Card */}
            <div className="bg-[#091726] border border-slate-800/90 rounded-2xl p-8 shadow-2xl shadow-teal-950/20">
              {/* Category Tag */}
              <div className="mb-4">
                <span className="text-[11px] font-bold tracking-widest uppercase text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-md">
                  {catagory}
                </span>
              </div>

              {/* Question Text */}
              <h3 className="text-xl font-bold leading-relaxed mb-8 text-slate-100">
                {currentQuestion}
              </h3>

              {/* Answer Options */}
              <div className="space-y-3">
                {/* Option A (Default) */}
                {options.map((val, index) => {
                  const isCorrect = correctAnswerInd === index;
                  const isSelected = selectedOption === index;

                  let btnStyle = "bg-[#0d1f33] border border-slate-800 hover:border-slate-700";
                  let badgeStyle = "bg-[#081522] text-teal-400";

                  if(isAnswered){
                    if(isSelected && isCorrect){
                      let btnStyle = "bg-teal-950/40 border-2 border-teal-400 shadow-lg shadow-teal-500/10";
                      let badgeStyle = "bg-teal-400 text-slate-950";
                    }
                    else if(isSelected && !isCorrect){
                      btnStyle = "bg-rose-950/40 border-2 border-rose-500 shadow-lg shadow-rose-500/10";
                      badgeStyle = "bg-rose-500 text-white";
                    }
                    else if(isCorrect){
                      btnStyle = "bg-teal-950/20 border border-teal-500/50";
                      badgeStyle = "bg-teal-500/20 text-teal-400";
                    }
                  }
                  return (
                    <button
                      disabled={isAnswered}
                      onClick={() => dispatch(selectedAnswer(index))}
                      key={index}
                      className={`w-full bg-[#0d1f33] border border-slate-800 hover:border-slate-700 p-4 rounded-xl flex items-center justify-between gap-4 text-left transition-all group ${btnStyle}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-[#081522] text-teal-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {optionIndex[index]}
                      </div>
                      <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                        {val}
                      </span>
                      </div>
                      {
                        isAnswered && (isSelected || isCorrect) && (
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                          isCorrect ? 'bg-teal-400 text-slate-950' : 'bg-red-500 text-white'}` }>


                        {isAnswered && isCorrect ? '✓' : 'X'}
                          </div>
                        )
                          
                      }
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Action Footer */}
          <div className="flex justify-between items-center">
            <button className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                />
              </svg>
              Report Issue
            </button>

            {selectedOption !== null ? (
              <button
                onClick={() => dispatch(nextQuestion())}
                className="py-3 cursor-pointer px-6 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-sm rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-teal-500/20"
              >
                Next Question
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            ) : (
              <button className="py-3 px-6 bg-zinc-400  text-slate-950 font-bold text-sm rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-teal-500/20">
                Next Question
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default QuizCard;
