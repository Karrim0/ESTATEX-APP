import { createContext, useContext, useState } from 'react';

const FiltersContext = createContext();

export const FiltersProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    country: '',
    city: '',
    type: '',
    priceMin: '',
    priceMax: '',
    beds: '',
    baths: '',
    search: '',
    amenities: [],
  });

  const [sortBy, setSortBy] = useState('newest');

  // Update single filter
  const updateFilter = (key, value) => {
    setFilters(prev => {
      const updated = { ...prev, [key]: value };
      
      // Reset city if country changes
      if (key === 'country') {
        updated.city = '';
      }
      
      return updated;
    });
  };

  // Update multiple filters
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  // Clear all filters
  const clearFilters = () => {
    setFilters({
      country: '',
      city: '',
      type: '',
      priceMin: '',
      priceMax: '',
      beds: '',
      baths: '',
      search: '',
      amenities: [],
    });
  };

  // Clear single filter
  const clearFilter = (key) => {
    setFilters(prev => ({ ...prev, [key]: '' }));
  };

  // Check if any filter is active
  const hasActiveFilters = () => {
    return Object.entries(filters).some(([key, value]) => {
      if (key === 'amenities') return value.length > 0;
      return value !== '';
    });
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    return Object.entries(filters).filter(([key, value]) => {
      if (key === 'amenities') return value.length > 0;
      return value !== '';
    }).length;
  };

  // Toggle amenity
  const toggleAmenity = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const value = {
    filters,
    sortBy,
    setSortBy,
    updateFilter,
    updateFilters,
    clearFilters,
    clearFilter,
    hasActiveFilters,
    getActiveFiltersCount,
    toggleAmenity,
  };

  return (
    <FiltersContext.Provider value={value}>
      {children}
    </FiltersContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error('useFilters must be used within FiltersProvider');
  }
  return context;
};