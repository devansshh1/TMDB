import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ReactPlayer from "react-player";
import { IoCloseOutline } from "react-icons/io5";

function Trailer() {
    const navigate = useNavigate();

    const ytVideo = useSelector((state) => state.movie.value?.videos);

    if (!ytVideo || !ytVideo.results || ytVideo.results.length === 0) {
        return (
            <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center text-white text-xl">
                No Trailer Available
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-10 right-10 text-5xl"
                >
                    <IoCloseOutline />
                </button>
            </div>
        );
    }

    const trailerKey =
        ytVideo.results.find(v => v.site === "YouTube" && v.type === "Trailer")?.key ||
        ytVideo.results.find(v => v.site === "YouTube" && v.type === "Teaser")?.key ||
        ytVideo.results[0]?.key;

    return (
        <div className="fixed inset-0 z-[200] bg-[rgba(0,0,0,0.9)] flex items-center justify-center">
            <button
                onClick={() => navigate(-1)}
                className="absolute top-10 right-10 text-5xl text-white hover:text-purple-500 z-[210]"
            >
                <IoCloseOutline />
            </button>

            <div className="w-[80%] h-[80%]">
                <ReactPlayer
                    url={`https://www.youtube.com/watch?v=${trailerKey}`}
                    controls
                    playing
                    width="100%"
                    height="100%"
                />
            </div>
        </div>
    );
}

export default Trailer;
