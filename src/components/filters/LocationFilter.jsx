import React, { useState, useMemo } from "react";
import { MapPin, Globe, Filter } from "lucide-react";
import { LOCATIONS } from "../../data/mockData"; // ✅ استخدم من mockData

const LocationFilter = ({ onFilterChange }) => {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  // استخراج قائمة المدن بناءً على الدولة
  const citiesList = useMemo(() => {
    return country ? LOCATIONS[country] : [];
  }, [country]);

  // دالة التعامل مع تغيير الدولة
  const handleCountryChange = (e) => {
    const selectedCountry = e.target.value;
    setCountry(selectedCountry);
    setCity(""); // تصفير المدينة

    // إبلاغ الصفحة الأب بالتغيير
    if (onFilterChange) {
      onFilterChange({ country: selectedCountry, city: "" });
    }
  };

  // دالة التعامل مع تغيير المدينة
  const handleCityChange = (e) => {
    const selectedCity = e.target.value;
    setCity(selectedCity);

    // إبلاغ الصفحة الأب بالتغيير
    if (onFilterChange) {
      onFilterChange({ country, city: selectedCity });
    }
  };

  return (
    <div className="bg-white p-4 shadow-sm border rounded-xl flex flex-col md:flex-row gap-4 items-center w-full">
      {/* أيقونة وعنوان جانبي (اختياري) */}
      <div className="hidden md:flex items-center gap-2 text-gray-700 font-semibold min-w-fit">
        <Filter size={20} />
        <span>Filter by Location:</span>
      </div>

      {/* 1. قائمة الدول */}
      <div className="relative w-full md:w-1/3">
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <Globe className="h-5 w-5 text-gray-400" />
        </div>
        <select
          value={country}
          onChange={handleCountryChange}
          className="block w-full pr-10 pl-3 py-3 bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
        >
          <option value="">All Countries</option>
          {Object.keys(LOCATIONS).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* 2. قائمة المدن (تعتمد على الدولة) */}
      <div className="relative w-full md:w-1/3">
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <MapPin
            className={`h-5 w-5 ${
              !country ? "text-gray-300" : "text-gray-400"
            }`}
          />
        </div>
        <select
          value={city}
          onChange={handleCityChange}
          disabled={!country}
          className={`block w-full pr-10 pl-3 py-3 border text-sm rounded-lg outline-none transition-all
            ${
              !country
                ? "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-50 border-gray-200 text-gray-900 focus:ring-2 focus:ring-blue-500"
            }
          `}
        >
          <option value="">
            {country ? "All Cities" : "Select Country First"}
          </option>
          {citiesList.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* زر تأكيد (اختياري) */}
      <button className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg">
        Search
      </button>
    </div>
  );
};

export default LocationFilter;
