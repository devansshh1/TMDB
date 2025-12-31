import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Dropdown from './parts/Dropdown.jsx';
import Mainh from './parts/Mainh.jsx';
import axios from './parts/Axios.jsx';
import Cards from './parts/Cards.jsx';
import InfiniteScroll from 'react-infinite-scroll-component';

function People() {
    const nav = useNavigate();
    const [category, setcategory] = useState("person");
    const [people, setpeople] = useState([]);
    const [page, setpage] = useState(1);
    const [hasmore, sethasmore] = useState(true);

    const wall = async () => {
        try {
            const { data } = await axios.get(`${category}/popular?page=${page}`);
            if (data.results.length > 0) {
                setpeople((prev) => [...prev, ...data.results]);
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
        setpeople([]);
    };

    // 1. Hook MUST be at top level
    useEffect(() => {
        refreshHandler();
    }, [category]);

    // 2. Second useEffect to trigger fetch AFTER state is cleared
    useEffect(() => {
        if (people.length === 0 && page === 1) {
            wall();
        }
    }, [people]);

console.log(people);

    return people.length > 0 ? (
        <div className='w-full min-h-screen bg-zinc-800 overflow-x-hidden'>
            <div className='w-full flex items-center justify-between px-[3%] py-4'>
                <div className='flex items-center gap-2 text-white shrink-0'>
                    <FaArrowLeft onClick={() => nav(-1)} className="text-xl cursor-pointer hover:text-gray-400" />
                    <h1 className="text-2xl font-semibold">people</h1>
                </div>

                <div className='w-[45%]'>
                    <Mainh />
                </div>

             
            </div>

            <InfiniteScroll
                dataLength={people.length}
                next={wall}
                hasMore={hasmore}
                loader={<h4 className='text-white text-center py-5'>Loading...</h4>}
            >
                <Cards data={people} title="person" />
            </InfiniteScroll>
        </div>
    ) : (
        <div className='w-full h-screen bg-zinc-800 flex items-center justify-center'>
            <h1 className='text-white text-3xl'>Loading...</h1>
        </div>
    );
}

export default People;