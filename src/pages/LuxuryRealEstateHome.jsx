import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import SimplifiedFilters from "../components/filters/SimplifiedFilters";
import PropertyCard from "../components/property/PropertyCard";
import TrustBadges from "../components/common/TrustBadges";
import { properties } from "../data/mockData";
import { Loader2, SlidersHorizontal } from "lucide-react";

const Home = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    country: searchParams.get("country") || "",
    city: searchParams.get("city") || "",
    type: searchParams.get("type") || "",
    priceMin: searchParams.get("priceMin") || "",
    priceMax: searchParams.get("priceMax") || "",
    beds: searchParams.get("beds") || "",
    baths: searchParams.get("baths") || "",
  });
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let result = [...properties];

    // Apply filters
    if (filters.country) {
      result = result.filter((p) => p.country === filters.country);
    }
    if (filters.city) {
      result = result.filter((p) => p.city === filters.city);
    }
    if (filters.type) {
      result = result.filter((p) => p.type === filters.type);
    }
    if (filters.priceMin) {
      result = result.filter((p) => p.price >= Number(filters.priceMin));
    }
    if (filters.priceMax) {
      result = result.filter((p) => p.price <= Number(filters.priceMax));
    }
    if (filters.beds && filters.beds !== "Any") {
      const beds = filters.beds === "4+" ? 4 : Number(filters.beds);
      result = result.filter((p) =>
        filters.beds === "4+" ? p.beds >= beds : p.beds === beds
      );
    }
    if (filters.baths && filters.baths !== "Any") {
      const baths = filters.baths === "4+" ? 4 : Number(filters.baths);
      result = result.filter((p) =>
        filters.baths === "4+" ? p.baths >= baths : p.baths === baths
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => new Date(b.listedAt) - new Date(a.listedAt));
        break;
      case "popular":
        result.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      default:
        break;
    }

    return result;
  }, [filters, sortBy]);

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filters (Desktop) */}
          <aside className="hidden lg:block lg:w-80 shrink-0">
            <div className="sticky top-24">
              <SimplifiedFilters
                onFilterChange={setFilters}
                activeFilters={filters}
              />
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1">
            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowFilters(true)}
                className="w-full flex items-center justify-center gap-2 py-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-md"
              >
                <SlidersHorizontal size={20} />
                <span>Show Filters</span>
                {hasActiveFilters && (
                  <span className="ml-1 w-6 h-6 bg-white text-amber-600 rounded-full flex items-center justify-center text-sm font-bold">
                    {Object.values(filters).filter((v) => v !== "").length}
                  </span>
                )}
              </button>
            </div>

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {hasActiveFilters ? "Filtered Properties" : "All Properties"}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {filteredProperties.length} properties found
                </p>
              </div>

              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all font-medium text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {/* Properties Grid */}
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No properties found
                </h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your filters to see more results
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      country: "",
                      city: "",
                      type: "",
                      priceMin: "",
                      priceMax: "",
                      beds: "",
                      baths: "",
                    })
                  }
                  className="px-6 py-3 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />

          {/* Modal */}
          <div className="absolute inset-x-0 bottom-0 bg-white rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            <SimplifiedFilters
              onFilterChange={(newFilters) => {
                setFilters(newFilters);
                setShowFilters(false);
              }}
              activeFilters={filters}
            />

            <button
              onClick={() => setShowFilters(false)}
              className="w-full mt-6 py-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
