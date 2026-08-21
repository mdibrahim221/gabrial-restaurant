import React, { useState, useEffect } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  Mail, 
  ShieldCheck,
  Share2,
  CalendarPlus,
  Trash2,
  Utensils
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { ReservationData } from '../types';

interface ReservationSectionProps {
  onSuccessToast?: (msg: string) => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ onSuccessToast }) => {
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('20:30');
  const [seatingArea, setSeatingArea] = useState<'terrace' | 'indoor' | 'bar'>('terrace');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Casual Dining');
  const [specialRequests, setSpecialRequests] = useState('');
  
  const [submittedReservation, setSubmittedReservation] = useState<ReservationData | null>(null);
  const [savedReservations, setSavedReservations] = useState<ReservationData[]>([]);

  // Load stored reservations from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('gabriel_reservations');
      if (stored) {
        setSavedReservations(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
  }, []);

  const saveToStorage = (newList: ReservationData[]) => {
    setSavedReservations(newList);
    try {
      localStorage.setItem('gabriel_reservations', JSON.stringify(newList));
    } catch {
      // ignore
    }
  };

  const timeSlots = [
    { time: '12:30', label: '12:30 PM (Lunch)' },
    { time: '13:00', label: '1:00 PM (Lunch)' },
    { time: '13:30', label: '1:30 PM (Lunch)' },
    { time: '14:00', label: '2:00 PM (Peak Lunch)' },
    { time: '14:30', label: '2:30 PM (Lunch)' },
    { time: '15:00', label: '3:00 PM (Late Lunch)' },
    { time: '19:30', label: '7:30 PM (Early Dinner)' },
    { time: '20:00', label: '8:00 PM (Dinner)' },
    { time: '20:30', label: '8:30 PM (Popular Dinner)' },
    { time: '21:00', label: '9:00 PM (Peak Dinner)' },
    { time: '21:30', label: '9:30 PM (Peak Dinner)' },
    { time: '22:00', label: '10:00 PM (Late Tapas)' },
    { time: '22:30', label: '10:30 PM (Late Tapas)' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      alert('Please fill in your name, email, and phone number.');
      return;
    }

    const newRes: ReservationData = {
      id: `GAB-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      date,
      time,
      guests,
      seatingArea,
      occasion,
      specialRequests: specialRequests.trim() || undefined,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newRes, ...savedReservations];
    saveToStorage(updated);
    setSubmittedReservation(newRes);
    if (onSuccessToast) onSuccessToast('Reservation confirmed successfully!');
  };

  const handleCancelReservation = (id: string) => {
    const updated = savedReservations.filter((r) => r.id !== id);
    saveToStorage(updated);
    if (submittedReservation?.id === id) {
      setSubmittedReservation(null);
    }
  };

  const seatingLabels = {
    terrace: 'Historic Placeta del Pi Terrace',
    indoor: 'Gothic Vault Stone Dining Room',
    bar: 'Tapas & Cava High Bar'
  };

  return (
    <section id="reservations" className="py-20 bg-[#FAF9F6] relative text-[#1A1A1A] border-b border-black/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#EAE7E1] border border-black/10 text-[#C05621] text-xs font-bold uppercase tracking-widest mb-3">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Table Reservations · Placeta del Pi 5</span>
          </div>
          <h2 className="font-serif italic text-4xl sm:text-6xl font-black text-[#1A1A1A] tracking-tight mb-4">
            Reserve Your Mediterranean Table
          </h2>
          <p className="text-[#1A1A1A]/75 text-sm sm:text-base leading-relaxed font-sans">
            Secure your spot under the historic Gothic arches or on our sun-kissed outdoor terrace facing Santa Maria del Pi Basilica.
          </p>
          <div className="w-24 h-[1px] bg-black/15 mx-auto mt-6"></div>
        </div>

        {submittedReservation ? (
          /* Confirmation Card State */
          <div className="max-w-2xl mx-auto bg-[#FFFFFF] border border-black/15 rounded-3xl p-6 sm:p-10 shadow-lg text-center animate-fadeIn">
            
            <div className="w-16 h-16 rounded-full bg-[#EAE7E1] border border-black/15 text-[#2E7D32] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-[#2E7D32] block mb-1 font-sans">
              Reservation Confirmed
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] mb-2">
              We Look Forward to Welcoming You, {submittedReservation.name}!
            </h3>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 mb-6 font-sans">
              Confirmation code: <strong className="text-[#C05621] font-mono text-base">{submittedReservation.id}</strong>
            </p>

            {/* Summary Details Grid */}
            <div className="bg-[#EAE7E1] rounded-2xl p-5 border border-black/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left mb-6 font-sans">
              <div>
                <span className="text-[11px] text-[#1A1A1A]/60 block uppercase tracking-wider font-semibold">Date</span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">{submittedReservation.date}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#1A1A1A]/60 block uppercase tracking-wider font-semibold">Time</span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">{submittedReservation.time}</span>
              </div>
              <div>
                <span className="text-[11px] text-[#1A1A1A]/60 block uppercase tracking-wider font-semibold">Party Size</span>
                <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">{submittedReservation.guests} Guests</span>
              </div>
              <div>
                <span className="text-[11px] text-[#1A1A1A]/60 block uppercase tracking-wider font-semibold">Seating</span>
                <span className="text-xs sm:text-sm font-bold text-[#C05621] capitalize">{submittedReservation.seatingArea}</span>
              </div>
            </div>

            <div className="text-xs text-[#1A1A1A]/75 space-y-1.5 mb-6 text-left bg-[#FAF9F6] p-4 rounded-xl border border-black/10 font-sans">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C05621]" />
                <span>{RESTAURANT_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#1B4F72]" />
                <span>Restaurant Contact: {RESTAURANT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>Confirmation details sent to: {submittedReservation.email}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://www.google.com/calendar/render?action=TEMPLATE&text=Dinner+at+Restaurant+Gabriel+Barcelona&dates=${submittedReservation.date.replace(/-/g, '')}T${submittedReservation.time.replace(':', '')}00/${submittedReservation.date.replace(/-/g, '')}T${parseInt(submittedReservation.time.split(':')[0]) + 2}${submittedReservation.time.split(':')[1]}00&details=Reservation+ID:+${submittedReservation.id}+at+Restaurant+Gabriel+Barcelona+(Placeta+del+Pi+5)&location=Placeta+del+Pi+5+Barcelona`}
                target="_blank"
                rel="noreferrer"
                className="pill-btn flex items-center gap-2 px-5 py-2.5 bg-[#FAF9F6] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <CalendarPlus className="w-4 h-4 text-[#C05621]" />
                <span>Add to Google Calendar</span>
              </a>

              <button
                onClick={() => setSubmittedReservation(null)}
                className="pill-btn px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-colors"
              >
                Make Another Reservation
              </button>
            </div>

          </div>
        ) : (
          /* Main Reservation Booking Form */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Form (8 cols) */}
            <div className="lg:col-span-8 bg-[#FFFFFF] border border-black/10 rounded-3xl p-6 sm:p-8 shadow-sm">
              
              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                
                {/* Step 1: Party Size, Date & Time */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-bold mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-bold">1</span>
                    Party Details & Time
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    
                    {/* Guests */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#C05621]" /> Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#C05621]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((num) => (
                          <option key={num} value={num} className="bg-[#FAF9F6]">
                            {num} {num === 1 ? 'Guest (Solo Traveler)' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5 flex items-center gap-1">
                        <CalendarIcon className="w-3.5 h-3.5 text-[#1B4F72]" /> Reservation Date
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>

                    {/* Time Slot */}
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#2E7D32]" /> Dining Time
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#C05621]"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot.time} value={slot.time} className="bg-[#FAF9F6]">
                            {slot.label}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>
                </div>

                {/* Step 2: Seating Area Selection */}
                <div className="pt-4 border-t border-black/10">
                  <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-bold mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-bold">2</span>
                    Choose Your Seating Atmosphere
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    
                    <button
                      type="button"
                      onClick={() => setSeatingArea('terrace')}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        seatingArea === 'terrace'
                          ? 'bg-[#EAE7E1] border-[#1A1A1A] shadow-sm'
                          : 'bg-[#FAF9F6] border-black/10 hover:border-black/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-[#1A1A1A]">Placeta del Pi Terrace</span>
                        <span className="text-xs">🏛️</span>
                      </div>
                      <p className="text-[11px] text-[#1A1A1A]/70 leading-snug">
                        Open-air seating overlooking the historic Gothic square and basilica.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSeatingArea('indoor')}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        seatingArea === 'indoor'
                          ? 'bg-[#EAE7E1] border-[#1A1A1A] shadow-sm'
                          : 'bg-[#FAF9F6] border-black/10 hover:border-black/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-[#1A1A1A]">Gothic Stone Room</span>
                        <span className="text-xs">🏰</span>
                      </div>
                      <p className="text-[11px] text-[#1A1A1A]/70 leading-snug">
                        Romantic arched stone vaults with ambient candlelit dining.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSeatingArea('bar')}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        seatingArea === 'bar'
                          ? 'bg-[#EAE7E1] border-[#1A1A1A] shadow-sm'
                          : 'bg-[#FAF9F6] border-black/10 hover:border-black/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-[#1A1A1A]">Tapas & Cava High-Bar</span>
                        <span className="text-xs">🍷</span>
                      </div>
                      <p className="text-[11px] text-[#1A1A1A]/70 leading-snug">
                        Vibrant high-top bar near the open paella pans and wine cellar.
                      </p>
                    </button>

                  </div>
                </div>

                {/* Step 3: Contact & Special Requests */}
                <div className="pt-4 border-t border-black/10">
                  <h3 className="text-xs uppercase tracking-widest text-[#1A1A1A] font-bold mb-3 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#1A1A1A] text-white text-xs flex items-center justify-center font-bold">3</span>
                    Contact & Special Notes
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Maria Garcia"
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +34 600 000 000"
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. maria@example.com"
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5">
                        Dining Occasion
                      </label>
                      <select
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs font-medium focus:outline-none focus:border-[#C05621]"
                      >
                        <option value="Casual Dining">Casual Mediterranean Dining</option>
                        <option value="Romantic Date">Romantic Date / Anniversary</option>
                        <option value="Birthday Celebration">Birthday Celebration</option>
                        <option value="Business Meal">Business Lunch / Dinner</option>
                        <option value="Family Gathering">Family & Friends Gathering</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1A1A1A]/80 mb-1.5">
                        Dietary Notes & Requests (Optional)
                      </label>
                      <input
                        type="text"
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="e.g. Quiet corner, gluten allergy, high chair..."
                        className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                      />
                    </div>
                  </div>

                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  id="submit-reservation-btn"
                  className="pill-btn w-full py-3.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CalendarIcon className="w-4 h-4 text-[#D48806]" />
                  <span>Confirm Reservation ({guests} Guests · {date} at {time})</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#1A1A1A]/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                  <span>Instant confirmation · Free cancellation up to 1 hour before</span>
                </div>

              </form>

            </div>

            {/* Right Side Info (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Placeta del Pi Snapshot */}
              <div className="bg-[#FFFFFF] border border-black/10 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="relative h-36 rounded-2xl overflow-hidden bg-[#EAE7E1]">
                  <img
                    src="https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80"
                    alt="Placeta del Pi Barcelona"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C05621]" /> Placeta del Pi, Ciutat Vella
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-serif italic font-bold text-[#1A1A1A] mb-1">
                    Authentic Atmosphere
                  </h4>
                  <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
                    Surrounded by historic stone buildings and the Gothic rose window of Santa Maria del Pi, our restaurant provides an authentic Barcelona dining experience.
                  </p>
                </div>

                <div className="pt-3 border-t border-black/10 text-xs space-y-2 font-sans">
                  <div className="flex items-center justify-between text-[#1A1A1A]">
                    <span className="text-[#1A1A1A]/60">Direct Phone:</span>
                    <a href={`tel:${RESTAURANT_INFO.phoneClean}`} className="text-[#C05621] font-semibold hover:underline">
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-between text-[#1A1A1A]">
                    <span className="text-[#1A1A1A]/60">Opening Hours:</span>
                    <span className="font-semibold text-[#1A1A1A]">Daily 12 PM – Midnight</span>
                  </div>
                  <div className="flex items-center justify-between text-[#1A1A1A]">
                    <span className="text-[#1A1A1A]/60">Price Range:</span>
                    <span className="font-semibold text-[#C05621]">{RESTAURANT_INFO.priceRange}</span>
                  </div>
                </div>

              </div>

              {/* Saved Active Reservations in Local Browser */}
              {savedReservations.length > 0 && (
                <div className="bg-[#FFFFFF] border border-black/10 rounded-3xl p-5 shadow-sm">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/60 mb-3 flex items-center justify-between font-sans">
                    <span>Your Saved Bookings</span>
                    <span className="text-[10px] bg-[#C05621] text-white px-2 py-0.5 rounded-full font-bold">{savedReservations.length}</span>
                  </h4>
                  <div className="space-y-2.5">
                    {savedReservations.map((res) => (
                      <div
                        key={res.id}
                        className="p-3 rounded-2xl bg-[#FAF9F6] border border-black/10 text-xs flex items-center justify-between gap-2 font-sans"
                      >
                        <div>
                          <div className="font-bold text-[#1A1A1A] flex items-center gap-1.5">
                            <span>{res.date} at {res.time}</span>
                            <span className="text-[10px] text-[#C05621]">({res.guests}p)</span>
                          </div>
                          <p className="text-[11px] text-[#1A1A1A]/60 capitalize">
                            {res.seatingArea} · #{res.id}
                          </p>
                        </div>
                        <button
                          onClick={() => handleCancelReservation(res.id)}
                          className="p-1.5 rounded-full text-black/40 hover:text-red-600 hover:bg-[#EAE7E1] transition-colors"
                          title="Cancel Reservation"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
