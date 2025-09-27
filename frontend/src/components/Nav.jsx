import React from 'react'
import { GoHomeFill } from "react-icons/go";
import { GoSearch } from "react-icons/go";
import { RiVideoFill } from "react-icons/ri";
import { AiFillPlusSquare } from "react-icons/ai";
import dp  from "../assets/dp.png"
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Nav() {
  const navigate =useNavigate()
  const{userData} = useSelector(state=>state.user)
  return (
    <div className='w-[90%] lg:w-[40%] h-[60px] bg-black flex
    justify-around items-center fixed bottom-[20px] rounded-full 
    shadow-2xl shadow-[#000000] z-[100]'>
      
<div onClick={()=>navigate("/")}><GoHomeFill className='text-white cursor-pointer w-[25px] h-[25px]' /></div>
<div> <GoSearch className='text-white cursor-pointer w-[25px] h-[25px]'/></div>
<div onClick={()=>navigate("/upload")}> <AiFillPlusSquare className='text-white cursor-pointer w-[25px] h-[25px]'/></div>
<div><RiVideoFill className='text-white cursor-pointer w-[28px] h-[28px]'/> </div>
 <div className='w-[40px] h-[40px] border-black rounded-full
            cursor-pointer overflow-hidden' onClick={()=>
             navigate(`/profile/${userData.userName}`)} >
         <img src={userData.profileImage || dp} alt='' 
          className='w-full object-cover'/>
            </div>

    </div>
  )
}

export default Nav