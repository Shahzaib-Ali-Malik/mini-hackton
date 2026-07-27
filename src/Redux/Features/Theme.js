import { createSlice } from "@reduxjs/toolkit";

const initialState = {
        value : false,
        navigate : false
    }
const theme = createSlice({
    name : 'theme',
    initialState,
    reducers:{
        themeChange : (state,action)=>{
            state.value = action.payload
        },
        change : (state,action)=>{
            state.navigate = action.payload
        }
    }
})

export const {themeChange,change} = theme.actions
export default theme.reducer