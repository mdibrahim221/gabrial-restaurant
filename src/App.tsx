import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationAndHours } from './components/LocationAndHours';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { OrderDrawer } from './components/OrderDrawer';
import { AiSommelierModal } from './components/AiSommelierModal';
import { Footer } from './components/Footer';
import { CartItem, MenuItem } from './types';
import { 
  CheckCircle2, 
  Calendar, 
  ShoppingBag, 
  Phone, 
  ArrowUp,
  Sparkles
} from 'lucide-react';
import { RESTAURANT_INFO } from './data/restaurantData';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gabriel_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<'EUR' | 'USD' | 'GBP'>('EUR');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSommelierOpen, setIsSommelierOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Currency exchange rates
  const currencyRates = {
    EUR: { symbol: '€', rate: 1 },
    USD: { symbol: '$', rate: 1.08 },
    GBP: { symbol: '£', rate: 0.85 },
  };

  const formatPrice = (priceEur: number) => {
    const { symbol, rate } = currencyRates[currency];
    const converted = priceEur * rate;
    return `${symbol}${converted.toFixed(2)}`;
  };

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gabriel_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  // Scroll to top monitor
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleAddToCart = (dish: MenuItem, quantity: number = 1, notes?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.item.id === dish.id && item.notes === notes);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += quantity;
        return copy;
      }
      return [...prev, { item: dish, quantity, notes }];
    });
    showToast(`Added ${dish.name} to order!`);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.item.id === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToReservation = () => {
    const el = document.getElementById('reservations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans antialiased selection:bg-[#C05621] selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1A1A1A] border border-[#333333] text-[#FAF9F6] shadow-2xl animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#D48806] flex-shrink-0" />
          <span className="text-xs font-semibold tracking-wide font-sans">{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        onOpenReservation={scrollToReservation}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSommelier={() => setIsSommelierOpen(true)}
        cartCount={totalCartCount}
        currency={currency}
        onCurrencyChange={setCurrency}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onOpenReservation={scrollToReservation}
          onOpenSommelier={() => setIsSommelierOpen(true)}
        />

        <MenuSection
          onAddToCart={handleAddToCart}
          formatPrice={formatPrice}
          onOpenSommelier={() => setIsSommelierOpen(true)}
        />

        <ReservationSection onSuccessToast={showToast} />

        <LocationAndHours />

        <ReviewsSection />

        <GallerySection />
      </main>

      {/* Footer */}
      <Footer
        onOpenReservation={scrollToReservation}
        onOpenSommelier={() => setIsSommelierOpen(true)}
      />

      {/* Slide-over Order Drawer */}
      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
        formatPrice={formatPrice}
      />

      {/* AI Sommelier & Dish Pairing Modal */}
      <AiSommelierModal
        isOpen={isSommelierOpen}
        onClose={() => setIsSommelierOpen(false)}
      />

      {/* Floating Bottom Quick Actions (Mobile friendly) */}
      <div className="fixed bottom-4 left-4 right-4 z-30 sm:hidden flex items-center gap-2 bg-[#FAF9F6]/95 backdrop-blur-md p-2 rounded-full border border-black/15 shadow-xl">
        <button
          onClick={scrollToReservation}
          className="flex-1 py-2.5 rounded-full bg-[#1A1A1A] text-[#FAF9F6] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm"
        >
          <Calendar className="w-3.5 h-3.5 text-[#D48806]" />
          <span>Book Table</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative px-4 py-2.5 rounded-full bg-[#EAE7E1] text-[#1A1A1A] text-xs font-bold flex items-center justify-center gap-1.5 border border-black/10"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#C05621]" />
          <span className="uppercase tracking-wider text-[11px]">Order</span>
          {totalCartCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-[#C05621] text-white text-[10px] flex items-center justify-center font-bold">
              {totalCartCount}
            </span>
          )}
        </button>

        <a
          href={`tel:${RESTAURANT_INFO.phoneClean}`}
          className="p-2.5 rounded-full bg-[#EAE7E1] text-[#1A1A1A] border border-black/10 hover:bg-[#1A1A1A] hover:text-[#FAF9F6] transition-colors"
          title="Call Gabriel"
        >
          <Phone className="w-4 h-4 text-[#1B4F72]" />
        </a>
      </div>

      {/* Scroll to Top Floating Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hidden sm:flex fixed bottom-6 left-6 z-30 w-10 h-10 rounded-full bg-[#FAF9F6] hover:bg-[#1A1A1A] border border-black/20 text-[#1A1A1A] hover:text-[#FAF9F6] items-center justify-center shadow-lg transition-all hover:scale-105"
          title="Scroll to Top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

    </div>
  );
}
