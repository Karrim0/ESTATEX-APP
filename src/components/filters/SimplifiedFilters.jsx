import { useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { LOCATIONS } from "../../data/mockData";

const SimplifiedFilters = ({ onFilterChange, activeFilters }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    country: activeFilters?.country || "",
    city: activeFilters?.city || "",
    type: activeFilters?.type || "",
    priceMin: activeFilters?.priceMin || "",
    priceMax: activeFilters?.priceMax || "",
    beds: activeFilters?.beds || "",
    baths: activeFilters?.baths || "",
  });

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };

    // Reset city if country changes
    if (key === "country") {
      newFilters.city = "";
    }

    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {
      country: "",
      city: "",
      type: "",
      priceMin: "",
      priceMax: "",
      beds: "",
      baths: "",
    };
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");
  const citiesList = filters.country ? LOCATIONS[filters.country] : [];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg">
            <SlidersHorizontal className="text-amber-600" size={20} />
          </div>
          <h3 className="text-lg font-bold text-gray-900">Filter Properties</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 font-semibold transition-colors"
          >
            <X size={16} />
            Clear All
          </button>
        )}
      </div>

      {/* Basic Filters - Always Visible */}
      <div className="space-y-4">
        {/* Property Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Property Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["Sale", "Rent", "Auction"].map((type) => (
              <button
                key={type}
                onClick={() =>
                  handleFilterChange("type", filters.type === type ? "" : type)
                }
                className={`py-3 px-4 rounded-xl font-semibold text-sm transition-all ${
                  filters.type === type
                    ? "bg-amber-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Country
            </label>
            <select
              value={filters.country}
              onChange={(e) => handleFilterChange("country", e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
            >
              <option value="">All Countries</option>
              {Object.keys(LOCATIONS).map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              City
            </label>
            <select
              value={filters.city}
              onChange={(e) => handleFilterChange("city", e.target.value)}
              disabled={!filters.country}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                !filters.country
                  ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-50 border-gray-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              }`}
            >
              <option value="">
                {filters.country ? "All Cities" : "Select Country First"}
              </option>
              {citiesList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Price Range
          </label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              placeholder="Min Price"
              value={filters.priceMin}
              onChange={(e) => handleFilterChange("priceMin", e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={filters.priceMax}
              onChange={(e) => handleFilterChange("priceMax", e.target.value)}
              className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Advanced Filters Toggle */}
      <button
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="w-full mt-6 py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-amber-500 hover:text-amber-600 font-semibold transition-all flex items-center justify-center gap-2"
      >
        <span>Advanced Filters</span>
        <ChevronDown
          size={18}
          className={`transition-transform ${showAdvanced ? "rotate-180" : ""}`}
        />
      </button>

      {/* Advanced Filters - Collapsible */}
      {showAdvanced && (
        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4 animate-in slide-in-from-top duration-300">
          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Bedrooms
            </label>
            <div className="grid grid-cols-5 gap-2">
              {["Any", "1", "2", "3", "4+"].map((bed) => (
                <button
                  key={bed}
                  onClick={() =>
                    handleFilterChange("beds", filters.beds === bed ? "" : bed)
                  }
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    filters.beds === bed
                      ? "bg-amber-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {bed}
                </button>
              ))}
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Bathrooms
            </label>
            <div className="grid grid-cols-5 gap-2">
              {["Any", "1", "2", "3", "4+"].map((bath) => (
                <button
                  key={bath}
                  onClick={() =>
                    handleFilterChange(
                      "baths",
                      filters.baths === bath ? "" : bath
                    )
                  }
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    filters.baths === bath
                      ? "bg-amber-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {bath}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Count */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-bold text-amber-600">
              {Object.values(filters).filter((v) => v !== "").length}
            </span>{" "}
            active filter
            {Object.values(filters).filter((v) => v !== "").length > 1
              ? "s"
              : ""}
          </p>
        </div>
      )}
    </div>
  );
};

export default SimplifiedFilters;
