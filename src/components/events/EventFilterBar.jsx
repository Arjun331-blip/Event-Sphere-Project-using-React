import { useEventFilters } from "@/hooks/useEventFilters";
import api from "@/lib/axios";
import { memo, useEffect, useMemo, useState } from "react";

export const EventFilterBar = memo(() => {
  const { updateParams, searchParams, filters } = useEventFilters();
  const [categories, setCategories] = useState([]);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(true);
  function handleFormatChange(format) {
    updateParams({ format });
  }

  function handleEntry(entry) {
    updateParams({ isPaid: entry });
  }

  async function fetchCategories(){
    setIsCategoriesLoading(true);
    try{
        let {data} = await api.get(`api/categories`);
        setCategories(data);
    } catch(error) {}
    setIsCategoriesLoading(false)
  }

  const totalCategoryEvent = useMemo(() => {
    return categories.reduce((acc, currval) => {
    acc += currval.eventCount;
    return acc;
  }, 0);
  }, [categories])

  useEffect(() => {
    fetchCategories();
  }, []);

  let activeFormat = filters.format;
  let activeCategory = filters.category;
  return (
    <div className="space-y-4">
      {/* Top Search & Primary Filters Row */}
      <div className="bg-white rounded-2xl border border-[#EBE8DF] p-3 shadow-subtle flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-1">
          <span className="text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 text-xs">
            🔍
          </span>
          <form>
            <input
              type="text"
              name="search"
              placeholder="Search by topic, category, artist, city, or venue..."
              className="w-full pl-9 pr-9 py-2 text-sm rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:bg-white focus:border-[#E65100] focus:ring-2 focus:ring-[#E65100]/20 text-[#111] placeholder-stone-400 outline-none transition-all"
            />
          </form>
        </div>

        <div className="relative min-w-37.5">
          <span className="text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
            📍
          </span>
          <select
            name="city"
            className="w-full pl-8 pr-7 py-2 text-xs font-medium rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:border-[#E65100] outline-none text-stone-800 appearance-none cursor-pointer"
          >
            <option value="All">All Locations</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi NCR">Delhi NCR</option>
            <option value="Pune">Pune</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Jaipur">Jaipur</option>
          </select>
          <span className="text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
            ▼
          </span>
        </div>

        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-xl border transition-all cursor-pointer select-none bg-[#FAF9F5] border-[#DDD9CE] text-stone-700 hover:bg-stone-100"
          >
            <span>📅</span>
            <span>Filter by Date</span>
            <span className="text-stone-400 text-xs">▼</span>
          </button>
        </div>

        <div className="relative min-w-35">
          <select
            name="sort"
            className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-[#FAF9F5] border border-[#DDD9CE] focus:border-[#E65100] outline-none text-stone-800 appearance-none cursor-pointer"
          >
            <option value="startDate_asc">Earliest First</option>
            <option value="startDate_desc">Latest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="title_asc">Title: A – Z</option>
          </select>
          <span className="text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-xs">
            ▼
          </span>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-xl transition-colors shrink-0 cursor-pointer"
        >
          <span>🔄</span>
          <span>Reset</span>
        </button>
      </div>

      {/* Categories horizontal pill bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={()=>updateParams({category: ""})}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
            activeCategory === ""
              ? "bg-stone-800 text-white border-stone-800"
              : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
          }`}
        >
          <span>All Category</span>
          { !isCategoriesLoading && <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 ${
                activeCategory === ""
                  ? "bg-white/20 text-white"
                  : "bg-stone-100 text-stone-600"
              }`}>
            {totalCategoryEvent}
          </span>}
        </button>

        { isCategoriesLoading
          ? [...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-8 w-24 rounded-full bg-stone-200 animate-pulse shrink-0"
              />
            ))
          : (categories.map(({name, eventCount, _id, slug}) => {
            return <button
                      key={_id || slug}
                      onClick={()=> updateParams({category: name})}
                      type="button"
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                  activeCategory === name
                    ? "bg-stone-800 text-white border-stone-800"
                    : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
                }`}
                    >
                      <span>{name}</span>
                      <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-stone-100 text-stone-500 ${
                    activeCategory === name
                      ? "bg-white/20 text-white"
                      : "bg-stone-100 text-stone-600"
                  }`}>
                        {eventCount || 0}
                      </span>
                    </button>
          }))
        }

      </div>

      {/* Format & Pricing Pills */}
      <div className="flex items-center justify-between text-xs text-stone-500 flex-wrap gap-2 pt-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-stone-700">Format:</span>
          {["", "in-person", "online", "hybrid"].map((f, i) => {
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleFormatChange(f)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-medium capitalize transition-all cursor-pointer ${
                  activeFormat === f
                    ? "bg-stone-800 text-white border-stone-800"
                    : "bg-white text-stone-600 border-[#DDD9CE] hover:bg-stone-50"
                }`}
              >
                {f ? f : "All Formats"}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-semibold text-stone-700">Entry:</span>
          <button
            type="button"
            onClick={() => handleEntry("")}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              filters.isPaid === "" || null
                ? "bg-stone-800 text-white border-stone-800"
                : "bg-white border-[#DDD9CE] text-stone-600"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => handleEntry(false)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              filters.isPaid === false
                ? "bg-emerald-700 text-white border-emerald-700"
                : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
            }`}
          >
            Free
          </button>
          <button
            type="button"
            onClick={() => handleEntry(true)}
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
              filters.isPaid === true
                ? "bg-stone-800 text-white border-stone-800"
                : "bg-white border-[#DDD9CE] text-stone-600 hover:bg-stone-50"
            }`}
          >
            Paid
          </button>
        </div>
      </div>
    </div>
  );
}) 



