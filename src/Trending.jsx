import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Dropdown from './parts/Dropdown.jsx';
import Mainh from './parts/Mainh.jsx';
import axios from './parts/Axios.jsx';
import Cards from './parts/Cards.jsx';
import InfiniteScroll from 'react-infinite-scroll-component';

function Trending() {
    const nav = useNavigate();
    const [category, setcategory] = useState("all");
    const [duration, setduration] = useState("day");
    const [trend, settrend] = useState([]);
    const [page, setpage] = useState(1);
    const [hasmore, sethasmore] = useState(true);

    const wall = async () => {
        try {
            const { data } = await axios.get(`trending/${category}/${duration}?page=${page}`);
            if (data.results.length > 0) {
                settrend((prev) => [...prev, ...data.results]);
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
        settrend([]);
    };

    // 1. Hook MUST be at top level
    useEffect(() => {
        refreshHandler();
    }, [category, duration]);

    // 2. Second useEffect to trigger fetch AFTER state is cleared
    useEffect(() => {
        if (trend.length === 0 && page === 1) {
            wall();
        }
    }, [trend]);

    return trend.length > 0 ? (
        <div className='w-full min-h-screen bg-zinc-800 overflow-x-hidden'>
            <div className='w-full flex items-center justify-between px-[3%] py-4'>
                <div className='flex items-center gap-2 text-white shrink-0'>
                    <FaArrowLeft onClick={() => nav(-1)} className="text-xl cursor-pointer hover:text-gray-400" />
                    <h1 className="text-2xl font-semibold">Trending</h1>
                </div>

                <div className='w-[45%]'>
                    <Mainh />
                </div>

                <div className='flex items-center gap-3 shrink-0'>
                    <Dropdown title="Category" options={["Movie", "TV", "All"]} func={(e) => setcategory(e.target.value)} />
                    <Dropdown title="Duration" options={["Day", "Week"]} func={(e) => setduration(e.target.value)} />
                </div>
            </div>

            <InfiniteScroll
                dataLength={trend.length}
                next={wall}
                hasMore={hasmore}
                loader={<h4 className='text-white text-center py-5'>Loading...</h4>}
            >
                <Cards data={trend} title="Trending" />
            </InfiniteScroll>
        </div>
    ) : (
        <div className='w-full h-screen bg-zinc-800 flex items-center justify-center'>
            <h1 className='text-white text-3xl'>Loading...</h1>
        </div>
    );
}

export default Trending;