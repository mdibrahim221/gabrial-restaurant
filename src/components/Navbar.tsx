import React, { useState, useEffect } from 'react';
import { 
  UtensilsCrossed, 
  Calendar, 
  MapPin, 
  Star, 
  ShoppingBag, 
  Phone, 
  Sparkles, 
  Menu as MenuIcon, 
  X, 
  Clock, 
  Globe
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenCart: () => void;
  onOpenSommelier: () => void;
  cartCount: number;
  currency: 'EUR' | 'USD' | 'GBP';
  onCurrencyChange: (c: 'EUR' | 'USD' | 'GBP') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenReservation,
  onOpenCart,
  onOpenSommelier,
  cartCount,
  currency,
  onCurrencyChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [bcnTimeStr, setBcnTimeStr] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate live Barcelona time & open status
  useEffect(() => {
    const checkStatus = () => {
      try {
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = { 
          timeZone: 'Europe/Madrid', 
          hour: 'numeric', 
          minute: 'numeric', 
          hour12: true 
        };
        const formatter = new Intl.DateTimeFormat([], options);
        setBcnTimeStr(formatter.format(now));

        // In 24-hr format for open check
        const hourFormatter = new Intl.DateTimeFormat([], { timeZone: 'Europe/Madrid', hour: 'numeric', hour12: false });
        const hour = parseInt(hourFormatter.format(now), 10);
        // Open 12:00 to 24:00 (or 00:00)
        setIsOpenNow(hour >= 12 && hour < 24);
      } catch {
        setIsOpenNow(true);
        setBcnTimeStr('12:00 PM - 12:00 AM');
      }
    };
    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'Reservations', href: '#reservations' },
    { label: 'Location', href: '#location' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Gallery', href: '#gallery' },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-black/10 shadow-sm py-2.5' 
          : 'bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-black/5 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo - Sleek Single-Line Editorial Wordmark */}
          <a href="#" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-serif text-base italic font-bold">
              G
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-2xl font-bold tracking-tight italic text-[#1A1A1A] group-hover:opacity-75 transition-opacity">
                Gabriel
              </span>
              <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-[#1A1A1A]/50 hidden sm:inline">
                Barcelona
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 font-sans text-xs uppercase tracking-widest font-semibold text-[#1A1A1A]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#C05621] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={onOpenSommelier}
              id="nav-ai-sommelier-btn"
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-[#1B4F72]/30 text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white transition-all tracking-wider whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Sommelier</span>
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
            
            {/* Live Open Status Indicator */}
            <div className="hidden xl:flex items-center gap-1.5 text-xs bg-[#EAE7E1] border border-black/10 px-3 py-1.5 rounded-full text-[#1A1A1A]">
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-[#2E7D32] animate-pulse' : 'bg-[#C05621]'}`}></span>
              <span className="font-medium text-[11px] uppercase tracking-wider">
                {isOpenNow ? 'Open Now' : 'Opens 12PM'}
              </span>
            </div>

            {/* Currency Selector */}
            <div className="relative flex items-center bg-[#EAE7E1] border border-black/10 rounded-full px-2.5 py-1 text-xs">
              <Globe className="w-3 h-3 text-[#1A1A1A]/60 mr-1" />
              <select
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as 'EUR' | 'USD' | 'GBP')}
                aria-label="Currency"
                className="bg-transparent text-[#1A1A1A] text-xs font-semibold focus:outline-none cursor-pointer font-sans"
              >
                <option value="EUR" className="bg-[#FAF9F6] text-[#1A1A1A]">€ EUR</option>
                <option value="USD" className="bg-[#FAF9F6] text-[#1A1A1A]">$ USD</option>
                <option value="GBP" className="bg-[#FAF9F6] text-[#1A1A1A]">£ GBP</option>
              </select>
            </div>

            {/* Cart / Order Drawer Trigger */}
            <button
              onClick={onOpenCart}
              id="nav-cart-btn"
              className="relative p-2 sm:px-3 sm:py-1.5 rounded-full bg-[#EAE7E1] hover:bg-[#1A1A1A] hover:text-[#FAF9F6] border border-black/10 text-[#1A1A1A] transition-all flex items-center gap-1.5"
              title="View Order / Cart"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C05621]" />
              <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Order</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#C05621] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Book Table Primary Pill Button */}
            <button
              onClick={onOpenReservation}
              id="nav-book-table-btn"
              className="pill-btn hidden sm:flex items-center gap-1.5 px-4 py-1.5 bg-[#1A1A1A] text-white hover:bg-[#C05621] font-sans text-xs uppercase tracking-widest font-semibold transition-all shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D48806]" />
              <span>Reserve</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-[#EAE7E1] text-[#1A1A1A] border border-black/10 hover:bg-[#1A1A1A] hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-black/10 bg-[#FAF9F6] rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#D48806] fill-[#D48806]" />
                <span className="text-xs font-bold text-[#1A1A1A]">4.7</span>
                <span className="text-[11px] text-[#1A1A1A]/60">(11,014 Google Reviews)</span>
              </div>
              <span className="text-xs text-[#C05621] font-bold">€20–30</span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-sans text-xs uppercase tracking-wider">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs font-semibold text-[#1A1A1A] bg-[#EAE7E1] rounded-xl hover:bg-[#1A1A1A] hover:text-[#FAF9F6] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSommelier();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-full border border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Sommelier</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest shadow-md flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#D48806]" />
              <span>Reserve a Table at Placeta del Pi</span>
            </button>

            <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#C05621]" /> Placeta del Pi, 5 (Gothic Quarter)
              </span>
              <a href={`tel:${RESTAURANT_INFO.phoneClean}`} className="text-[#1B4F72] font-semibold hover:underline flex items-center gap-1">
                <Phone className="w-3 h-3" /> Call
              </a>
            </div>
          </div>
        )}

      </div>
    </header>
  );
};
