import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
import { Link } from "react-router-dom";
import axios from "./Axios.jsx";
import ima from "../noimg.webp";

function Mainh() {
  const [search, setsearch] = useState("");
  const [data, setdata] = useState([]);

  const getm = async () => {
    try {
      const { data } = await axios.get(`/search/multi?query=${search}`);
      setdata(data.results);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (search.length > 0) getm();
    else setdata([]);
  }, [search]);


  return (
    
    <div className="relative w-full z-[100]">
      {/* Input */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-zinc-600">
        <FaSearch className="text-zinc-400" />
        <input
          value={search}
          onChange={(e) => setsearch(e.target.value)}
          placeholder="search anything"
          className="w-full bg-transparent outline-none text-white"
        />
        {search && (
          <RxCross1
            onClick={() => setsearch("")}
            className="text-white cursor-pointer"
          />
        )}
      </div>

      {/* Results */}
      {search && (
        <div className="absolute top-full left-0 w-full max-h-[50vh] bg-zinc-800 overflow-y-auto">
          {data.map((i) => {
            const category = i.media_type; // ✅ INSIDE map

            // 🚫 skip people (no route exists)
            if (category === "person") return null;

            return (
              <Link
                key={i.id}
                to={`/${category}/details/${i.id}`}
                className="p-4 flex items-center gap-4 text-white hover:bg-zinc-700 border-b border-zinc-700"
              >
                <img
                  className="w-12 h-12 object-cover rounded"
                  src={
                    i.backdrop_path || i.poster_path || i.profile_path
                      ? `https://image.tmdb.org/t/p/w200/${
                          i.backdrop_path ||
                          i.poster_path ||
                          i.profile_path
                        }`
                      : ima
                  }
                  alt=""
                />
                <span>
                  {i.original_title || i.name || i.title || i.original_name}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Mainh;
