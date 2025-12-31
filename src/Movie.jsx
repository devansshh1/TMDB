import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Dropdown from './parts/Dropdown.jsx';
import Mainh from './parts/Mainh.jsx';
import axios from './parts/Axios.jsx';
import Cards from './parts/Cards.jsx';
import InfiniteScroll from 'react-infinite-scroll-component';

function Movie() {
    const nav = useNavigate();
    const [category, setcategory] = useState("now_playing");
   
    const [movie, setmovie] = useState([]);
    const [page, setpage] = useState(1);
    const [hasmore, sethasmore] = useState(true);

    const wall = async () => {
        try {
            const { data } = await axios.get(`/movie/${category}?page=${page}`);
            if (data.results.length > 0) {
                setmovie((prev) => [...prev, ...data.results]);
                setpage((prevPage) => prevPage + 1);
            } else {
                sethasmore(false);
            }
        } catch (err) {
            console.log(err);
        }
    };

    // Correctly reset state when filters change
    const refreshHandler = () => {
        setpage(1);
        setmovie([]);
    };

    // 1. Hook MUST be at top level
    useEffect(() => {
        refreshHandler();
    }, [category]);

    // 2. Second useEffect to trigger fetch AFTER state is cleared
    useEffect(() => {
        if (movie.length === 0 && page === 1) {
            wall();
        }
    }, [movie]);
    
return movie.length > 0 ? (
        <div className='w-full min-h-screen bg-zinc-800 overflow-x-hidden'>
            <div className='w-full flex items-center justify-between px-[3%] py-4'>
                <div className='flex items-center gap-2 text-white shrink-0'>
                    <FaArrowLeft onClick={() => nav(-1)} className="text-xl cursor-pointer hover:text-gray-400" />
                    <h1 className="text-2xl font-semibold">movie</h1>
                </div>

                <div className='w-[45%]'>
                    <Mainh />
                </div>
<div className='flex items-center gap-3 shrink-0'>
                    <Dropdown title="Category" options={["popular", "top_rated","upcoming" ,"now_playing"]} func={(e) => setcategory(e.target.value)} />
                </div>
              
            </div>

            <InfiniteScroll
                dataLength={movie.length}
                next={wall}
                hasMore={hasmore}
                loader={<h4 className='text-white text-center py-5'>Loading...</h4>}
            >
                <Cards data={movie} title="Movie" />
            </InfiniteScroll>
        </div>
    ) : (
        <div className='w-full h-screen bg-zinc-800 flex items-center justify-center'>
            <h1 className='text-white text-3xl'>Loading...</h1>
        </div>
    );
}
export default Movie;   
