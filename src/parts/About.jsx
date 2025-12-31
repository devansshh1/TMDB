import React from 'react';
import { MdOutlineRoundaboutRight } from "react-icons/md";
const About = () => {
    return (
        <div className=' w-screen h-screen bg-zinc-900 '>
            <MdOutlineRoundaboutRight className='text-white text-6xl pt-5 ' />
      <div className='content pt-30 px-10 flex flex-col gap-8 items-center justify-center'>
        <p className='text-6xl text-white'>We are a movie application dedicated to providing the best movie experience.</p>
      </div>

        </div>
    )
}
export default About;