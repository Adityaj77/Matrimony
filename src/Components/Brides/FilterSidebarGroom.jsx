import React, { useState } from "react";
import { FaFilter, FaUndo } from "react-icons/fa";

const FilterSidebarGroom = ({ onSearch, onCancel }) => {
  const [filters, setFilters] = useState({
    gender: "",
    city: "",
    maritalStatus: "",
    country: "",
    professions: [],
  });

  // ✅ Handle select input changes
  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle checkbox changes (multi-select)
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setFilters((prev) => {
      const professions = checked
        ? [...prev.professions, value]
        : prev.professions.filter((p) => p !== value);
      return { ...prev, professions };
    });
  };

  // ✅ Reset all filters
  const handleReset = () => {
    setFilters({
      gender: "",
      city: "",
      maritalStatus: "",
      country: "",
      professions: [],
    });
  };

  // ✅ Handle search
  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <aside className="w-full md:w-1/4 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-5 h-fit transition-all">
      <h2 className="text-xl font-semibold mb-5 flex items-center gap-2 text-gray-800">
        <FaFilter className="text-orange-500" />
        Find Your Perfect Match
      </h2>

      {/* Gender */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-600 font-medium">Gender</label>
        <select
          name="gender"
          value={filters.gender}
          onChange={handleSelectChange}
          className="w-full border rounded-lg p-2 text-gray-700 focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>

      {/* City */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-600 font-medium">City</label>
        <select
          name="city"
          value={filters.city}
          onChange={handleSelectChange}
          className="w-full border rounded-lg p-2 text-gray-700 focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Select</option>
          <option>Mumbai</option>
          <option>Pune</option>
          <option>Sangli</option>
          <option>Kolhapur</option>
          <option>Nashik</option>
        </select>
      </div>

      {/* Marital Status */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-600 font-medium">
          Marital Status
        </label>
        <select
          name="maritalStatus"
          value={filters.maritalStatus}
          onChange={handleSelectChange}
          className="w-full border rounded-lg p-2 text-gray-700 focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Select</option>
          <option>Unmarried</option>
          <option>Divorced</option>
          <option>Widowed</option>
        </select>
      </div>

      {/* Country */}
      <div className="mb-4">
        <label className="block mb-1 text-gray-600 font-medium">Country</label>
        <select
          name="country"
          value={filters.country}
          onChange={handleSelectChange}
          className="w-full border rounded-lg p-2 text-gray-700 focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Select</option>
          <option>India</option>
          <option>USA</option>
          <option>UK</option>
          <option>Canada</option>
        </select>
      </div>

      {/* Profession */}
      <div className="mt-6">
        <h3 className="text-gray-700 font-medium mb-2">
          Profession / Qualification
        </h3>
        <div className="space-y-2 text-gray-700">
          {[
            "Engineer",
            "Graduate",
            "Post Graduate",
            "Own Business",
            "Government",
            "Teaching",
          ].map((profession) => (
            <label key={profession} className="flex items-center gap-2">
              <input
                type="checkbox"
                value={profession}
                checked={filters.professions.includes(profession)}
                onChange={handleCheckboxChange}
              />
              {profession}
            </label>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700"
        >
          <FaUndo /> Clear All
        </button>
        <button
          onClick={handleSearch}
          className="px-4 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition"
        >
          Search
        </button>
      </div>
    </aside>
  );
};

export default FilterSidebarGroom;
