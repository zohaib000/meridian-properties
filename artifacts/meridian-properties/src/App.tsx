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
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-stone-800 text-lg">Meridian Properties</span>
            </Link>
            <Link
              to="/"
              className="text-sm text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[420px] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <span className="inline-block bg-amber-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
              {property.type}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{property.title}</h1>
            <p className="text-stone-200 text-lg">{property.location}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="text-xl font-bold text-stone-800 mb-4">About this property</h2>
              <p className="text-stone-600 leading-relaxed">{property.description}</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
              <h2 className="text-xl font-bold text-stone-800 mb-4">Property Details</h2>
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
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                <h2 className="text-xl font-bold text-stone-800 mb-4">Features & Amenities</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {property.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-stone-600">
                      <span className="w-2 h-2 bg-amber-500 rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 sticky top-24">
              <div className="text-3xl font-bold text-amber-600 mb-1">{property.price}</div>
              <p className="text-stone-500 text-sm mb-6">{property.location}</p>
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors mb-3">
                Schedule a Viewing
              </button>
              <button className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-3 px-6 rounded-xl transition-colors">
                Contact Agent
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="text-stone-200 font-bold text-xl">Meridian Properties</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed max-w-md mb-4">
                Your trusted partner in finding the perfect property. Experience excellence in real estate with personalized service and expert guidance.
              </p>
              <div className="text-xs text-stone-500 uppercase tracking-wider">
                Premium Real Estate Solutions
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300 mb-5">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Home</Link></li>
                <li><Link to="/properties" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">All Properties</Link></li>
                <li><a href="/#about" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">About Us</a></li>
                <li><a href="/#contact" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300 mb-5">Contact Info</h4>
              <ul className="space-y-3 text-sm">
                <li className="text-stone-400">123 Real Estate Blvd<br />City, State 12345</li>
                <li><a href="tel:+1234567890" className="text-stone-400 hover:text-amber-500 transition-colors">+1 (234) 567-890</a></li>
                <li><a href="mailto:info@meridianproperties.com" className="text-stone-400 hover:text-amber-500 transition-colors break-all">info@meridianproperties.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-stone-500">© {new Date().getFullYear()} Meridian Properties. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-stone-500">
              <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-stone-400 transition-colors">Terms of Service</a>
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
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-stone-100 transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden h-52">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-amber-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide">
            {property.type}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide ${
              property.status === "for-sale"
                ? "bg-green-100 text-green-700"
                : property.status === "for-rent"
                ? "bg-blue-100 text-blue-700"
                : "bg-stone-100 text-stone-700"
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
      <div className="p-5">
        <h3 className="font-bold text-stone-800 text-lg mb-1 group-hover:text-amber-600 transition-colors line-clamp-1">
          {property.title}
        </h3>
        <p className="text-stone-500 text-sm mb-3 flex items-center gap-1">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.location}
        </p>
        <div className="flex items-center gap-4 text-stone-500 text-sm mb-4">
          {property.beds !== undefined && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              {property.beds} beds
            </span>
          )}
          {property.baths !== undefined && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {property.baths} baths
            </span>
          )}
          {property.sqft !== undefined && (
            <span>{property.sqft.toLocaleString()} sqft</span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600">{property.price}</span>
          <span className="text-xs text-amber-600 font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
            View Details
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-stone-800 text-lg">Meridian Properties</span>
            </Link>
            <Link to="/" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
              ← Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-stone-800 mb-2">All Properties</h1>
          <p className="text-stone-500">Browse our complete collection of properties</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by name or location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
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
            className="border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
          >
            <option value="all">All Status</option>
            <option value="for-sale">For Sale</option>
            <option value="for-rent">For Rent</option>
            <option value="sold">Sold</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-400">
            <p className="text-lg">No properties match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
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
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-stone-800 text-lg">Meridian Properties</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#featured" className="text-sm text-stone-600 hover:text-amber-600 font-medium transition-colors">Properties</a>
              <a href="#about" className="text-sm text-stone-600 hover:text-amber-600 font-medium transition-colors">About</a>
              <a href="#contact" className="text-sm text-stone-600 hover:text-amber-600 font-medium transition-colors">Contact</a>
            </div>
            <Link
              to="/properties"
              className="bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              View All
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80')",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
          <span className="inline-block bg-amber-600/20 text-amber-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest border border-amber-600/30">
            Premium Real Estate
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Find Your Perfect
            <span className="block text-amber-400">Dream Property</span>
          </h1>
          <p className="text-stone-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover exceptional homes, apartments, and commercial spaces curated by Meridian's expert team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/properties"
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base"
            >
              Browse Properties
            </Link>
            <a
              href="#contact"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base border border-white/20"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Properties Listed", value: "500+" },
              { label: "Happy Clients", value: "1,200+" },
              { label: "Cities Covered", value: "28" },
              { label: "Years Experience", value: "15" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-amber-600 mb-1">{stat.value}</div>
                <div className="text-stone-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">Handpicked</span>
            <h2 className="text-3xl font-bold text-stone-800 mt-1">Featured Properties</h2>
          </div>
          <Link
            to="/properties"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 font-semibold transition-colors"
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
      <section id="about" className="bg-white border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-600 text-sm font-semibold uppercase tracking-widest">Who We Are</span>
              <h2 className="text-3xl font-bold text-stone-800 mt-2 mb-4">About Meridian Properties</h2>
              <p className="text-stone-600 leading-relaxed mb-4">
                Meridian Properties has been a trusted name in real estate for over 15 years. We specialize
                in connecting buyers, sellers, and renters with their ideal properties across the region.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Our experienced agents provide personalized service and deep market knowledge to ensure every
                client finds exactly what they're looking for — at the right price.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "🏠", title: "Residential", desc: "Houses, apartments & villas" },
                { icon: "🏢", title: "Commercial", desc: "Offices & retail spaces" },
                { icon: "🌿", title: "Land & Plots", desc: "Development opportunities" },
                { icon: "🔑", title: "Property Mgmt", desc: "Full management services" },
              ].map((item) => (
                <div key={item.title} className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-stone-800 text-sm mb-0.5">{item.title}</div>
                  <div className="text-stone-500 text-xs">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-3xl p-10 text-white text-center">
          <h2 className="text-3xl font-bold mb-3">Ready to Find Your Dream Property?</h2>
          <p className="text-amber-100 mb-8 max-w-xl mx-auto">
            Get in touch with our team today. We're here to help you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+1234567890"
              className="bg-white text-amber-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-amber-50 transition-colors"
            >
              📞 Call Us Now
            </a>
            <a
              href="mailto:info@meridianproperties.com"
              className="bg-amber-800/40 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-amber-800/60 transition-colors border border-white/20"
            >
              ✉️ Send Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="text-stone-200 font-bold text-xl">Meridian Properties</span>
              </div>
              <p className="text-stone-400 text-sm leading-relaxed max-w-md mb-4">
                Your trusted partner in finding the perfect property. Experience excellence in real estate with personalized service and expert guidance.
              </p>
              <div className="text-xs text-stone-500 uppercase tracking-wider">
                Premium Real Estate Solutions
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300 mb-5">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#featured" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Properties</a></li>
                <li><a href="#about" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">About Us</a></li>
                <li><a href="#contact" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Contact</a></li>
                <li><Link to="/properties" className="text-stone-400 hover:text-amber-500 transition-colors text-sm">Browse All</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-300 mb-5">Contact Info</h4>
              <ul className="space-y-3 text-sm">
                <li className="text-stone-400">123 Real Estate Blvd<br />City, State 12345</li>
                <li><a href="tel:+1234567890" className="text-stone-400 hover:text-amber-500 transition-colors">+1 (234) 567-890</a></li>
                <li><a href="mailto:info@meridianproperties.com" className="text-stone-400 hover:text-amber-500 transition-colors break-all">info@meridianproperties.com</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-stone-500">© {new Date().getFullYear()} Meridian Properties. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-stone-500">
              <a href="#" className="hover:text-stone-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-stone-400 transition-colors">Terms of Service</a>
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
