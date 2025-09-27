import { createSlice } from "@reduxjs/toolkit"
// import { suggestedUsers } from "../../../backend/controllers/user.controllers.js"

const loopSlice =createSlice({
    name:"loop",
    initialState:{
        loopData:[],
       
    },
    reducers:{
        setLoopData:(state,action)=>{
            state.loopData=action.payload
        },
        
    }

})

export const {setLoopData}=loopSlice.actions

export default loopSlice.reducer