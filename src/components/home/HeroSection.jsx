import { useState } from "react";
import { Search, MapPin, Home, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyType, setPropertyType] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to results with filters
    const params = new URLSearchParams();
    if (searchQuery) params.set("location", searchQuery);
    if (propertyType) params.set("type", propertyType);
    navigate(`/?${params.toString()}`);
  };

  const stats = [
    { icon: Home, value: "500+", label: "Premium Properties" },
    { icon: MapPin, value: "50+", label: "Cities Worldwide" },
    { icon: TrendingUp, value: "10K+", label: "Happy Clients" },
  ];

  return (
    <div className="relative bg-gradient-to-br from-slate-50 via-white to-amber-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Find Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
              Dream Home
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover premium properties across the globe. From luxury villas to
            modern apartments, find the perfect place to call home.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-12">
            <div className="bg-white rounded-2xl shadow-2xl p-3 sm:p-4 max-w-3xl mx-auto border border-gray-100">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Location Input */}
                <div className="flex-1 relative">
                  <MapPin
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Enter location (e.g., Dubai, New York)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-gray-900 placeholder-gray-400 bg-gray-50 rounded-xl border-2 border-transparent focus:border-amber-500 focus:bg-white outline-none transition-all text-sm sm:text-base"
                  />
                </div>

                {/* Property Type */}
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="sm:w-48 px-4 py-4 text-gray-900 bg-gray-50 rounded-xl border-2 border-transparent focus:border-amber-500 focus:bg-white outline-none transition-all text-sm sm:text-base cursor-pointer"
                >
                  <option value="">All Types</option>
                  <option value="Sale">For Sale</option>
                  <option value="Rent">For Rent</option>
                  <option value="Auction">Auction</option>
                </select>

                {/* Search Button */}
                <button
                  type="submit"
                  className="sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  <Search size={20} />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {["Dubai", "New York", "London", "Cairo", "Paris"].map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSearchQuery(city);
                    handleSearch({ preventDefault: () => {} });
                  }}
                  className="px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-full border border-gray-200 hover:border-amber-500 hover:text-amber-600 transition-all"
                >
                  {city}
                </button>
              ))}
            </div>
          </form>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl mb-3">
                  <stat.icon className="text-amber-600" size={24} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto text-white">
          <path
            fill="currentColor"
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;
