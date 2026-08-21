import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Navigation, 
  Copy, 
  Check, 
  ExternalLink, 
  Car, 
  Compass, 
  Footprints, 
  Train,
  HeartHandshake,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { RESTAURANT_INFO, POPULAR_TIMES_DATA } from '../data/restaurantData';

export const LocationAndHours: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [selectedDay, setSelectedDay] = useState('Fridays');

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(RESTAURANT_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const days = ['Fridays', 'Saturdays', 'Sundays', 'Weekdays'];

  return (
    <section id="location" className="py-20 bg-[#FAF9F6] text-[#1A1A1A] relative border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#EAE7E1] border border-black/10 text-[#1B4F72] text-xs font-bold uppercase tracking-widest mb-3 font-sans">
            <MapPin className="w-3.5 h-3.5" />
            <span>Ciutat Vella · Gothic Quarter (Barri Gòtic)</span>
          </div>
          <h2 className="font-serif italic text-4xl sm:text-6xl font-black text-[#1A1A1A] tracking-tight mb-4">
            Location, Hours & Popular Times
          </h2>
          <p className="text-[#1A1A1A]/75 text-sm sm:text-base leading-relaxed font-sans">
            Find us situated on the picturesque stone square of <span className="text-[#1A1A1A] font-bold">Placeta del Pi</span>, right beside the majestic 14th-century Gothic Basilica.
          </p>
          <div className="w-24 h-[1px] bg-black/15 mx-auto mt-6"></div>
        </div>

        {/* Location & Map Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Left Contact & Details Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-6">
            
            <div className="space-y-6">
              {/* Address with copy button */}
              <div>
                <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/60 font-bold block mb-2 font-sans">
                  Official Restaurant Address
                </span>
                <div className="p-4 rounded-2xl bg-[#EAE7E1] border border-black/10 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#C05621] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-[#1A1A1A] leading-snug font-sans">
                        {RESTAURANT_INFO.address}
                      </p>
                      <p className="text-xs text-[#C05621] mt-1 font-serif italic">
                        Plus Code: <span className="font-mono font-bold not-italic">{RESTAURANT_INFO.plusCode}</span>
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyAddress}
                    className="p-2 rounded-full bg-[#FAF9F6] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white transition-colors flex-shrink-0 border border-black/10"
                    title="Copy Address"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#2E7D32]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Hours of Operation */}
              <div>
                <span className="text-xs uppercase tracking-widest text-[#1A1A1A]/60 font-bold block mb-2 font-sans">
                  Service Hours (Daily)
                </span>
                <div className="p-4 rounded-2xl bg-[#EAE7E1] border border-black/10 space-y-2 text-xs font-sans">
                  <div className="flex items-center justify-between">
                    <span className="text-[#1A1A1A]/80 font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#2E7D32]" /> Monday – Sunday:
                    </span>
                    <span className="text-[#1A1A1A] font-bold">12:00 PM – 12:00 AM (Midnight)</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#1A1A1A]/60 pt-1 border-t border-black/10">
                    <span>Confirmed by business</span>
                    <span className="text-[#2E7D32] font-bold">Open 7 Days a Week</span>
                  </div>
                </div>
              </div>

              {/* Direct Telephone & Features */}
              <div className="grid grid-cols-2 gap-3 font-sans">
                <a
                  href={`tel:${RESTAURANT_INFO.phoneClean}`}
                  className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10 hover:border-[#C05621] transition-colors group block"
                >
                  <span className="text-[11px] text-[#1A1A1A]/60 block mb-1">Direct Telephone</span>
                  <span className="text-xs font-bold text-[#1A1A1A] group-hover:text-[#C05621] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C05621]" />
                    {RESTAURANT_INFO.phone}
                  </span>
                </a>

                <div className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10">
                  <span className="text-[11px] text-[#1A1A1A]/60 block mb-1">Average Spend</span>
                  <span className="text-xs font-bold text-[#C05621]">
                    €20–30 per person
                  </span>
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 text-xs font-sans">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F6] text-[#C05621] border border-black/10 text-[11px] font-semibold">
                  <HeartHandshake className="w-3.5 h-3.5" /> LGBTQ+ Friendly
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F6] text-[#1B4F72] border border-black/10 text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" /> Terrace Dining
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF9F6] text-[#2E7D32] border border-black/10 text-[11px] font-semibold">
                  Takeaway & Delivery
                </span>
              </div>
            </div>

            {/* Google Maps External Button */}
            <a
              href="https://maps.google.com/?q=Placeta+del+Pi+5+08002+Barcelona+Spain"
              target="_blank"
              rel="noreferrer"
              className="pill-btn w-full py-3.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 font-sans"
            >
              <Navigation className="w-4 h-4 text-[#D48806]" />
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

          </div>

          {/* Right Interactive Location Guide & Map View (7 cols) */}
          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl border border-black/10 p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-6">
            
            {/* Visual Simulated Map Header with Gothic Pin */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#EAE7E1] border border-black/10 group">
              <img
                src="https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80"
                alt="Placeta del Pi and Santa Maria del Pi Basilica Barcelona"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

              {/* Map Floating Pin Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#C05621]/30 animate-ping absolute"></span>
                  <div className="w-12 h-12 rounded-full bg-[#C05621] text-white flex items-center justify-center shadow-lg border-2 border-white relative z-10">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>
                <div className="mt-2 px-3 py-1 rounded-full bg-[#FAF9F6]/95 backdrop-blur-md border border-black/15 text-[#1A1A1A] text-xs font-bold shadow-md font-sans">
                  Restaurant Gabriel · Placeta del Pi, 5
                </div>
              </div>

              {/* Landmark quick badges */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-[#1A1A1A] bg-[#FAF9F6]/90 backdrop-blur-md p-2.5 rounded-full border border-black/10 font-sans">
                <span className="flex items-center gap-1 font-semibold">
                  ⛪ Basílica de Santa Maria del Pi (0 min)
                </span>
                <span className="flex items-center gap-1 font-semibold">
                  🚶 La Rambla (2 min walk)
                </span>
              </div>
            </div>

            {/* How to Reach Us Walking & Transit Steps */}
            <div>
              <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A]/60 font-bold mb-3 font-sans">
                How to Reach Us on Foot & Metro
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
                
                <div className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10">
                  <div className="flex items-center gap-2 text-[#1A1A1A] font-bold mb-1">
                    <Train className="w-4 h-4 text-[#2E7D32]" />
                    <span>L3 Liceu Metro</span>
                  </div>
                  <p className="text-[#1A1A1A]/70 text-[11px] leading-relaxed">
                    Exit at Liceu (Green Line), walk 200m down Carrer de Cardenal Casañas straight into Placeta del Pi (3 min).
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10">
                  <div className="flex items-center gap-2 text-[#1A1A1A] font-bold mb-1">
                    <Footprints className="w-4 h-4 text-[#C05621]" />
                    <span>From La Rambla</span>
                  </div>
                  <p className="text-[#1A1A1A]/70 text-[11px] leading-relaxed">
                    Turn off La Rambla at Carrer de la Boqueria / Carrer del Pi, following the Gothic alley into the church square (2 min).
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#EAE7E1] border border-black/10">
                  <div className="flex items-center gap-2 text-[#1A1A1A] font-bold mb-1">
                    <Compass className="w-4 h-4 text-[#1B4F72]" />
                    <span>Plaça de Catalunya</span>
                  </div>
                  <p className="text-[#1A1A1A]/70 text-[11px] leading-relaxed">
                    Stroll down Portal de l’Àngel and Carrer de la Cucurulla straight to Placeta del Pi (7 min pleasant walk).
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Popular Times Google Breakdown Chart */}
        <div className="bg-[#FFFFFF] rounded-3xl border border-black/10 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-black/10">
            <div>
              <div className="flex items-center gap-2 text-[#1A1A1A] font-serif italic text-2xl font-bold">
                <TrendingUp className="w-5 h-5 text-[#C05621]" />
                <span>Popular Dining Times (Google Maps Data)</span>
              </div>
              <p className="text-xs text-[#1A1A1A]/65 mt-0.5 font-sans">
                Typical busyness based on visits to Restaurant Gabriel Barcelona
              </p>
            </div>

            {/* Day Selector */}
            <div className="flex items-center gap-1 bg-[#EAE7E1] p-1 rounded-full border border-black/10">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all font-sans ${
                    selectedDay === day
                      ? 'bg-[#1A1A1A] text-white shadow-sm'
                      : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Bar Chart Representation */}
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 sm:gap-3 items-end h-44 pt-6 font-sans">
            {POPULAR_TIMES_DATA.map((slot) => {
              const heightPct = Math.max(15, slot.busyLevel);
              const isPeak = slot.busyLevel >= 85;

              return (
                <div key={slot.hour} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                  {/* Tooltip on hover */}
                  <span className="text-[10px] font-bold text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity bg-[#EAE7E1] px-1.5 py-0.5 rounded-full border border-black/10">
                    {slot.busyLevel}%
                  </span>

                  {/* Bar */}
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-lg transition-all duration-300 ${
                      isPeak
                        ? 'bg-[#C05621] shadow-sm'
                        : 'bg-[#1B4F72]/30 group-hover:bg-[#1B4F72]/60'
                    }`}
                  ></div>

                  {/* Hour Label */}
                  <span className="text-[10px] sm:text-xs font-semibold text-[#1A1A1A]/70 whitespace-nowrap">
                    {slot.hour}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between text-[11px] text-[#1A1A1A]/70 pt-3 border-t border-black/10 font-sans">
            <span>💡 <strong>Pro Tip:</strong> Lunch rush peaks around 2:00 PM; Dinner terrace atmosphere is most vibrant between 8:30 PM and 10:30 PM.</span>
            <span className="text-[#C05621] font-bold">Reserve early to guarantee outdoor terrace seating!</span>
          </div>
        </div>

      </div>
    </section>
  );
};
