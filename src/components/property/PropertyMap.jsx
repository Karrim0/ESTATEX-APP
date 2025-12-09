import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useFormat } from "../../context/AppContext"; // ✅ استخدم useFormat

// Component to change map view when selectedLocation changes
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const PropertyMap = ({ properties, selectedLocation }) => {
  const { formatPrice } = useFormat(); // ✅ الآن صحيح

  // Custom icon with price (White Pill Style)
  const createCustomIcon = (price) => {
    return L.divIcon({
      html: `
        <div class="relative">
          <div class="bg-white text-gray-900 font-extrabold px-3 py-1.5 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.15)] border border-gray-100 text-sm hover:scale-110 hover:z-50 transition-transform duration-200 whitespace-nowrap flex justify-center items-center">
            ${price}
          </div>
          <div class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 shadow-sm"></div>
        </div>
      `,
      className: "custom-marker-icon",
      iconSize: [null, null],
      iconAnchor: [20, 40],
    });
  };

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={selectedLocation || [34.0736, -118.4004]} // Default: Beverly Hills
        zoom={13}
        className="h-full w-full bg-gray-50"
        zoomControl={true}
        scrollWheelZoom={true}
      >
        {/* Clean Light Map Tiles */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        {/* Change view when selectedLocation changes */}
        {selectedLocation && <ChangeView center={selectedLocation} zoom={15} />}

        {/* Property Markers */}
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={property.coordinates}
            icon={createCustomIcon(formatPrice(property.price))}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-sm mb-1">{property.title}</h3>
                <p className="text-xs text-gray-600 mb-2">
                  {property.location}
                </p>
                <div className="text-sm font-bold text-blue-600">
                  {formatPrice(property.price)}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {property.beds} beds • {property.baths} baths •{" "}
                  {property.sqft} sqft
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* CSS for custom marker */}
      <style jsx global>{`
        .custom-marker-icon {
          background: transparent !important;
          border: none !important;
        }

        .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .leaflet-popup-tip {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default PropertyMap;
