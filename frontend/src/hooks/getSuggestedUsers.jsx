import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setSuggestedUsers, setUserData } from "../redux/userSlice";
import axios from "axios";


function getSuggestedUsers(){
    const dispatch=useDispatch()
    const {userData}=useSelector(state=>state.user)
    useEffect(()=>{
        if (!userData) return;
        const fetchUser = async()=>{

        
        try {
            const result=await axios.get(`${serverUrl}/api/user/suggested`,{withCredentials:true})
            dispatch(setSuggestedUsers(result.data))
        } catch (error) {
            console.log(error)
        }
    }
    fetchUser()
    },[userData])
}

export default getSuggestedUsers