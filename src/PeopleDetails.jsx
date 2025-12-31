import React, { useEffect } from "react";
import { useNavigate, useParams, Link, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { PeopleAction } from "./Actions/PeopleAction.jsx";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import { FaWikipediaW } from "react-icons/fa6";
import { removepeople } from "./Reducers/Peopleslice.jsx";
import Mainhb from "./parts/Mainhb.jsx";
import { FaInstagram, FaTwitter } from "react-icons/fa";



const PeopleDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();
  const nav = useNavigate();

  const { value } = useSelector((state) => state.people);

const category =(location.state?.category ?? (window.location.pathname.includes("/tv") ? "tv" : "movie"))
  .toLowerCase();


  // ✅ fetch details
   useEffect(() => {
          dispatch(PeopleAction(id,category));
          return () => {
              dispatch(removepeople());
          };
      }, [id, category, dispatch]);
if (!value || !value.detail) {
    return (
      <div className="flex items-center justify-center w-full h-screen text-3xl font-bold bg-zinc-900 text-zinc-400">
        Loading...
      </div>
    );
  }
 
  
  const title =
    value.detail.name ||
    value.detail.original_name;

 
  return value ? (
    <div
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.6),
          rgba(0,0,0,0.7),
          rgba(0,0,0,0.9)
        ), url(https://image.tmdb.org/t/p/original/${
          value.detail.profile_path 
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="relative w-screen min-h-screen px-[5%] overflow-x-visible overflow-y-auto text-white"
    >
        {/* Part 1: Navigation */}
        <nav className="flex items-center w-full gap-10 py-5 text-xl h-[10vh]">
                <Link onClick={() => nav(-1)} className="hover:text-zinc-400">
                  <FaArrowLeft />
                </Link>
        </nav>
        <div className="w-screen flex mb-50 overflow-y-auto overflow-x-visible mr-[20vw]">
        
            <div className="w-[30%]  flex flex-col ">
<div>
<img
            className="shadow-[20px_20px_50px_rgba(0,0,0,0.5)] h-[40vh] w-[30vw] object-cover rounded-lg mr-[30vw] "
            src={`https://image.tmdb.org/t/p/original/${
              value.detail.profile_path 
            }`}
            alt={title}
      /></div>
        
        <div className="flex  gap-5  mt-2 text-2xl">
       {value.externalid.instagram_id ? 
        <a className="text-2xl ml-2"
          target="_blank"
          href={`https://www.instagram.com/${value.externalid.instagram_id}`}
        >
          <FaInstagram />
        </a>:"No Instagram"}

         {value.externalid.twitter_id ?
        <a className="text-2xl"
          target="_blank"
          href={`https://twitter.com/${value.externalid.twitter_id}`}
        >
          <FaTwitter />
        </a>:"No Twitter"}

            </div>
<div className="mt-6 text-sm text-zinc-300 space-y-4">

  <h2 className="text-lg font-semibold text-white">
    Person Info
  </h2>

  {/* Known For */}
  <div>
    <p className="text-zinc-400">Known For</p>
    <p className="font-medium text-white">
      {value.detail.known_for_department || "—"}
    </p>
  </div>

  {/* Gender */}
  <div>
    <p className="text-zinc-400">Gender</p>
    <p className="font-medium text-white">
      {value.detail.gender === 1
        ? "Female"
        : value.detail.gender === 2
        ? "Male"
        : "Not specified"}
    </p>
  </div>

  {/* Birthday */}
  <div>
    <p className="text-zinc-400">Birthday</p>
    <p className="font-medium text-white">
      {value.detail.birthday || "—"}
    </p>
  </div>

  {/* Deathday */}
  <div>
    <p className="text-zinc-400">Deathday</p>
    <p className="font-medium text-white">
      {value.detail.deathday || "Still Alive"}
    </p>
  </div>

  {/* Place of Birth */}
  <div>
    <p className="text-zinc-400">Place of Birth</p>
    <p className="font-medium text-white">
      {value.detail.place_of_birth || "—"}
    </p>
  </div>

  {/* Also Known As */}
  {value.detail.also_known_as?.length > 0 && (
    <div>
      <p className="text-zinc-400">Also Known As</p>
      <ul className="list-disc list-inside space-y-1">
        {value.detail.also_known_as.map((name, i) => (
          <li key={i} className="text-white">
            {name}
          </li>
        ))}
      </ul>
    </div>
  )}

</div>

            </div>
            

            <div className="w-[70%]    ">
<p className="text-6xl text-white font-semibold ml-7">{value.detail.name || value.detail.original_name}</p>
           <p className="text-lg ml-7 mt-5">Biography</p>
           {value.detail.biography ?
           <p className="text-md ml-7 w-[90%] mt-2 text-zinc-300">{value.detail.biography}</p>
           :<p className="text-md ml-7 mt-2 text-zinc-300">No biography available for this person.</p>}
           <div > 
                      <p className="ml-7 mt-4">Known For</p>
              <Mainhb className="mb-[30vh]" data={value.combinedCredits.cast?value.combinedCredits.cast:[]} mt="mt-10" />
            </div>

<div className="w-[60vw] mt-10 h-[50vh] overflow-x-hidden shadow-2xl shadow-white overflow-y-auto border-2 border-zinc-400">
   {value.combinedCredits?.cast?.length > 0 ? (
  value.combinedCredits.cast.map((c, i) => (
    <li 
      key={i} 
      className="hover:text-white p-5 rounded hover:bg-[#19191d] duration-300 cursor-pointer"
    >
      <Link to={`/${c.media_type}/details/${c.id}`}>
        <span>{c.name || c.title || c.original_name || c.original_title}</span>
        <span className="block">{c.character}</span>
      </Link>
    </li>
  ))
) : (
  <p className="ml-7 mt-4 text-zinc-400">No credits available.</p>
)}
 
</div>
           </div>
 
        </div>
        
</div>
  ):<h1 className="flex items-center justify-center w-full h-screen text-3xl font-bold bg-zinc-900 text-zinc-400">Loading...</h1>;
};
export default PeopleDetails;