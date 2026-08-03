import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Bed, Bath, Home, SlidersHorizontal, X } from 'lucide-react';
import { properties, Property } from '@/data/properties';
import { Link } from 'wouter';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md text-primary border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/">
          <div className="font-serif text-2xl tracking-widest uppercase flex items-center cursor-pointer">
            Meridian
            <span className="italic text-xl ml-1 text-primary/70">Properties</span>
          </div>
        </Link>
        <div className="flex space-x-10 text-xs tracking-[0.2em] uppercase font-medium">
          <Link href="/properties" className="hover:opacity-60 transition-opacity">
            Browse Properties
          </Link>
          <Link href="/">
            <button onClick={() => {
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }} className="hover:opacity-60 transition-opacity">
              Contact
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

interface Filters {
  search: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
}

export default function Properties() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    propertyType: 'all',
    minPrice: 0,
    maxPrice: 100000000,
  });

  const [showFilters, setShowFilters] = useState(false);

  const propertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types)];
  }, []);

  const priceRanges = [
    { label: 'Any Price', min: 0, max: 100000000 },
    { label: 'Under $15M', min: 0, max: 15000000 },
    { label: '$15M - $20M', min: 15000000, max: 20000000 },
    { label: '$20M - $30M', min: 20000000, max: 30000000 },
    { label: '$30M+', min: 30000000, max: 100000000 },
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = filters.search === '' || 
        property.location.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.city.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.state.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.title.toLowerCase().includes(filters.search.toLowerCase());

      const matchesType = filters.propertyType === 'all' || 
        property.type === filters.propertyType;

      const matchesPrice = property.price >= filters.minPrice && 
        property.price <= filters.maxPrice;

      return matchesSearch && matchesType && matchesPrice;
    });
  }, [filters]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handleTypeChange = (type: string) => {
    setFilters(prev => ({ ...prev, propertyType: type }));
  };

  const handlePriceRangeChange = (range: { min: number; max: number }) => {
    setFilters(prev => ({ ...prev, minPrice: range.min, maxPrice: range.max }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      propertyType: 'all',
      minPrice: 0,
      maxPrice: 100000000,
    });
  };

  const hasActiveFilters = filters.search !== '' || 
    filters.propertyType !== 'all' || 
    filters.minPrice !== 0 || 
    filters.maxPrice !== 100000000;

  return (
    <main className="min-h-screen font-sans bg-background text-primary">
      <Navbar />

      <section className="pt-32 pb-16 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <h1 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
              Exclusive Collection
            </h1>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary tracking-tight mb-8">
              Browse Properties
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl">
              Discover exceptional estates from our curated collection of the world's finest properties.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="mt-12 bg-white shadow-lg"
          >
            <div className="p-6 md:p-8">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 transition-colors group-focus-within:text-primary" />
                  <input
                    type="text"
                    placeholder="Search by location or property name..."
                    value={filters.search}
                    onChange={handleSearchChange}
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 focus:border-primary focus:outline-none text-primary transition-colors"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center justify-center gap-2 px-6 py-4 bg-primary text-white hover:bg-primary/90 transition-colors"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span className="text-xs tracking-[0.2em] uppercase font-medium">Filters</span>
                </button>
              </div>

              <div className={`mt-6 pt-6 border-t border-gray-200 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 block font-semibold">
                      Property Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {propertyTypes.map(type => (
                        <button
                          key={type}
                          onClick={() => handleTypeChange(type)}
                          className={`px-4 py-2 text-xs tracking-wider uppercase transition-colors ${
                            filters.propertyType === type
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {type === 'all' ? 'All Types' : type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 block font-semibold">
                      Price Range
                    </label>
                    <div className="flex flex-col gap-2">
                      {priceRanges.map((range, index) => (
                        <button
                          key={index}
                          onClick={() => handlePriceRangeChange(range)}
                          className={`px-4 py-2 text-xs tracking-wider text-left transition-colors ${
                            filters.minPrice === range.min && filters.maxPrice === range.max
                              ? 'bg-primary text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end">
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="w-full px-6 py-3 border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-xs tracking-[0.2em] uppercase font-medium"
                      >
                        <X className="w-4 h-4" />
                        Clear Filters
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 md:px-8 pb-6">
              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-500">
                  <span className="font-semibold text-primary">{filteredProperties.length}</span> properties found
                </p>
                {hasActiveFilters && (
                  <div className="flex flex-wrap gap-2">
                    {filters.search && (
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs">
                        Search: {filters.search}
                      </span>
                    )}
                    {filters.propertyType !== 'all' && (
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs">
                        Type: {filters.propertyType}
                      </span>
                    )}
                    {(filters.minPrice !== 0 || filters.maxPrice !== 100000000) && (
                      <span className="px-3 py-1 bg-primary/10 text-primary text-xs">
                        Price: {filters.minPrice === 0 ? 'Any' : `$${(filters.minPrice / 1000000).toFixed(0)}M`} - {filters.maxPrice === 100000000 ? 'Any' : `$${(filters.maxPrice / 1000000).toFixed(0)}M`}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          {filteredProperties.length === 0 ? (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-center py-20"
            >
              <Home className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-serif text-primary mb-4">No properties found</h3>
              <p className="text-gray-500 mb-8">
                Try adjusting your search criteria to find more properties.
              </p>
              <button
                onClick={clearFilters}
                className="px-8 py-3 bg-primary text-white hover:bg-primary/90 transition-colors text-xs tracking-[0.2em] uppercase font-medium"
              >
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredProperties.map(property => (
                <Link key={property.id} href={`/properties/${property.id}`}>
                  <motion.div
                    variants={fadeUp}
                    className="group cursor-pointer"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-gray-100">
                      <img
                        src={property.image}
                        alt={property.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1">
                        <span className="text-[10px] tracking-widest uppercase text-primary font-semibold">
                          {property.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-2xl font-serif text-primary pr-4 group-hover:text-primary/80 transition-colors">
                        {property.title}
                      </h4>
                      <span className="text-lg font-medium text-primary whitespace-nowrap">
                        {property.priceFormatted}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <MapPin className="w-3 h-3 mr-1" />
                      {property.location}
                    </div>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-2">
                      {property.description}
                    </p>
                    <div className="flex items-center text-xs tracking-widest uppercase text-gray-400 space-x-6 border-t border-gray-200 pt-4">
                      <div className="flex items-center">
                        <Bed className="w-3 h-3 mr-2 opacity-70" /> {property.beds} Beds
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-3 h-3 mr-2 opacity-70" /> {property.baths} Baths
                      </div>
                      <div className="flex items-center">
                        <Home className="w-3 h-3 mr-2 opacity-70" /> {property.sqft.toLocaleString()} sqft
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <footer className="bg-primary text-white py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-16">
          <div className="font-serif text-2xl tracking-widest uppercase text-center md:text-left">
            Meridian<span className="italic text-xl ml-1 text-white/70">Properties</span>
          </div>
          <div className="text-[10px] tracking-[0.2em] text-white/50 uppercase font-semibold">
            Discretion. Excellence. Heritage.
          </div>
          <div className="text-xs text-white/40 tracking-wider">
            © {new Date().getFullYear()} Meridian Properties. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
