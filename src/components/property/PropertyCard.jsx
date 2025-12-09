import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Heart, Bed, Bath, Maximize } from "lucide-react";
import { useFormat } from "../../context/AppContext";
import { useFavorites } from "../../hooks/useFavorites";

const PropertyCard = memo(({ property }) => {
  const navigate = useNavigate();
  const { formatPrice } = useFormat();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleCardClick = () => {
    navigate(`/property/${property.id}`);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    toggleFavorite(property.id);
  };

  return (
    <article
      onClick={handleCardClick}
      className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-amber-200"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        {/* Loading Skeleton */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse">
            <div className="text-gray-400">
              <Maximize size={40} />
            </div>
          </div>
        )}

        {/* Error State */}
        {imageError && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
            <div className="text-center text-gray-500">
              <Maximize size={40} className="mx-auto mb-2" />
              <p className="text-sm">Image not available</p>
            </div>
          </div>
        )}

        {/* Main Image */}
        {!imageError && (
          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-all duration-700 ${
              imageLoaded ? "opacity-100 group-hover:scale-110" : "opacity-0"
            }`}
          />
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {property.featured && (
            <div className="bg-amber-500 text-white px-3 py-1 text-xs font-bold tracking-wider rounded-lg shadow-md">
              FEATURED
            </div>
          )}
          <div
            className={`text-white px-3 py-1 text-xs font-bold tracking-wider rounded-lg shadow-md ${
              property.type === "Sale"
                ? "bg-blue-600"
                : property.type === "Rent"
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            FOR {property.type.toUpperCase()}
          </div>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-4 right-4 w-10 h-10 backdrop-blur-md flex items-center justify-center rounded-full transition-all shadow-lg hover:scale-110 ${
            isFavorite(property.id)
              ? "bg-amber-500 text-white"
              : "bg-white/90 text-gray-700 hover:bg-amber-500 hover:text-white"
          }`}
          aria-label="Toggle favorite"
        >
          <Heart
            size={18}
            className={isFavorite(property.id) ? "fill-current" : ""}
          />
        </button>

        {/* Quick View Badge (on hover) */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all">
          <div className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-bold shadow-xl">
            View Details →
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Price */}
        <div className="mb-3">
          <div className="text-2xl font-bold text-gray-900">
            {formatPrice(property.price)}
          </div>
          {property.type === "Rent" && (
            <span className="text-sm text-gray-500 font-medium">/month</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4 text-sm">
          <MapPin size={16} className="mr-1.5 shrink-0 text-amber-600" />
          <span className="truncate">{property.location}</span>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 my-4"></div>

        {/* Specs */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1.5 text-gray-700">
            <Bed size={18} className="text-amber-600" />
            <span className="font-semibold">{property.beds}</span>
            <span className="text-gray-500 text-xs">beds</span>
          </div>

          <div className="w-px h-6 bg-gray-200"></div>

          <div className="flex items-center gap-1.5 text-gray-700">
            <Bath size={18} className="text-amber-600" />
            <span className="font-semibold">{property.baths}</span>
            <span className="text-gray-500 text-xs">baths</span>
          </div>

          <div className="w-px h-6 bg-gray-200"></div>

          <div className="flex items-center gap-1.5 text-gray-700">
            <Maximize size={18} className="text-amber-600" />
            <span className="font-semibold">
              {property.sqft?.toLocaleString()}
            </span>
            <span className="text-gray-500 text-xs">sqft</span>
          </div>
        </div>
      </div>
    </article>
  );
});

PropertyCard.displayName = "PropertyCard";

export default PropertyCard;
