// import { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { serverUrl } from "../App";
// import { setUserData } from "../redux/userSlice";
// import axios from "axios";


// function getCurrentUser(){
//     const dispatch=useDispatch()
//     useEffect(()=>{
//         const fetchUser = async()=>{

        
//         try {
//             const result=await axios.get(`${serverUrl}/api/user/current`,{withCredentials:true})
//             dispatch(setUserData(result.data))
//         } catch (error) {
//             console.log(error)
//         }
//     }
//     fetchUser()
//     },[dispatch])
// }

// export default getCurrentUser

// src/hooks/useGetCurrentUser.jsx
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { serverUrl } from "../App";
import { setFollowing, setUserData } from "../redux/userSlice";
import axios from "axios";

function getCurrentUser() {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await axios.get(
                    `${serverUrl}/api/user/current`,
                    { withCredentials: true }
                );
                dispatch(setUserData(result.data));
                dispatch(setFollowing(result.data.following))
            } catch (error) {
                console.error("Error fetching current user:", error);
            }
        };

        fetchUser();
    }, [dispatch]);
}

export default getCurrentUser;
