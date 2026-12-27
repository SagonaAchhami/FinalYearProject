
import { useState } from "react";

function Recommendations() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [degree, setDegree] = useState("");
  const [budget, setBudget] = useState("");
  const [sort, setSort] = useState("match");

  const inputStyle =
    "h-11 w-full rounded-lg border border-[#E5DED3] bg-white px-3 text-sm text-[#493A2D] outline-none focus:border-[#718044]";

  const handleSearch = () => {
    // Connect search filters to recommendation data later.
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-[#543416]">
          University Recommendations
        </h1>
        <p className="mt-2 text-sm text-[#796B5D]">
          Find universities that match your academic profile and study goals.
        </p>
      </div>

      <section className="rounded-2xl border border-[#E5DED3] bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold text-[#543416]">
          Find Your University
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <input
            className={inputStyle}
            placeholder="Search university, city or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className={inputStyle}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          >
            <option value="">All Countries</option>
            <option value="USA">USA</option>
            <option value="UK">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Germany">Germany</option>
            <option value="New Zealand">New Zealand</option>
          </select>

          <select
            className={inputStyle}
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
          >
            <option value="">All Degrees</option>
            <option value="Bachelor's">Bachelor's</option>
            <option value="Master's">Master's</option>
            <option value="PhD">PhD</option>
          </select>

          <select
            className={inputStyle}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          >
            <option value="">Any Tuition Budget</option>
            <option value="10000">Under $10,000</option>
            <option value="25000">Under $25,000</option>
            <option value="50000">Under $50,000</option>
          </select>

          <select
            className={inputStyle}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="match">Best Match</option>
            <option value="tuition">Lowest Tuition</option>
            <option value="name">University Name</option>
          </select>

          <button
            onClick={handleSearch}
            className="h-11 rounded-lg bg-[#543416] px-5 text-sm font-semibold text-white hover:bg-[#402710]"
          >
            Search Universities
          </button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#543416]">
            Recommended Universities
          </h2>
          <p className="mt-1 text-sm text-[#796B5D]">
            Universities matched to your study preferences.
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-[#E5DED3] bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-semibold text-[#543416]">
          No recommendations available yet
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#796B5D]">
          Complete your student profile to help us find universities that
          match your academic qualifications, budget and study preferences.
        </p>
      </section>

    </div>
  );
}

export default Recommendations;
