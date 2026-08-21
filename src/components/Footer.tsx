import React, { useState } from 'react';
import { 
  UtensilsCrossed, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  HeartHandshake, 
  Mail,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { RESTAURANT_INFO, FAQ_ITEMS } from '../data/restaurantData';

interface FooterProps {
  onOpenReservation: () => void;
  onOpenSommelier: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation, onOpenSommelier }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#EAE7E1] text-[#1A1A1A] border-t border-black/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* FAQ Section */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider mb-2 font-sans">
              <HelpCircle className="w-3.5 h-3.5 text-[#1B4F72]" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-serif italic text-2xl sm:text-4xl font-bold text-[#1A1A1A]">
              Visiting Restaurant Gabriel Barcelona
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 font-sans">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-[#FAF9F6] border border-black/10 overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-[#1A1A1A] hover:text-[#C05621] transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#C05621] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#1A1A1A]/40 flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-[#1A1A1A]/75 leading-relaxed border-t border-black/10 pt-3 animate-fadeIn font-serif italic text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Footer Links & Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-black/10 font-sans">
          
          {/* Col 1: Brand & Google Rating */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center text-white shadow-sm">
                <UtensilsCrossed className="w-5 h-5 text-[#D48806]" />
              </div>
              <div>
                <span className="font-serif italic text-2xl font-bold text-[#1A1A1A] block leading-tight">
                  Gabriel
                </span>
                <span className="text-[11px] text-[#C05621] font-semibold">Seafood, Tapas & Paellas</span>
              </div>
            </div>

            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-serif italic">
              Authentic Mediterranean gastronomy in Barcelona’s historic Gothic Quarter. Open daily for lunch, evening tapas, and terrace paellas.
            </p>

            <div className="p-3 rounded-2xl bg-[#FAF9F6] border border-black/10 flex items-center gap-3 shadow-sm">
              <div className="flex items-center text-[#D48806]">
                <Star className="w-4 h-4 fill-[#D48806]" />
              </div>
              <div className="text-xs">
                <strong className="text-[#1A1A1A]">4.7 / 5.0 Rating</strong>
                <span className="text-[#1A1A1A]/60 block text-[11px]">11,014 Google Reviews</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] mb-4">
              Explore Restaurant
            </h4>
            <ul className="space-y-2.5 text-xs text-[#1A1A1A]/70">
              <li>
                <a href="#menu" className="hover:text-[#1A1A1A] transition-colors">🥘 Seafood Paellas & Rice</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#1A1A1A] transition-colors">🍤 Tapas & Gould's Razor Shells</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#1A1A1A] transition-colors">🍷 Sangria de Cava & Cocktails</a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-[#1A1A1A] transition-colors">🏛️ Reserve Placeta del Pi Terrace</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#1A1A1A] transition-colors">⭐ Verified Guest Reviews</a>
              </li>
              <li>
                <button onClick={onOpenSommelier} className="text-[#C05621] hover:underline flex items-center gap-1 font-bold">
                  ✨ Ask AI Wine Sommelier
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Hours */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] mb-4">
              Contact & Hours
            </h4>
            <ul className="space-y-3 text-xs text-[#1A1A1A]/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C05621] flex-shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#1B4F72] flex-shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phoneClean}`} className="text-[#1A1A1A] hover:underline font-semibold">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#2E7D32] flex-shrink-0" />
                <span>Daily: 12:00 PM – 12:00 AM (Midnight)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <HeartHandshake className="w-4 h-4 text-[#C05621] flex-shrink-0" />
                <span>LGBTQ+ Friendly · All Welcomed</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Special Offers & Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] mb-4">
              Gabriel Newsletter & Paella Nights
            </h4>
            <p className="text-xs text-[#1A1A1A]/70 mb-3 leading-relaxed">
              Subscribe for seasonal tapas announcements, Catalan wine pairing menus, and terrace events.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-2xl bg-[#FAF9F6] border border-[#2E7D32]/30 text-[#2E7D32] text-xs font-semibold">
                ¡Gracias! You are subscribed to Gabriel updates.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF9F6] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                  required
                />
                <button
                  type="submit"
                  className="pill-btn w-full py-2.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-sm transition-all"
                >
                  Join Gabriel Club
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#1A1A1A]/60 font-sans">
          <p>© {new Date().getFullYear()} Restaurant Gabriel Barcelona. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Placeta del Pi, 5 · Ciutat Vella, 08002 Barcelona</span>
            <span>•</span>
            <a href="#reservations" className="hover:text-[#1A1A1A]">Reservations</a>
            <span>•</span>
            <a href="#location" className="hover:text-[#1A1A1A]">Map & Directions</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
