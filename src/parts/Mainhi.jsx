import React from 'react';
import { Link } from 'react-router-dom';
import { SiVlcmediaplayer } from "react-icons/si";
import { HiSpeakerphone } from "react-icons/hi";

function Mainhi({data}) {
    
  return (
    <div 
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.7), rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url(https://image.tmdb.org/t/p/original/${data.backdrop_path || data.poster_path || data.profile_path})`,
        backgroundSize: "cover",
        backgroundPosition: "center 35%"
      }} 
      className="w-[75%] h-[50vh] absolute top-12"
    >
        <h1 className='text-white text-4xl mt-22 ml-40 '>{data.title || data.name || data.original_name}</h1>
    <p className='text-white ml-40 mt-4 w-[40%]'>{data.overview ? data.overview.slice(0, 200) : ''}
          {data.overview && data.overview.length > 200 ? <Link to={`/${data.media_type}/details/${data.id}`} className="text-blue-500" >...More</Link> : ''}</p>
   <div className='flex mt-1 items-center justify-start  '>
    <p className='ml-40 mt-4 text-white  flex items-center gap-2 '>
     < HiSpeakerphone />
{data.release_date|| data.first_air_date}
    </p>
    <p className='ml-20 mt-1  text-white  flex items-center text-lg gap-2 '>
    <SiVlcmediaplayer />
    {data.media_type}
    </p>
    </div>
    <Link className='bg-violet-400 text-white px-4 py-2 rounded-md ml-40 mt-4 inline-block'>Watch Trailer</Link>

    </div>
  );
}

export default Mainhi;