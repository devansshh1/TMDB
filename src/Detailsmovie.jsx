import React, { useEffect } from "react";
import { useNavigate, useParams, Link, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { MovieAction } from "./Actions/movieAction.jsx";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import { FaWikipediaW } from "react-icons/fa6";
import { removepeople } from "./Reducers/Peopleslice.jsx";
import { removemovie } from "./Reducers/Movieslice.jsx";
import Mainhb from "./parts/Mainhb.jsx";

const Detailsmovie = () => {
  const { id } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const { value } = useSelector((state) => state.movie);

const category =(location.state?.category ?? (window.location.pathname.includes("/tv") ? "tv" : "movie"))
  .toLowerCase();

  // ✅ fetch details
   useEffect(() => {
          dispatch(MovieAction(id,category));
          return () => {
              dispatch(removemovie());
          };
      }, [id, category, dispatch]);

  // ⛑️ async safety
  if (!value) {
    return (
      <div className="flex items-center justify-center w-full h-screen text-3xl font-bold bg-zinc-900 text-zinc-400">
        Loading...
      </div>
    );
  }

  // ✅ Movie + TV compatible fields
  const title =
    value.detail.title ||
    value.detail.name ||
    value.detail.original_name;

  const date =
    value.detail.release_date ||
    value.detail.first_air_date;

  const runtime =
    value.detail.runtime ??
    value.detail.episode_run_time?.[0] ??
    "N/A";

  return (
    <div
      style={{
        backgroundImage: `linear-gradient(
          rgba(0,0,0,0.6),
          rgba(0,0,0,0.7),
          rgba(0,0,0,0.9)
        ), url(https://image.tmdb.org/t/p/original/${
          value.detail.backdrop_path || value.detail.poster_path
        })`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="relative w-screen min-h-screen px-[5%] overflow-x-hidden overflow-y-auto text-white"
    >
      {/* 🔹 NAV */}
      <nav className="flex items-center w-full gap-10 py-10 text-xl h-[10vh]">
        <Link onClick={() => nav(-1)} className="hover:text-zinc-400">
          <FaArrowLeft />
        </Link>

       
      </nav>

      {/* 🔹 CONTENT */}
      <div className="flex w-full mt-5 gap-14">
        {/* POSTER */}
        <div className="w-[20%] shrink-0">
          <img
            className="shadow-[20px_20px_50px_rgba(0,0,0,0.5)] h-[45vh] w-full object-cover rounded-lg"
            src={`https://image.tmdb.org/t/p/original/${
              value.detail.poster_path || value.detail.backdrop_path
            }`}
            alt={title}
          />
          <div className="flex items-center justify-between px-2 text-xl text-zinc-300 pt-5">
    
    {value.detail.homepage && (
      <a
        href={value.detail.homepage}
        target="_blank"
        rel="noreferrer"
        className="hover:text-white transition"
        title="Official Website"
      >
        <FaExternalLinkAlt className="text-xl" />
      </a>
    )}

    <a
      href={`https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`}
      target="_blank"
      rel="noreferrer"
      className="hover:text-white transition"
      title="Wikipedia"
    >
      <FaWikipediaW className="text-xl"/>
    </a>

    {value.detail.imdb_id && (
      <a
        href={`https://www.imdb.com/title/${value.detail.imdb_id}`}
        target="_blank"
        rel="noreferrer"
        className="text-sm font-bold hover:text-yellow-400 transition text-xl "
      >
        IMDb
      </a>
    )}
  </div>
        </div>

        {/* DETAILS */}
        <div className="w-[70%]">
          <h1 className="flex items-start text-6xl font-black gap-x-2">
            {title}
            <small className="text-2xl mt-10 font-semibold text-zinc-400">
              ({date?.split("-")[0]})
            </small>
          </h1>

          <p className="text-lg mt-2">{date}</p>

          <div className="flex items-center mt-5 mb-8 gap-x-6">
            {value.detail.vote_average && (
              <div className="flex items-center gap-x-3">
                <span className="flex items-center justify-center w-12 h-12 text-lg font-bold bg-yellow-600 rounded-full">
                  {(value.detail.vote_average * 10).toFixed()}%
                </span>
                <h1 className="text-sm font-semibold leading-tight">
                  User <br /> Score
                </h1>
              </div>
            )}

            <h1 className="flex gap-x-2">
              {value.detail.genres.map((g, i) => (
                <span key={i}>
                  {g.name}
                  {i < value.detail.genres.length - 1 ? "," : ""}
                </span>
              ))}
            </h1>

            <h1 className="text-lg">{runtime} min</h1>
          </div>

          <h1 className="text-xl italic font-medium text-zinc-300">
            {value.detail.tagline}
          </h1>

          <div className="mt-5 mb-10">
            <h1 className="mb-2 text-2xl font-bold">Overview</h1>
            <p className="text-lg leading-relaxed">
              {value.detail.overview}
            </p>
          </div>

          <Link
            className="px-8 py-4 text-lg font-bold bg-purple-700 rounded-lg hover:bg-purple-800 transition-colors"
            to={`/${category}/details/${id}/trailer`}
          >
            ▶ Watch Trailer
          </Link>
        </div>
      </div>

      <hr className="w-[80%] mx-[10%] mt-10 mb-5 h-[1px] bg-zinc-500" />

      {/* 🔹 RECOMMENDATIONS */}
      <h1 className="text-3xl font-bold mb-5">You May Also Like</h1>

      {value.recommendations.length > 0 || value.similar.length > 0 ? (
        <Mainhb 
          data={
            value.recommendations.length > 0
              ? value.recommendations
              : value.similar
          }
          mt="mt-10" title="movie"
        />
      ) : (
        <h1 className="text-xl text-zinc-400">
          No Recommendations Available
        </h1>
      )}

      <Outlet />
    </div>
  );
};

export default Detailsmovie;
