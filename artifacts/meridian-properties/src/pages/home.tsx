import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Bed, Bath, ArrowRight, Menu, X, Star } from 'lucide-react';

import heroBg from '@assets/generated_images/hero-estate.jpg';
import listing1 from '@assets/generated_images/listing-1.jpg';
import listing2 from '@assets/generated_images/listing-2.jpg';
import listing3 from '@assets/generated_images/listing-3.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-white/95 backdrop-blur-md text-primary border-gray-200 py-4' : 'bg-transparent text-white border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-serif text-2xl tracking-widest uppercase flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Meridian
            <span className={`italic text-xl ml-1 ${scrolled ? 'text-primary/70' : 'text-white/70'}`}>Properties</span>
          </div>
          <div className="hidden md:flex space-x-10 text-xs tracking-[0.2em] uppercase font-medium">
            <button onClick={() => scrollTo('portfolio')} className="hover:opacity-60 transition-opacity">Portfolio</button>
            <button onClick={() => scrollTo('philosophy')} className="hover:opacity-60 transition-opacity">Philosophy</button>
            <button onClick={() => scrollTo('testimonials')} className="hover:opacity-60 transition-opacity">Testimonials</button>
            <button onClick={() => scrollTo('contact')} className="hover:opacity-60 transition-opacity">Contact</button>
          </div>
          <button className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-center space-y-8 text-primary"
          >
            <button className="absolute top-6 right-6" onClick={() => setMobileMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            <button onClick={() => scrollTo('portfolio')} className="text-2xl font-serif tracking-widest uppercase hover:opacity-60 transition-opacity">Portfolio</button>
            <button onClick={() => scrollTo('philosophy')} className="text-2xl font-serif tracking-widest uppercase hover:opacity-60 transition-opacity">Philosophy</button>
            <button onClick={() => scrollTo('testimonials')} className="text-2xl font-serif tracking-widest uppercase hover:opacity-60 transition-opacity">Testimonials</button>
            <button onClick={() => scrollTo('contact')} className="text-2xl font-serif tracking-widest uppercase hover:opacity-60 transition-opacity">Contact</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img src={heroBg} alt="Luxury Estate" className="w-full h-full object-cover origin-center animate-[slowZoom_25s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 text-center px-6 mt-8 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mb-8"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-white/90 font-semibold">Ultra-Luxury Real Estate</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-[6.5rem] text-white font-serif tracking-tight leading-[1.05] mb-8"
        >
          Curating the <br className="hidden md:block"/> 
          <span className="relative inline-block">
            <span className="italic font-light bg-gradient-to-r from-white via-white/95 to-white/90 bg-clip-text text-transparent">Extraordinary</span>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.8, delay: 1.5, ease: "easeInOut" }}
              className="absolute -bottom-2 left-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent"
            />
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-white/85 text-lg md:text-2xl font-light tracking-wide max-w-3xl mx-auto mb-20 md:mb-28 leading-relaxed"
        >
          Exclusive estates and unparalleled white-glove service for the world's most discerning clientele.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <button 
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-10 py-5 bg-white text-primary font-semibold text-sm tracking-[0.15em] uppercase overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-white/20"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-10 py-5 bg-transparent text-white font-semibold text-sm tracking-[0.15em] uppercase border-2 border-white/30 backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              <span className="flex items-center gap-3">
                Schedule Consultation
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="absolute bottom-0 left-0 w-full px-4 md:px-6 translate-y-1/2 z-20"
      >
        <div className="bg-white/95 backdrop-blur-md max-w-6xl mx-auto flex flex-col md:flex-row shadow-2xl items-end border border-gray-100/50 overflow-hidden">
          <div className="flex-1 w-full p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100 group hover:bg-gray-50/50 transition-colors">
            <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 block font-semibold transition-colors group-focus-within:text-primary">Location</label>
            <div className="relative flex items-center">
              <MapPin className="absolute left-0 w-4 h-4 text-gray-400 transition-colors group-focus-within:text-primary" />
              <input type="text" placeholder="City or Neighborhood" className="w-full bg-transparent pl-8 py-1 text-primary text-lg md:text-xl font-serif outline-none placeholder:text-gray-300" />
            </div>
          </div>
          <div className="flex-1 w-full p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100 group hover:bg-gray-50/50 transition-colors">
             <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 block font-semibold transition-colors group-focus-within:text-primary">Property Style</label>
             <select className="w-full bg-transparent py-1 text-primary text-lg md:text-xl font-serif outline-none appearance-none cursor-pointer">
               <option>All Styles</option>
               <option>Historic Estate</option>
               <option>Modern Villa</option>
               <option>Penthouse</option>
             </select>
          </div>
          <div className="flex-1 w-full p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-100 group hover:bg-gray-50/50 transition-colors">
             <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-3 block font-semibold transition-colors group-focus-within:text-primary">Min Price</label>
             <select className="w-full bg-transparent py-1 text-primary text-lg md:text-xl font-serif outline-none appearance-none cursor-pointer">
               <option>No Minimum</option>
               <option>$10,000,000</option>
               <option>$20,000,000</option>
               <option>$50,000,000</option>
             </select>
          </div>
          <a href="/properties" className="bg-primary text-white p-6 md:px-14 md:py-[4.2rem] hover:bg-primary/90 transition-all duration-300 flex items-center justify-center h-full group w-full md:w-auto hover:shadow-lg">
             <Search className="w-5 h-5 md:mr-0 mr-3 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
             <span className="text-xs tracking-widest uppercase font-medium md:hidden">Search Properties</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}

const listings = [
  { id: 1, title: "The Belvedere Estate", location: "Beverly Hills, California", price: "$24,500,000", beds: 7, baths: 9, image: listing1 },
  { id: 2, title: "Skyline Penthouse", location: "Manhattan, New York", price: "$18,250,000", beds: 4, baths: 5, image: listing2 },
  { id: 3, title: "Villa Azure", location: "Amalfi Coast, Italy", price: "$32,000,000", beds: 6, baths: 8, image: listing3 }
];

function FeaturedListings() {
  return (
    <section id="portfolio" className="py-32 pt-48 md:py-48 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">Exclusive Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary tracking-tight">A Collection of Distinction</h3>
          </div>
          <a href="/properties" className="text-xs tracking-[0.2em] uppercase font-medium flex items-center group mt-8 md:mt-0 text-primary">
            View All Properties <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
          </a>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {listings.map(listing => (
            <motion.div key={listing.id} variants={fadeUp} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-gray-100">
                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
              </div>
              <div className="flex justify-between items-start mb-3">
                <h4 className="text-2xl font-serif text-primary pr-4">{listing.title}</h4>
                <span className="text-lg font-medium text-primary whitespace-nowrap">{listing.price}</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">{listing.location}</p>
              <div className="flex items-center text-xs tracking-widest uppercase text-gray-400 space-x-6 border-t border-gray-200 pt-4">
                <div className="flex items-center"><Bed className="w-3 h-3 mr-2 opacity-70" /> {listing.beds} Beds</div>
                <div className="flex items-center"><Bath className="w-3 h-3 mr-2 opacity-70" /> {listing.baths} Baths</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section id="philosophy" className="py-32 md:py-48 px-6 bg-primary text-primary-foreground text-center">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.2] italic mb-12 text-white/90">
          "True luxury is found in the details—discreetly managed, flawlessly executed, and deeply personal."
        </h2>
        <div className="flex flex-col items-center">
          <div className="w-12 h-[1px] bg-white/30 mb-8"></div>
          <p className="text-xs tracking-[0.2em] uppercase text-white/60 font-semibold">The Meridian Standard</p>
        </div>
      </motion.div>
    </section>
  );
}

const testimonials = [
  {
    id: 1,
    quote: "Meridian Properties operates with a level of discretion and mastery that is simply unmatched. They didn't just find us a home; they secured a legacy.",
    author: "Alexander W.",
    role: "Private Equity Executive",
    rating: 5,
    location: "Manhattan Penthouse"
  },
  {
    id: 2,
    quote: "The gold standard of real estate. Their global network and private access to off-market estates made the impossible, seamless.",
    author: "Victoria H.",
    role: "Tech Entrepreneur",
    rating: 5,
    location: "Beverly Hills Estate"
  },
  {
    id: 3,
    quote: "Exceptional attention to detail and unparalleled market knowledge. The team navigated our complex international purchase with grace and precision.",
    author: "Dr. James L.",
    role: "Medical Director",
    rating: 5,
    location: "Hamptons Waterfront"
  },
  {
    id: 4,
    quote: "A bespoke experience from start to finish. Meridian understood our family's unique needs and delivered beyond our highest expectations.",
    author: "Caroline M.",
    role: "Art Collector",
    rating: 5,
    location: "Aspen Mountain Retreat"
  },
  {
    id: 5,
    quote: "World-class professionalism and access to properties you won't find anywhere else. Their discretion and expertise are second to none.",
    author: "Robert K.",
    role: "Hedge Fund Manager",
    rating: 5,
    location: "Miami Beach Residence"
  },
  {
    id: 6,
    quote: "The caliber of service is extraordinary. Every detail was handled with the utmost care, making what could have been stressful, absolutely effortless.",
    author: "Isabella R.",
    role: "Fashion Executive",
    rating: 5,
    location: "Tribeca Loft"
  }
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'}`}
        />
      ))}
    </div>
  );
}

function Founder() {
  return (
    <section className="py-32 md:py-48 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center"
        >
          <motion.div variants={fadeUp} className="lg:w-5/12">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop" 
                alt="Jonathan Meridian" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div variants={fadeUp} className="lg:w-7/12">
            <h2 className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
              Our Founder
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-6">
              Jonathan Meridian
            </h3>
            <p className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-8 font-medium">
              Founder & Principal Broker
            </p>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                With over two decades of experience in luxury real estate, Jonathan Meridian has established himself as one of the most trusted advisors to ultra-high-net-worth individuals and families worldwide.
              </p>
              <p>
                After graduating from Harvard Business School and spending his early career in private equity, Jonathan recognized an opportunity to elevate the standards of luxury real estate services. He founded Meridian Properties with a singular vision: to provide unparalleled discretion, expertise, and access to the world's most discerning clientele.
              </p>
              <p>
                Under his leadership, Meridian Properties has facilitated over $4.2 billion in luxury transactions, serving Fortune 500 executives, entertainment icons, and international royalty. Jonathan's global network and commitment to excellence have made Meridian Properties the gold standard in ultra-luxury real estate.
              </p>
              <p className="text-sm italic text-gray-500 pt-4 border-t border-gray-200">
                "True luxury isn't about ostentation—it's about understanding what matters most to each client and delivering beyond their expectations with absolute discretion."
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-32 md:py-48 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24 mb-20">
          <div className="md:w-1/3 flex flex-col justify-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4"
            >
              Client Endorsements
            </motion.h2>
            <motion.h3
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-4xl md:text-5xl font-serif text-primary mb-6 tracking-tight"
            >
              Trusted by the Elite
            </motion.h3>
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-gray-500 leading-relaxed text-sm md:text-base mb-8"
            >
              Our clients demand perfection. We deliver legacy. Hear from those who have experienced the Meridian difference.
            </motion.p>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-white p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-5xl font-serif text-primary">5.0</div>
                <div>
                  <StarRating rating={5} />
                  <p className="text-xs text-gray-400 mt-1 tracking-wider">Based on 127+ reviews</p>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-widest uppercase text-gray-400 w-16">Service</span>
                  <div className="flex-1 h-1.5 bg-gray-100 overflow-hidden">
                    <div className="h-full bg-primary w-full"></div>
                  </div>
                  <span className="text-xs font-semibold text-primary">5.0</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-widest uppercase text-gray-400 w-16">Quality</span>
                  <div className="flex-1 h-1.5 bg-gray-100 overflow-hidden">
                    <div className="h-full bg-primary w-full"></div>
                  </div>
                  <span className="text-xs font-semibold text-primary">5.0</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-widest uppercase text-gray-400 w-16">Value</span>
                  <div className="flex-1 h-1.5 bg-gray-100 overflow-hidden">
                    <div className="h-full bg-primary w-[98%]"></div>
                  </div>
                  <span className="text-xs font-semibold text-primary">4.9</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: index * 0.1 }}
                className={`bg-white p-8 lg:p-10 shadow-sm relative group hover:shadow-lg transition-all duration-500 ${index % 2 === 1 ? 'md:mt-12' : ''}`}
              >
                <div className="text-6xl font-serif text-gray-100 absolute top-4 left-6 group-hover:text-gray-200 transition-colors">"</div>
                <div className="mb-4 relative z-10">
                  <StarRating rating={testimonial.rating} />
                </div>
                <p className="text-gray-600 relative z-10 italic mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="relative z-10">
                  <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-primary mb-1">
                    — {testimonial.author}
                  </p>
                  <p className="text-[9px] tracking-[0.15em] uppercase text-gray-400">
                    {testimonial.role}
                  </p>
                  <p className="text-[9px] tracking-[0.15em] uppercase text-gray-300 mt-1">
                    {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-32 md:py-48 px-6 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-5/12">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-400 mb-4">
            Connect
          </motion.h2>
          <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-4xl md:text-5xl font-serif text-primary mb-8 tracking-tight">
            Initiate a Conversation
          </motion.h3>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-gray-500 text-lg mb-12 leading-relaxed">
            Whether acquiring or divesting a luxury asset, allow our principals to provide a confidential consultation tailored to your unique requirements.
          </motion.p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6 text-sm text-gray-500">
            <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-400 mb-1">Private Office</span>
              <span className="text-primary font-medium">+1 (800) 555-0199</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-400 mb-1">Email</span>
              <span className="text-primary font-medium">inquiries@meridianestates.com</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-gray-400 mb-1">Headquarters</span>
              <span className="text-primary font-medium">450 Park Avenue, New York, NY</span>
            </div>
          </motion.div>
        </div>
        
        <div className="lg:w-7/12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center p-16 bg-secondary/50 text-center animate-in fade-in zoom-in duration-500">
                 <h4 className="text-3xl font-serif text-primary mb-4">Inquiry Received</h4>
                 <p className="text-gray-500">A principal will be in touch with you shortly to begin our conversation.</p>
              </div>
            ) : (
              <form className="space-y-10" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="relative group">
                    <input type="text" id="firstName" required className="peer w-full bg-transparent border-b border-gray-300 py-3 px-0 text-primary placeholder-transparent focus:outline-none focus:border-primary transition-colors font-medium" placeholder="First Name" />
                    <label htmlFor="firstName" className="absolute left-0 -top-4 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary cursor-text">First Name</label>
                  </div>
                  <div className="relative group">
                    <input type="text" id="lastName" required className="peer w-full bg-transparent border-b border-gray-300 py-3 px-0 text-primary placeholder-transparent focus:outline-none focus:border-primary transition-colors font-medium" placeholder="Last Name" />
                    <label htmlFor="lastName" className="absolute left-0 -top-4 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary cursor-text">Last Name</label>
                  </div>
                </div>
                <div className="relative group">
                  <input type="email" id="email" required className="peer w-full bg-transparent border-b border-gray-300 py-3 px-0 text-primary placeholder-transparent focus:outline-none focus:border-primary transition-colors font-medium" placeholder="Email Address" />
                  <label htmlFor="email" className="absolute left-0 -top-4 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary cursor-text">Email Address</label>
                </div>
                <div className="relative group">
                  <input type="tel" id="phone" className="peer w-full bg-transparent border-b border-gray-300 py-3 px-0 text-primary placeholder-transparent focus:outline-none focus:border-primary transition-colors font-medium" placeholder="Phone Number (Optional)" />
                  <label htmlFor="phone" className="absolute left-0 -top-4 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary cursor-text">Phone Number (Optional)</label>
                </div>
                <div className="relative group">
                  <textarea id="message" required rows={4} className="peer w-full bg-transparent border-b border-gray-300 py-3 px-0 text-primary placeholder-transparent focus:outline-none focus:border-primary transition-colors resize-none font-medium" placeholder="How may we assist you?"></textarea>
                  <label htmlFor="message" className="absolute left-0 -top-4 text-xs text-gray-400 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-sm peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary cursor-text">How may we assist you?</label>
                </div>
                <button type="submit" className="bg-primary text-white px-12 py-5 tracking-[0.2em] uppercase text-xs font-semibold hover:bg-primary/90 transition-colors w-full md:w-auto">
                  Request Consultation
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="font-serif text-3xl tracking-widest uppercase mb-6">
              Meridian<span className="italic text-2xl ml-1 text-white/70">Properties</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-md mb-6">
              Curating extraordinary estates and delivering unparalleled white-glove service for the world's most discerning clientele.
            </p>
            <div className="text-[10px] tracking-[0.2em] text-white/50 uppercase font-semibold">
              Discretion. Excellence. Heritage.
            </div>
          </div>
          
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-white transition-colors text-sm">Portfolio</button></li>
              <li><button onClick={() => document.getElementById('philosophy')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-white transition-colors text-sm">Philosophy</button></li>
              <li><button onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-white transition-colors text-sm">Testimonials</button></li>
              <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="text-white/60 hover:text-white transition-colors text-sm">Contact</button></li>
              <li><a href="/properties" className="text-white/60 hover:text-white transition-colors text-sm">Properties</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="text-white/60">450 Park Avenue<br />New York, NY</li>
              <li><a href="tel:+18005550199" className="text-white/60 hover:text-white transition-colors">+1 (800) 555-0199</a></li>
              <li><a href="mailto:inquiries@meridianestates.com" className="text-white/60 hover:text-white transition-colors break-all">inquiries@meridianestates.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-white/40">
            © {new Date().getFullYear()} Meridian Properties. All rights reserved.
          </div>
          <div className="flex gap-8 text-xs text-white/40">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen font-sans bg-background text-primary selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedListings />
      <Philosophy />
      <Founder />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}