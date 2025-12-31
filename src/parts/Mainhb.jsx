import React from "react";
import { Link } from "react-router-dom";

function Mainhb({ data, title, mt = "mt-75" }) {


    return (
    <div className={`flex overflow-x-auto gap-10 px-5 ${mt} pb-10`}>
      {Array.isArray(data) && data.map((i,ind) => {
        // 🔑 SAFE category resolution
         const rawCategory = i.media_type || title || "movie";

const category = i.media_type === "tv" ? "tv" : "movie";


        


        return (
          <Link
            key={ind}
            to={`/${category}/details/${i.id}`}
            className="bg-zinc-800 min-w-[260px] h-fit rounded-lg hover:scale-105 transition-all duration-300 cursor-pointer shadow-2xl overflow-hidden"
          >
            {(i.backdrop_path || i.poster_path || i.profile_path) ? (
              <div className="w-full h-[140px]">
                <img
                  className="w-full h-full object-cover"
                  src={`https://image.tmdb.org/t/p/original/${
                    i.backdrop_path || i.poster_path || i.profile_path
                  }`}
                  alt={i.title || i.name}
                />
              </div>
            ) : (
              <h1 className="text-2xl text-white p-4">
                No Image Available
              </h1>
            )}

            {/* Text Content */}
            <div className="p-4">
              <h2 className="text-white text-sm font-bold line-clamp-1">
                {i.title || i.name || i.original_name}
              </h2>

              <p className="text-zinc-400 text-[11px] mt-1 leading-tight">
                {i.overview
                  ? `${i.overview.split(" ").slice(0, 15).join(" ")}${
                      i.overview.split(" ").length > 15 ? " ..." : ""
                    }`
                  : "No description available for this title."}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default Mainhb;
