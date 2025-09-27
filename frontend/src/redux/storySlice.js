import { createSlice } from "@reduxjs/toolkit"
// import { suggestedUsers } from "../../../backend/controllers/user.controllers.js"

const storySlice =createSlice({
    name:"story",
    initialState:{
        storyData:[],
       
    },
    reducers:{
        setStoryData:(state,action)=>{
            state.storyData=action.payload
        },
        
    }

})

export const {setStoryData}=storySlice.actions

export default storySlice.reducer