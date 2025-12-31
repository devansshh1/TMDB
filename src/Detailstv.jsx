import React, { useEffect } from 'react';
import { useNavigate, useParams, Link, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { TvAction } from './Actions/TvAction.jsx';
import { removetv } from './Reducers/Tvslice.jsx';
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa';
import { FaWikipediaW } from "react-icons/fa6";
import Cards from './parts/Cards.jsx';
import Mainhb from './parts/Mainhb.jsx';
import Trailer from './parts/Trailer.jsx';



const Detailstv = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const nav = useNavigate();
    const { value } = useSelector((state) => state.tv);
    

    useEffect(() => {
        dispatch(TvAction(id));
        return () => {
            dispatch(removetv());
        };
    }, [id, dispatch]);

    return value ? (
        <div
            style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(https://image.tmdb.org/t/p/original/${value.detail.backdrop_path || value.detail.poster_path})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
            className="relative w-screen min-h-screen px-[5%] overflow-x-hidden  overflow-y-auto text-white"
        >
            {/* Part 1: Navigation */}
            <nav className="flex items-center w-full gap-10 py-10 text-xl h-[10vh]">
                <Link onClick={() => nav(-1)} className="hover:text-zinc-400">
                    <FaArrowLeft />
                </Link>
                <a target="_blank" rel="noreferrer" href={value.detail.homepage}>
                    <FaExternalLinkAlt />
                </a>
                <a target="_blank" rel="noreferrer" href={`https://en.wikipedia.org/wiki/${value.detail.title}`}>
                    <FaWikipediaW />
                </a>
                <a target="_blank" rel="noreferrer" href={`https://www.imdb.com/title/${value.detail.imdb_id}`} className="text-lg font-bold">
                    IMDb
                </a>
            </nav>

            {/* Main Content Wrapper */}
            <div className="flex w-full mt-5 gap-14">
                
                {/* Column 1: Poster and Watch Providers */}
                <div className="w-[20%] shrink-0">
                    <img
                        className="shadow-[20px_20px_50px_rgba(0,0,0,0.5)] h-[45vh] w-full object-cover rounded-lg"
                        src={`https://image.tmdb.org/t/p/original/${value.detail.poster_path || value.detail.backdrop_path}`}
                        alt={value.detail.title}
                    />

                    {/* Watch Providers Section */}
                    <div className="flex flex-col mt-8 gap-y-6">
                        {/* Buy Options */}
                        <div className="flex items-center gap-x-5">
                            <h1 className="text-sm font-semibold w-12 text-zinc-300">Buy</h1>
                            <div className="flex flex-wrap gap-3">
                                {value.watchprovider?.buy ? (
                                    value.watchprovider.buy.map((v, k) => (
                                        <img key={k} title={v.provider_name} className="w-[35px] h-[35px] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${v.logo_path}`} alt="" />
                                    ))
                                ) : (
                                    <h1 className="text-xs text-zinc-500">N/A</h1>
                                )}
                            </div>
                        </div>

                        {/* Rent Options */}
                        <div className="flex items-center gap-x-5">
                            <h1 className="text-sm font-semibold w-12 text-zinc-300">Rent</h1>
                            <div className="flex flex-wrap gap-3">
                                {value.watchprovider?.rent ? (
                                    value.watchprovider.rent.map((v, k) => (
                                        <img key={k} title={v.provider_name} className="w-[35px] h-[35px] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${v.logo_path}`} alt="" />
                                    ))
                                ) : (
                                    <h1 className="text-xs text-zinc-500">N/A</h1>
                                )}
                            </div>
                        </div>

                        {/* Flatrate / Platforms */}
                        <div className="flex items-center gap-x-5">
                            <h1 className="text-sm font-semibold w-12 text-zinc-300">Stream</h1>
                            <div className="flex flex-wrap gap-3">
                                {value.watchprovider?.flatrate ? (
                                    value.watchprovider.flatrate.map((v, k) => (
                                        <img key={k} title={v.provider_name} className="w-[35px] h-[35px] object-cover rounded-md" src={`https://image.tmdb.org/t/p/original/${v.logo_path}`} alt="" />
                                    ))
                                ) : (
                                    <h1 className="text-xs text-zinc-500">N/A</h1>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Column 2: tv Details */}
                <div className="w-[70%]">
                    {/* Title and Release Year */}
                    <h1 className="flex items-start  text-6xl font-black gap-x-1">
                        {value.detail.title || value.detail.name || value.detail.original_name}
                        <small className="text-2xl mt-10 font-semibold text-zinc-400">
                           ({value.detail.first_air_date?.split("-")[0] || "0000"})
                        </small>
                    </h1>

                    {/* Meta Row: Score, Date, Genres, Runtime */}
                    <div className="flex items-center mt-5 mb-8 gap-x-6">
                        {value.detail.vote_average && (
                            <div className="flex items-center gap-x-3">
                                <span className="flex items-center justify-center w-12 h-12 text-lg font-bold bg-yellow-600 rounded-full">
                                    {(value.detail.vote_average * 10).toFixed()}%
                                </span>
                                <h1 className="text-sm font-semibold leading-tight">User <br /> Score</h1>
                            </div>
                        )}
                        <h1 className="text-lg">{value.detail.first_air_date}</h1>
                        <h1 className="flex gap-x-2">
                            {value.detail.genres.map((g, i) => (
                                <span key={i}>{g.name}{i < value.detail.genres.length - 1 ? "," : ""}</span>
                            ))}
                        </h1>
                        <h1 className="text-lg">{value.detail.runtime} min</h1>
                    </div>

                    {/* Tagline and Overview */}
                    <h1 className="text-xl italic font-medium text-zinc-300">{value.detail.tagline}</h1>
                    
                    <div className="mt-5 mb-10">
                        <h1 className="mb-2 text-2xl font-bold">Overview</h1>
                        <p className="text-lg leading-relaxed">{value.detail.overview}</p>
                    </div>

                    {/* Link to Trailer / Recommendations Placeholder */}
                    <Link 
                        className="px-8 py-4 text-lg font-bold bg-purple-700 rounded-lg hover:bg-purple-800 transition-colors"
                        to={`/tv/details/${id}/trailer`}
                    >
                        ▶ Watch Trailer
                    </Link>
                </div>
               


            </div>
           
<hr className="w-[80%] mx-[10%] -mx-[5%] mt-10 mb-5  h-[1px] bg-zinc-500 " />
            {/* Recommendations / Similar tvs Section */}
           <h1 className="text-3xl font-bold mb-5">Seasons</h1>
           <div className=' flex gap-x-10 mb-15 h-[40vh] overflow-x-auto '>
           
           {value.detail.seasons.length>0 ?(
           
            value.detail.seasons.map((season, index) =>(
                 <Link to={`/tv/details/${id}/season/${season.season_number}`} key={index} className='shrink-0'> 
           <img
                        className="  w-[10vw]  rounded-lg"
                        src={`https://image.tmdb.org/t/p/original/${season.poster_path || season.backdrop_path||season.profile_path}`}
                        alt={value.detail.title}
                                    />
                                    </Link>
                                    ))):"No Seasons Available"}
              
              </div>
              
            <h1 className="text-3xl font-bold mb-5">You May Also Like</h1>
            {value.recommendations.length > 0 || value.similar.length > 0 ?( 
            <div >
                <Mainhb  data={value.recommendations.length>0?value.recommendations:value.similar} mt='mt-10' />
        </div>) : (
          <h1 className="text-xl text-zinc-400">No Recommendations Available</h1>
          )}
          <Outlet />;
        </div>

    ) : (
        <div className="flex items-center justify-center w-full h-screen text-3xl font-bold bg-zinc-900 text-zinc-400">
            Loading...
       
        </div>

);

};

export default Detailstv;