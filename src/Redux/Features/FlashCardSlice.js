import { createSlice } from "@reduxjs/toolkit";
import { nextQuestion } from "./QuizCardSlice";


const initialState = {
    questions: [
  {
    "id": "q1",
    "category": "React & Redux",
    "question": "Which hook is used to select data from the Redux store in a React component?",
    "options": [
      "useDispatch",
      "useSelector",
      "useState",
      "useStore"
    ],
    "correctAnswerIndex": 1
  },
  {
    "id": "q2",
    "category": "React & Redux",
    "question": "What does Redux Toolkit's createSlice automatically generate for you?",
    "options": [
      "Components and CSS",
      "Database schemas",
      "Action creators and action types",
      "API endpoints"
    ],
    "correctAnswerIndex": 2
  },
  {
    "id": "q3",
    "category": "React & Redux",
    "question": "Which library does Redux Toolkit use under the hood to allow writing 'mutable' state logic in reducers?",
    "options": [
      "Axios",
      "Immer",
      "Lodash",
      "RxJS"
    ],
    "correctAnswerIndex": 1
  },
  {
    "id": "q4",
    "category": "React & Redux",
    "question": "Which hook is used to send/dispatch actions to the Redux store?",
    "options": [
      "useDispatch",
      "useSelector",
      "useReducer",
      "useAction"
    ],
    "correctAnswerIndex": 0
  },
  {
    "id": "q5",
    "category": "React & Redux",
    "question": "Which Hook handles side effects in a functional component, such as data fetching or DOM updates?",
    "options": [
      "useState",
      "useContext",
      "useEffect",
      "useCallback"
    ],
    "correctAnswerIndex": 2
  },
  {
    "id": "q6",
    "category": "React & Redux",
    "question": "What is the primary purpose of a Redux reducer function?",
    "options": [
      "Fetch data from a server",
      "Calculate the next state based on current state and an action",
      "Render React components to the DOM",
      "Handle routing between pages"
    ],
    "correctAnswerIndex": 1
  },
  {
    "id": "q7",
    "category": "React & Redux",
    "question": "In Redux, what is an 'Action'?",
    "options": [
      "A JavaScript object describing what happened",
      "A CSS animation rule",
      "A built-in React hook",
      "A backend database query"
    ],
    "correctAnswerIndex": 0
  },
  {
    "id": "q8",
    "category": "React & Redux",
    "question": "Which function in Redux Toolkit is used to configure and combine reducers into a store?",
    "options": [
      "createStore",
      "configureStore",
      "buildStore",
      "combineSlices"
    ],
    "correctAnswerIndex": 1
  },
  {
    "id": "q9",
    "category": "React & Redux",
    "question": "What is a 'Pure Function' in JavaScript?",
    "options": [
      "A function that always returns true",
      "A function that produces the same output for the same input without side effects",
      "A function without any parameters",
      "An asynchronous function using async/await"
    ],
    "correctAnswerIndex": 1
  },
  {
    "id": "q10",
    "category": "React & Redux",
    "question": "Which component from react-redux makes the Redux store available to your React app tree?",
    "options": [
      "<StoreProvider>",
      "<ReduxRoot>",
      "<Provider>",
      "<Context>"
    ],
    "correctAnswerIndex": 2
  }
],
currentQuestionIndex: 0,
  selectedAnswer: null,
  isFlipped : true
}

const flashCardSlice = createSlice({
    name : 'flashCardSlc',
    initialState,
    reducers:{
        nextQ :(state)=> {
            const currentQ = state.questions[state.currentQuestionIndex];
      
      // Calculate score if selected answer matches correct answer

      // Increment question index & reset active selection
      if (state.currentQuestionIndex < state.questions.length) {
        state.currentQuestionIndex += 1;
        state.selectedOption = null;
      }
      if(state.currentQuestionIndex >= state.questions.length){
         state.currentQuestionIndex = 0;
        state.selectedOption = null;
      }
        },

        prevQuestion : (state)=>{
            const currentQ = state.questions[state.currentQuestionIndex];
        if (state.currentQuestionIndex > 0 ) {
        state.currentQuestionIndex -= 1;
        state.selectedOption = null;
      }
        },
        changing : (state,action)=>{
            state.isFlipped = action.payload
        }

    }
})

export const {nextQ,prevQuestion,changing} = flashCardSlice.actions;
export default flashCardSlice.reducer