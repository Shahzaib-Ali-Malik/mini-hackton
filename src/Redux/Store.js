import { configureStore } from "@reduxjs/toolkit"
import QuizCard from "../pages/QuizCard"
import QuizCardSlice from '../Redux/Features/QuizCardSlice'
import flashCardSlice from './Features/FlashCardSlice'
import theme from './Features/Theme'


export const myStore = configureStore({
    reducer:{
        quizCard : QuizCardSlice,
        flashCardSlc : flashCardSlice,
        theme : theme,
    }
})