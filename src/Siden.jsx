import React from 'react';
import { IoIosTv } from "react-icons/io";
import { FaHome } from "react-icons/fa";
import { FaFire } from "react-icons/fa";
import { RxMagicWand } from "react-icons/rx";
import { MdOutlineMovieCreation } from "react-icons/md";
import { LuTv } from "react-icons/lu";
import { IoPeople } from "react-icons/io5";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { IoIosContact } from "react-icons/io";
import { Link } from 'react-router-dom';


function siden(){
return(
    <div>
        <div className='flex items-center gap-2 ml-[3vw] mt-4'>
         <IoIosTv className='text-4xl text-violet-400'/>
        <h1 className="text-white text-4xl">SCSDB</h1>
        </div>
        <h1 className="text-white text-2xl mt-4 ml-[3vw] font-semi-bold">New Feeds</h1>
        <div className='category flex flex-col ml-[3vw] mt-3 text-white'>
            
              <Link to={'/trending'} className='flex justify-start items-center mb-2'>
            <FaFire className='ml-6 text-2xl ' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>Trending</h1>
              </Link>
            <Link to={'/popular'} className='flex justify-start items-center mb-2'>
            <RxMagicWand className='ml-6 text-2xl ' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>Popular</h1>
            </Link>
        
            <Link to={'/movie'} className='flex  items-center mb-2'>
            <MdOutlineMovieCreation className='ml-6 text-2xl ' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>Movies</h1>
            </Link>
                <Link to={'/tv'} className='flex justify-start items-center mb-2'>
            <LuTv className='ml-6 text-2xl ' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>TV Shows</h1>
            </Link>
                <Link to={'/people'} className='flex justify-start items-center mb-2'>
            <IoPeople className='ml-6 text-2xl ' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>People</h1>
            </Link>
            <div className='border-b-2 w-[90%] mt-2'/>   
        </div>
            <h1 className='text-white text-xl font-bold mt-4 ml-[3vw]'>Website Information</h1>
        <div className='categoryb flex flex-col ml-[4vw] mt-5 text-white'>
           <Link to={'/about'} className='flex  items-center mb-2'>
            <div className='flex  items-center mb-2'>
            <IoMdInformationCircleOutline className='text-xl' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>About SCSDB</h1>
            </div>
            </Link>
            <Link to={'/ContactUs'} className='flex  items-center mb-2'>
           <div className='flex items-center  mb-2'>
            <IoIosContact className='text-xl' />
            <h1 className='text-white text-lg mt-4 ml-[3vw] cursor-pointer hover:text-red-600 mb-[2vh]'>Contact Us</h1>
            </div>
            </Link>
      </div>

</div>
)
}
export default siden;