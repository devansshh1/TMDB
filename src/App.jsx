import React, { useEffect } from 'react';
import Siden from './Siden.jsx';
import Mainh from './parts/Mainh.jsx';
import Mainhi from './parts/Mainhi.jsx';
import { useState } from 'react';
import axios from './parts/Axios.jsx';
import Mainhb from './parts/Mainhb.jsx';
import loading from './parts/Loading.jsx';
import Dropdown from './parts/Dropdown.jsx';

function App(){
  const [wallpaper,setwallpaper]=useState("");
  const[mbelow,setmbelow]=useState("");
  const[search,setsearch]=useState("ALL");
  const wall=async()=>{
    try{
    const {data}=await axios.get(`trending/all/day`);
    console.log(data);
 let val=Math.floor(Math.random()*data.results.length);
    setwallpaper(data.results[val]);

  }
    catch(err){
        console.log(err);
    }

  }
    
  const mainhbelow=async()=>{
  
try{
    const {data}=await axios.get(`trending/${search.toLowerCase()}/day`);
    setmbelow(data.results);

  }
    catch(err){
        console.log(err);
    }

  }
useEffect(()=>{
   !wallpaper && wall();
     mainhbelow();
  },[search])

return wallpaper && mbelow ?(
 <div className="w-full h-screen flex overflow-y-hidden" >
  <div className='w-[25%] h-full bg-zinc-700 border-r-2 border-zinc-200'>
    <Siden/>
    
  </div>
   
    
  <div className='w-[75%] h-full bg-zinc-700  '>
    <Mainh/>
    <Mainhi data={wallpaper}/>
    <div className=' w-full  px-10 pt-20 pb-1'>
    {/* Trending Title */}
    <h1 className='absolute top-100  text-white text-3xl font-bold z-10'>
        Trending
    </h1>
    
    {/* Category Dropdown */}
    <Dropdown 
        title="Select Category" 
        options={["Movie", "TV", "All"]} 
        func={(e) => setsearch(e.target.value)} 
        className="z-10 relative top-70 left-[85%]" // Removed mt-19 here
    />
</div>
    <Mainhb data={mbelow} title={search.toLowerCase()} />
  </div>


 </div>
):<loading/>

}
export default App;
