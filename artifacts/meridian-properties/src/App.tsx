import { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router-dom";
import { properties } from "./data/properties";

// ─── Property Detail Page ────────────────────────────────────────────────────
function PropertyDetail({ id }: { id: string }) {
  const property = properties.find((p) => p.id === parseInt(id));

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-stone-800 mb-4">Property Not Found</h1>
          <Link to="/" className="text-amber-600 hover:text-amber-700 font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-base">M</span>
              </div>
              <span className="font-bold text-stone-900 text-xl tracking-tight">Meridian Properties</span>
            </Link>
            <Link
              to="/"
              className="text-sm text-amber-600 hover:text-amber-700 font-bold flex items-center gap-2 transition-all hover:gap-3"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[500px] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-10">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block bg-white/95 backdrop-blur-sm text-amber-700 text-xs font-bold px-4 py-2 rounded-full mb-4 uppercase tracking-wider shadow-lg">
              {property.type}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3 tracking-tight">{property.title}</h1>
            <p className="text-stone-100 text-xl flex items-center gap-2">
              <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {property.location}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-md border border-stone-200 hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-bold text-stone-900 mb-5 tracking-tight">About this property</h2>
              <p className="text-stone-700 leading-relaxed text-lg">{property.description}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-md border border-stone-200 hover:shadow-lg transition-shadow">
              <h2 className="text-2xl font-bold text-stone-900 mb-6 tracking-tight">Property Details</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {property.beds !== undefined && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">Bedrooms</span>
                    <span className="text-stone-800 font-semibold">{property.beds} beds</span>
                  </div>
                )}
                {property.baths !== undefined && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">Bathrooms</span>
                    <span className="text-stone-800 font-semibold">{property.baths} baths</span>
                  </div>
                )}
                {property.sqft !== undefined && (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">Area</span>
                    <span className="text-stone-800 font-semibold">{property.sqft.toLocaleString()} sqft</span>
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">Type</span>
                  <span className="text-stone-800 font-semibold capitalize">{property.type}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-stone-400 uppercase tracking-wide font-medium">Status</span>
                  <span className="text-stone-800 font-semibold capitalize">{property.status}</span>
                </div>
              </div>
            </div>

            {property.features && property.features.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-md border border-stone-200 hover:shadow-lg transition-shadow">
                <h2 className="text-2xl font-bold text-stone-900 mb-6 tracking-tight">Features & Amenities</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-stone-700 text-base">
                      <span className="w-2.5 h-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex-shrink-0 shadow-sm" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-white to-stone-50 rounded-2xl p-8 shadow-xl border-2 border-stone-200 sticky top-24 hover:shadow-2xl transition-shadow">
              <div className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent mb-2">{property.price}</div>
              <p className="text-stone-600 text-base mb-8 flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {property.location}
              </p>
              <button className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 mb-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Schedule a Viewing
              </button>
              <button className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-4 px-6 rounded-xl transition-all duration-300 border-2 border-stone-200 hover:border-stone-300 hover:-translate-y-0.5">
                Contact Agent
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-stone-400 border-t border-stone-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-base">M</span>
                </div>
                <span className="text-stone-100 font-bold text-2xl tracking-tight">Meridian Properties</span>
              </div>
              <p className="text-stone-400 text-base leading-relaxed max-w-md mb-6">
                Your trusted partner in finding the perfect property. Experience excellence in real estate with personalized service and expert guidance.
              </p>
              <div className="inline-block text-xs text-stone-500 uppercase tracking-widest font-semibold bg-stone-800/50 px-4 py-2 rounded-full border border-stone-700">
                Premium Real Estate Solutions
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Quick Links</h4>
              <ul className="space-y-3.5">
                <li><Link to="/" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">Home</Link></li>
                <li><Link to="/properties" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">All Properties</Link></li>
                <li><a href="/#about" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">About Us</a></li>
                <li><a href="/#contact" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Contact Info</h4>
              <ul className="space-y-4 text-sm">
                <li className="text-stone-400 leading-relaxed">📍 123 Real Estate Blvd<br />City, State 12345</li>
                <li><a href="tel:+1234567890" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2">📞 +1 (234) 567-890</a></li>
                <li><a href="mailto:info@meridianproperties.com" className="text-stone-400 hover:text-amber-400 transition-colors break-all inline-flex items-center gap-2">✉️ info@meridianproperties.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-500">© {new Date().getFullYear()} Meridian Properties. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-stone-500">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Property Card ────────────────────────────────────────────────────────────
function PropertyCard({ property }: { property: (typeof properties)[0] }) {
  return (
    <Link
      to={`/property/${property.id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl border border-stone-200 transition-all duration-500 hover:-translate-y-2 hover:border-amber-200"
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 left-4">
          <span className="bg-white/95 backdrop-blur-sm text-amber-700 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
            {property.type}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg backdrop-blur-sm ${
              property.status === "for-sale"
                ? "bg-emerald-500/90 text-white"
                : property.status === "for-rent"
                ? "bg-blue-500/90 text-white"
                : "bg-stone-500/90 text-white"
            }`}
          >
            {property.status === "for-sale"
              ? "For Sale"
              : property.status === "for-rent"
              ? "For Rent"
              : property.status}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-stone-900 text-xl mb-2 group-hover:text-amber-600 transition-colors line-clamp-1">
          {property.title}
        </h3>
        <p className="text-stone-600 text-sm mb-4 flex items-center gap-1.5">
          <svg className="w-4 h-4 flex-shrink-0 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>
        <div className="flex items-center gap-5 text-stone-600 text-sm mb-5 pb-5 border-b border-stone-100">
          {property.beds !== undefined && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="font-semibold">{property.beds}</span>
            </span>
          )}
          {property.baths !== undefined && (
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-semibold">{property.baths}</span>
            </span>
          )}
          {property.sqft !== undefined && (
            <span className="text-xs font-medium">{property.sqft.toLocaleString()} sqft</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">{property.price}</span>
          <span className="text-sm text-amber-600 font-bold group-hover:translate-x-2 transition-transform inline-flex items-center gap-2 uppercase tracking-wide">
            View
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── All Properties Page ──────────────────────────────────────────────────────
function AllPropertiesPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = properties.filter((p) => {
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || p.type === typeFilter;
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-base">M</span>
              </div>
              <span className="font-bold text-stone-900 text-xl tracking-tight">Meridian Properties</span>
            </Link>
            <Link to="/" className="text-sm text-amber-600 hover:text-amber-700 font-bold transition-all hover:gap-3 flex items-center gap-2">
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 bg-amber-50 px-4 py-2 rounded-full">Browse Collection</span>
          <h1 className="text-5xl font-bold text-stone-900 mb-3 tracking-tight">All Properties</h1>
          <p className="text-stone-600 text-lg">Explore our complete collection of luxury properties</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-6 mb-10">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px] relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search by name or location…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-stone-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-white transition-colors"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border-2 border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 bg-white font-semibold transition-colors cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border-2 border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 bg-white font-semibold transition-colors cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="for-sale">For Sale</option>
              <option value="for-rent">For Rent</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-2xl shadow-sm border border-stone-200">
            <div className="text-6xl mb-6">🏠</div>
            <p className="text-2xl font-bold text-stone-800 mb-2">No properties found</p>
            <p className="text-stone-500">Try adjusting your search filters</p>
          </div>
        ) : (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-stone-600">
                Showing <span className="font-bold text-stone-900">{filtered.length}</span> {filtered.length === 1 ? 'property' : 'properties'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────
function LandingPage() {
  const featured = properties.slice(0, 6);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Nav */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-base">M</span>
              </div>
              <span className="font-bold text-stone-900 text-xl tracking-tight">Meridian Properties</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#featured" className="text-sm text-stone-700 hover:text-amber-600 font-semibold transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-amber-600 after:transition-all">Properties</a>
              <a href="#about" className="text-sm text-stone-700 hover:text-amber-600 font-semibold transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-amber-600 after:transition-all">About</a>
              <a href="#contact" className="text-sm text-stone-700 hover:text-amber-600 font-semibold transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-amber-600 after:transition-all">Contact</a>
            </div>
            <Link
              to="/properties"
              className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white text-sm font-bold px-6 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              View All
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 text-white overflow-hidden min-h-[85vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/40" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-flex items-center gap-3 bg-amber-600/20 text-amber-300 text-xs font-semibold px-5 py-2.5 rounded-full mb-8 uppercase tracking-widest border border-amber-500/30 backdrop-blur-sm">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            Premium Real Estate
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Find Your Perfect<br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400 bg-clip-text text-transparent">Dream Property</span>
          </h1>
          <p className="text-stone-200 text-xl sm:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Discover exceptional homes, apartments, and commercial spaces curated by Meridian's expert team.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link
              to="/properties"
              className="group bg-amber-600 hover:bg-amber-500 text-white font-semibold px-10 py-4 rounded-lg transition-all duration-300 text-base shadow-xl shadow-amber-600/30 hover:shadow-2xl hover:shadow-amber-500/40 hover:-translate-y-0.5"
            >
              Browse Properties
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <a
              href="#contact"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-10 py-4 rounded-lg transition-all duration-300 text-base border-2 border-white/30 hover:border-white/50 backdrop-blur-sm hover:-translate-y-0.5"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-white via-stone-50 to-white border-y border-stone-100 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Properties Listed", value: "500+", icon: "🏠" },
              { label: "Happy Clients", value: "1,200+", icon: "⭐" },
              { label: "Cities Covered", value: "28", icon: "🌍" },
              { label: "Years Experience", value: "15", icon: "📅" },
            ].map((stat) => (
              <div key={stat.label} className="group hover:scale-105 transition-transform duration-300">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{stat.icon}</div>
                <div className="text-4xl font-bold bg-gradient-to-br from-amber-600 to-amber-700 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <div className="text-stone-600 text-sm font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-14">
          <div>
            <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-[0.2em] mb-3 bg-amber-50 px-4 py-2 rounded-full">Handpicked Collection</span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2 tracking-tight">Featured Properties</h2>
          </div>
          <Link
            to="/properties"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-amber-600 hover:text-amber-700 font-semibold transition-all hover:gap-3 duration-300"
          >
            View all properties
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* ✅ Cards now use the shared PropertyCard component with Link */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            View All Properties
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-gradient-to-br from-stone-50 via-white to-amber-50/30 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block text-amber-600 text-xs font-bold uppercase tracking-[0.2em] mb-4 bg-amber-50 px-4 py-2 rounded-full">Who We Are</span>
              <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2 mb-6 tracking-tight">About Meridian Properties</h2>
              <p className="text-stone-700 leading-relaxed mb-5 text-lg">
                Meridian Properties has been a trusted name in real estate for over 15 years. We specialize
                in connecting buyers, sellers, and renters with their ideal properties across the region.
              </p>
              <p className="text-stone-600 leading-relaxed text-lg">
                Our experienced agents provide personalized service and deep market knowledge to ensure every
                client finds exactly what they're looking for — at the right price.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: "🏠", title: "Residential", desc: "Houses, apartments & villas" },
                { icon: "🏢", title: "Commercial", desc: "Offices & retail spaces" },
                { icon: "🌿", title: "Land & Plots", desc: "Development opportunities" },
                { icon: "🔑", title: "Property Mgmt", desc: "Full management services" },
              ].map((item) => (
                <div key={item.title} className="group bg-white rounded-2xl p-6 border-2 border-stone-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <div className="font-bold text-stone-900 text-base mb-1.5 group-hover:text-amber-700 transition-colors">{item.title}</div>
                  <div className="text-stone-500 text-xs leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative bg-gradient-to-br from-amber-600 via-amber-700 to-amber-800 rounded-3xl p-12 md:p-16 text-white text-center overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0QzMyLjY4NiAxNCAzMCAxNi42ODYgMzAgMjBzMi42ODYgNiA2IDYgNi0yLjY4NiA2LTYtMi42ODYtNi02LTZ6bTAgMTBjLTIuMjEgMC00LTEuNzktNC00czEuNzktNCA0LTQgNCAxLjc5IDQgNC0xLjc5IDQtNCA0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Ready to Find Your Dream Property?</h2>
            <p className="text-amber-50 mb-10 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
              Get in touch with our team today. We're here to help you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <a
                href="tel:+1234567890"
                className="group bg-white text-amber-700 font-bold px-10 py-4 rounded-xl hover:bg-amber-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-lg"
              >
                📞 <span className="group-hover:underline">Call Us Now</span>
              </a>
              <a
                href="mailto:info@meridianproperties.com"
                className="bg-amber-900/50 text-white font-bold px-10 py-4 rounded-xl hover:bg-amber-900/70 transition-all duration-300 border-2 border-white/30 hover:border-white/50 backdrop-blur-sm hover:-translate-y-1 text-lg"
              >
                ✉️ Send Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-stone-400 border-t border-stone-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-base">M</span>
                </div>
                <span className="text-stone-100 font-bold text-2xl tracking-tight">Meridian Properties</span>
              </div>
              <p className="text-stone-400 text-base leading-relaxed max-w-md mb-6">
                Your trusted partner in finding the perfect property. Experience excellence in real estate with personalized service and expert guidance.
              </p>
              <div className="inline-block text-xs text-stone-500 uppercase tracking-widest font-semibold bg-stone-800/50 px-4 py-2 rounded-full border border-stone-700">
                Premium Real Estate Solutions
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Quick Links</h4>
              <ul className="space-y-3.5">
                <li><a href="#featured" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">Properties</a></li>
                <li><a href="#about" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">About Us</a></li>
                <li><a href="#contact" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">Contact</a></li>
                <li><Link to="/properties" className="text-stone-400 hover:text-amber-400 transition-colors text-sm hover:translate-x-1 inline-block duration-300">Browse All</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-500 mb-6">Contact Info</h4>
              <ul className="space-y-4 text-sm">
                <li className="text-stone-400 leading-relaxed">📍 123 Real Estate Blvd<br />City, State 12345</li>
                <li><a href="tel:+1234567890" className="text-stone-400 hover:text-amber-400 transition-colors inline-flex items-center gap-2">📞 +1 (234) 567-890</a></li>
                <li><a href="mailto:info@meridianproperties.com" className="text-stone-400 hover:text-amber-400 transition-colors break-all inline-flex items-center gap-2">✉️ info@meridianproperties.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-10 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-500">© {new Date().getFullYear()} Meridian Properties. All rights reserved.</p>
            <div className="flex gap-8 text-sm text-stone-500">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── App with Router ──────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/properties" element={<AllPropertiesPage />} />
        <Route
          path="/property/:id"
          element={<PropertyDetailWrapper />}
        />
      </Routes>
    </BrowserRouter>
  );
}

function PropertyDetailWrapper() {
  const { id } = useParams<{ id: string }>();
  return <PropertyDetail id={id ?? ""} />;
}
