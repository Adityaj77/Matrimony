import React from "react";
import SearchFilters from "./SearchFilters";

const SearchProfiles = () => {
  return (
    <section className="bg-[#f7f7f7] min-h-screen py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-6 sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-black">
            Search <span className="text-orange-500">Profiles</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm sm:text-base">
            Find Your Perfect Life Partner
          </p>
        </div>

        {/* Search by ID */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
          <input
            type="text"
            placeholder="Enter your profile ID"
            className="flex-1 border border-gray-300 rounded-md py-3 px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button className="bg-orange-500 text-white font-semibold rounded-md px-6 py-3 w-full sm:w-auto hover:bg-orange-600 transition">
            Search by ID
          </button>
        </div>

        {/* Search Filters Component */}
        <SearchFilters />
      </div>
    </section>
  );
};

export default SearchProfiles;