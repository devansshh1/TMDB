import React from "react";
import { Link } from "react-router-dom";

function Cards({ data, title }) {
  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-4">
      {data.map((item,idx) => {
      const rawCategory = item.media_type || title || "movie";

const category =
  rawCategory.toLowerCase() === "people"
    ? "person"
    : rawCategory.toLowerCase();

      return (
          <Link
            key={idx}
            to={`/${category}/details/${item.id}`}
             state={{ category: category.toLowerCase() }} 
            className="relative"
          >
            <div className="m-4 flex flex-col items-center">
              <img
                className="w-[30vw] h-[40vh] object-contain"
                src={`https://image.tmdb.org/t/p/original/${
                  item.backdrop_path ||
                  item.poster_path ||
                  item.profile_path
                }`}
                alt={item.title || item.name}
              />

              <h1 className="text-xl text-white">
                {item.title || item.name || item.original_name}
              </h1>
            </div>

            {item.vote_average && (
              <div>
                <h1 className="absolute right-[-2%] bottom-[20%] text-xl w-[10%] h-[10%] bg-yellow-600 rounded-full flex items-center justify-center">
                  {(item.vote_average * 10).toFixed()}
                </h1>
                <sup className="absolute top-[22%] left-[calc(32%+20px)]">%</sup>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export default Cards;
