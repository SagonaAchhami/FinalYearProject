
import { useState } from "react";


function ExploreUniversities() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [tuition, setTuition] = useState("");

  const handleSearch = () => {
    // University search will be connected later.
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="rounded-2xl border border-[#E5DED3] bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex h-11 flex-1 items-center gap-2 rounded-lg border border-[#D9D4CC] px-3">
           <svg
  className="h-4 w-4 shrink-0 text-[#796B5D]"
  fill="none"
  stroke="currentColor"
  viewBox="0 0 24 24"
>
  <circle cx="11" cy="11" r="7" strokeWidth="2" />
  <path d="m16 16 4 4" strokeWidth="2" />
</svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by university, city, or programme..."
              className="w-full bg-transparent text-sm text-[#493A2D] outline-none placeholder:text-[#92877C]"
            />
          </div>

          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="h-11 rounded-lg border border-[#D9D4CC] bg-white px-3 text-sm text-[#493A2D] outline-none"
          >
            <option value="">All Countries</option>
            <option value="USA">USA</option>
            <option value="UK">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Germany">Germany</option>
          </select>

          <select
            value={tuition}
            onChange={(e) => setTuition(e.target.value)}
            className="h-11 rounded-lg border border-[#D9D4CC] bg-white px-3 text-sm text-[#493A2D] outline-none"
          >
            <option value="">Any Tuition</option>
            <option value="low">Under $10,000</option>
            <option value="medium">$10,000 - $25,000</option>
            <option value="high">Above $25,000</option>
          </select>

          <button
            onClick={handleSearch}
            className="h-11 rounded-lg bg-[#543416] px-8 text-sm font-semibold text-white transition hover:bg-[#402710]"
          >
            Search
          </button>
        </div>
      </div>

      <p className="mt-6 text-sm text-[#493A2D]">
        Showing 0 university
      </p>
    </div>
  );
}

export default ExploreUniversities;
