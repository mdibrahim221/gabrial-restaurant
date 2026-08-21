import React from 'react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  Calendar, 
  Utensils, 
  Sparkles, 
  Compass, 
  Wine, 
  HeartHandshake, 
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenSommelier: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenSommelier }) => {
  return (
    <section id="hero-section" className="relative pt-28 pb-16 overflow-hidden bg-[#FAF9F6] text-[#1A1A1A] border-b border-black/10">
      
      {/* Decorative Warm Organic Background Blobs */}
      <div className="absolute top-10 right-1/4 w-96 h-96 rounded-full bg-[#D4C4B5] opacity-25 blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#EAE7E1] opacity-60 blur-2xl pointer-events-none -z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Title Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-black/10 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-sans font-bold opacity-60 block mb-2">
              Barcelona • Ciutat Vella • Placeta del Pi
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif italic font-black tracking-tighter leading-none text-[#1A1A1A]">
              GABRIEL
            </h1>
            <p className="font-serif italic text-xl sm:text-2xl text-[#C05621] mt-2">
              Seafood, Tapas & World-Renowned Paellas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenReservation}
              id="hero-reserve-btn"
              className="pill-btn px-7 py-3 text-xs uppercase tracking-widest font-bold bg-[#1A1A1A] text-[#FAF9F6] hover:bg-[#C05621] hover:text-white hover:border-[#C05621] shadow-sm flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#D48806]" />
              <span>Reserve a Table</span>
            </button>

            <a
              href="#menu"
              id="hero-menu-btn"
              className="pill-btn px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-[#1A1A1A] hover:text-white flex items-center gap-2 text-[#1A1A1A]"
            >
              <Utensils className="w-4 h-4 text-[#C05621]" />
              <span>View Menu</span>
            </a>

            <button
              onClick={onOpenSommelier}
              id="hero-sommelier-btn"
              className="pill-btn px-5 py-3 text-xs uppercase tracking-widest font-bold border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Sommelier</span>
            </button>
          </div>
        </div>

        {/* 3-Column Artistic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-serif font-bold text-[#1A1A1A]">4.7</span>
                <div className="flex text-[#D48806] text-xl">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span className="text-xs uppercase tracking-widest font-sans font-bold opacity-60">
                  (11,014+ Reviews)
                </span>
              </div>

              <p className="text-xs uppercase tracking-[0.2em] font-sans leading-relaxed text-[#1A1A1A] opacity-75">
                Authentic Mediterranean kitchen specialized in the art of Seafood, Tapas, and the world-renowned Barcelona Paella. Located in the historic heart of Placeta del Pi.
              </p>

              {/* Signature Dishes List with Artistic Hairlines */}
              <div className="pt-4 space-y-3">
                <div className="flex justify-between items-center border-b border-black/10 pb-2">
                  <span className="text-sm font-serif italic text-[#1A1A1A]">Seafood Paella Gabriel</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold text-[#C05621]">Signature</span>
                </div>
                <div className="flex justify-between items-center border-b border-black/10 pb-2">
                  <span className="text-sm font-serif italic text-[#1A1A1A]">Cazuela de Mariscos</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold text-[#1B4F72]">Popular</span>
                </div>
                <div className="flex justify-between items-center border-b border-black/10 pb-2">
                  <span className="text-sm font-serif italic text-[#1A1A1A]">Crema Catalana Caramelizada</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold text-[#D48806]">Classic</span>
                </div>
                <div className="flex justify-between items-center border-b border-black/10 pb-2">
                  <span className="text-sm font-serif italic text-[#1A1A1A]">Sangria de Cava con Frutos Rojos</span>
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold text-[#C05621]">Favorite</span>
                </div>
              </div>
            </div>

            {/* Balearic Sea Navy Block with Asymmetric Top-Right Curve */}
            <div className="bg-[#1B4F72] text-[#FAF9F6] p-8 rounded-2xl sm:rounded-tr-[80px] shadow-md">
              <span className="text-[10px] uppercase tracking-widest block mb-2 opacity-70 font-sans font-bold">
                Daily Fresh Catch
              </span>
              <h2 className="font-serif italic text-2xl sm:text-3xl leading-snug">
                From the Balearic Sea to your plate.
              </h2>
              <p className="text-xs text-[#FAF9F6]/80 mt-2 font-sans">
                Wild prawns, razor clams, mussels & local cuttlefish prepared fresh to order.
              </p>
            </div>
          </div>

          {/* Center Main Feature Column (5 cols) */}
          <div className="lg:col-span-5 relative flex">
            <div className="relative w-full bg-[#EAE7E1] rounded-3xl overflow-hidden border border-black/10 flex flex-col justify-between p-8 sm:p-10 text-center shadow-sm">
              
              <div className="w-full">
                <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-[#1A1A1A] opacity-60 block mb-4">
                  Google Verified Diner Review
                </span>
                <div className="w-24 h-[1px] bg-black/20 mx-auto mb-6"></div>
                <blockquote className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#1A1A1A] mb-4">
                  “Nice place to sit and eat, food is fresh and tasty, paella is extraordinary.”
                </blockquote>
                <p className="font-sans text-xs uppercase tracking-widest text-[#1A1A1A] opacity-70 font-semibold">
                  — Vanja Šajić, Google Local Guide (Top Reviewer)
                </p>
                <div className="w-24 h-[1px] bg-black/20 mx-auto mt-6"></div>
              </div>

              {/* Center Gastronomy Image with Artistic Overlay */}
              <div className="my-6 relative rounded-2xl overflow-hidden h-44 sm:h-52 border border-black/10 group">
                <img
                  src="https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1200&q=85"
                  alt="Seafood Paella Gabriel Barcelona"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-between p-4 text-white">
                  <span className="text-xs font-serif italic">Placeta del Pi Terrace Seating</span>
                  <span className="text-[10px] uppercase tracking-wider font-sans bg-[#C05621] px-2 py-0.5 rounded-full font-bold">
                    Freshly Simmered
                  </span>
                </div>
              </div>

              {/* Rotated Artistic Stamp Badges */}
              <div className="flex justify-center items-center gap-4 pt-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C05621] flex items-center justify-center text-white italic text-xs sm:text-sm rotate-[-15deg] shadow-md font-serif font-bold">
                  Paella
                </div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1B4F72] flex items-center justify-center text-white italic text-xs sm:text-sm rotate-[10deg] shadow-md font-serif font-bold">
                  Sangria
                </div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-black bg-[#FAF9F6] text-[#1A1A1A] flex items-center justify-center italic text-xs sm:text-sm rotate-[-5deg] shadow-sm font-serif font-bold">
                  Tapas
                </div>
              </div>

            </div>
          </div>

          {/* Right Column / Metadata & Vertical Note (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between text-left lg:text-right border-t lg:border-t-0 lg:border-l border-black/10 pt-6 lg:pt-0 lg:pl-8">
            
            <div className="hidden lg:block">
              <div className="vertical-text font-sans text-[10px] uppercase tracking-[0.4em] text-[#1A1A1A] opacity-40 ml-auto mr-0 h-32">
                Established in Barcelona • 08002
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1A1A1A] mb-1">
                  Location
                </h4>
                <p className="text-sm font-serif italic text-[#1A1A1A] opacity-80 leading-snug">
                  Placeta del Pi, 5<br />
                  Ciutat Vella, 08002 Barcelona
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1A1A1A] mb-1">
                  Direct Contact
                </h4>
                <p className="text-sm font-serif italic text-[#1A1A1A] opacity-80">
                  <a href={`tel:${RESTAURANT_INFO.phoneClean}`} className="hover:text-[#C05621]">
                    +34 650 87 92 65
                  </a>
                  <br />
                  <span className="text-xs font-sans text-[#1B4F72] not-italic">gabriel-bcn.com</span>
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-[#1A1A1A] mb-1">
                  Service Hours
                </h4>
                <p className="text-sm font-serif italic text-[#1A1A1A] opacity-80">
                  Daily 12:00 – 00:00 (Midnight)<br />
                  <span className="text-[11px] font-sans uppercase tracking-wider text-[#2E7D32] not-italic font-bold">Open 7 Days a Week</span>
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="#location"
                  className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider font-bold text-[#C05621] hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Map & Walking Route</span>
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Feature Badges Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-black/10 text-xs font-sans uppercase tracking-widest">
          <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#EAE7E1] border border-black/5">
            <div className="w-8 h-8 rounded-full bg-[#1B4F72] text-white flex items-center justify-center text-xs">
              🏛️
            </div>
            <div>
              <span className="font-bold block text-[#1A1A1A]">Placeta del Pi</span>
              <span className="text-[10px] opacity-60 normal-case">Facing 14th C. Basilica</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#EAE7E1] border border-black/5">
            <div className="w-8 h-8 rounded-full bg-[#C05621] text-white flex items-center justify-center text-xs">
              🥘
            </div>
            <div>
              <span className="font-bold block text-[#1A1A1A]">Authentic Paella</span>
              <span className="text-[10px] opacity-60 normal-case">Simmered saffron rice</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#EAE7E1] border border-black/5">
            <div className="w-8 h-8 rounded-full bg-[#D48806] text-white flex items-center justify-center text-xs">
              🍷
            </div>
            <div>
              <span className="font-bold block text-[#1A1A1A]">Artisan Sangria</span>
              <span className="text-[10px] opacity-60 normal-case">Cava & Red Wine 1L Pitchers</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#EAE7E1] border border-black/5">
            <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-xs">
              ⭐
            </div>
            <div>
              <span className="font-bold block text-[#1A1A1A]">LGBTQ+ Friendly</span>
              <span className="text-[10px] opacity-60 normal-case">Warm Gothic Quarter welcome</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

