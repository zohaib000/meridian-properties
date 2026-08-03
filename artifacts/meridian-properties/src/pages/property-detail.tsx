import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRoute, Link } from 'wouter';
import { MapPin, Bed, Bath, Home, Calendar, Maximize2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { properties } from '@/data/properties';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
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

export default function PropertyDetail() {
  const [, params] = useRoute('/properties/:id');
  const propertyId = params?.id ? parseInt(params.id) : null;
  const property = properties.find(p => p.id === propertyId);
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  if (!property) {
    return (
      <main className="min-h-screen font-sans bg-background text-primary">
        <Navbar />
        <div className="pt-32 pb-16 px-6 text-center">
          <h1 className="text-4xl font-serif mb-4">Property Not Found</h1>
          <Link href="/properties" className="text-primary hover:opacity-60 transition-opacity">
            Back to Properties
          </Link>
        </div>
      </main>
    );
  }

  const gallery = property.gallery || [property.image];
  const amenities = property.amenities || property.features;
  const detailedDescription = property.detailedDescription || property.description;

  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="min-h-screen font-sans bg-background text-primary">
      <Navbar />

      <section className="pt-24">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Link href="/properties" className="inline-flex items-center text-sm text-gray-500 hover:text-primary transition-colors mb-6">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Properties
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-8"
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-6">
              <div>
                <span className="inline-block bg-primary/10 text-primary text-[10px] tracking-widest uppercase font-semibold px-3 py-1 mb-4">
                  {property.type}
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-primary tracking-tight mb-4">
                  {property.title}
                </h1>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>
              <div className="mt-4 lg:mt-0">
                <div className="text-right">
                  <div className="text-[10px] tracking-widest uppercase text-gray-400 mb-2 font-semibold">
                    Price
                  </div>
                  <div className="text-4xl font-serif text-primary">
                    {property.priceFormatted}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pb-8 border-b border-gray-200">
              <div className="flex flex-col">
                <div className="flex items-center text-primary mb-1">
                  <Bed className="w-4 h-4 mr-2" />
                  <span className="text-2xl font-serif">{property.beds}</span>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">Bedrooms</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-primary mb-1">
                  <Bath className="w-4 h-4 mr-2" />
                  <span className="text-2xl font-serif">{property.baths}</span>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">Bathrooms</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-primary mb-1">
                  <Home className="w-4 h-4 mr-2" />
                  <span className="text-2xl font-serif">{property.sqft.toLocaleString()}</span>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">Sq Ft</span>
              </div>
              {property.yearBuilt && (
                <div className="flex flex-col">
                  <div className="flex items-center text-primary mb-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span className="text-2xl font-serif">{property.yearBuilt}</span>
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">Year Built</span>
                </div>
              )}
              {property.lotSize && (
                <div className="flex flex-col">
                  <div className="flex items-center text-primary mb-1">
                    <Maximize2 className="w-4 h-4 mr-2" />
                    <span className="text-2xl font-serif">{property.lotSize}</span>
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-gray-400 font-semibold">Acres</span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
              <div 
                className="lg:col-span-3 aspect-[16/10] bg-gray-100 overflow-hidden cursor-pointer group relative"
                onClick={() => setIsGalleryOpen(true)}
              >
                <img
                  src={gallery[0]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
                {gallery.slice(1, 5).map((img, index) => (
                  <div 
                    key={index}
                    className="aspect-[4/3] lg:aspect-square bg-gray-100 overflow-hidden cursor-pointer group relative"
                    onClick={() => {
                      setSelectedImageIndex(index + 1);
                      setIsGalleryOpen(true);
                    }}
                  >
                    <img
                      src={img}
                      alt={`${property.title} - ${index + 2}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-end">
              <button 
                onClick={() => setIsGalleryOpen(true)}
                className="px-6 py-3 bg-primary text-white hover:bg-primary/90 transition-colors text-xs tracking-[0.2em] uppercase font-medium"
              >
                View All Photos ({gallery.length})
              </button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2"
            >
              <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
                About This Property
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {detailedDescription}
              </p>

              <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-6">
                Amenities & Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>

              {property.coordinates && (
                <div>
                  <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-6">
                    Location
                  </h2>
                  <div className="bg-gray-100 aspect-[16/9] flex items-center justify-center border border-gray-200">
                    <div className="text-center text-gray-400">
                      <MapPin className="w-12 h-12 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">Map View</p>
                      <p className="text-xs mt-1">
                        {property.coordinates.lat.toFixed(4)}, {property.coordinates.lng.toFixed(4)}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-secondary p-8 sticky top-28">
                <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-6">
                  Schedule a Viewing
                </h2>
                <form className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Phone</label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-600 mb-2 block">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none resize-none"
                      placeholder="Tell us about your preferences..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-primary text-white hover:bg-primary/90 transition-colors text-xs tracking-[0.2em] uppercase font-medium"
                  >
                    Request Information
                  </button>
                </form>
                <div className="mt-6 pt-6 border-t border-gray-300">
                  <p className="text-xs text-gray-500 text-center">
                    A member of our team will contact you within 24 hours
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {isGalleryOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-6 right-6 text-white hover:opacity-60 transition-opacity z-10"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            onClick={handlePrevImage}
            className="absolute left-6 text-white hover:opacity-60 transition-opacity z-10"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>
          
          <div className="w-full h-full flex items-center justify-center p-20">
            <img
              src={gallery[selectedImageIndex]}
              alt={`${property.title} - ${selectedImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          
          <button
            onClick={handleNextImage}
            className="absolute right-6 text-white hover:opacity-60 transition-opacity z-10"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm">
            {selectedImageIndex + 1} / {gallery.length}
          </div>
        </div>
      )}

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
