import { createSlice } from "@reduxjs/toolkit"
// import { suggestedUsers } from "../../../backend/controllers/user.controllers.js"

const postSlice =createSlice({
    name:"post",
    initialState:{
        postData:[],
       
    },
    reducers:{
        setPostData:(state,action)=>{
            state.postData=action.payload
        },
        
    }

})

export const {setPostData}=postSlice.actions

export default postSlice.reducer