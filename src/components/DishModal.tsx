import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Minus, 
  Clock, 
  Users, 
  Sparkles, 
  Wine, 
  Check, 
  ShieldCheck, 
  ShoppingBag,
  Flame
} from 'lucide-react';
import { MenuItem } from '../types';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (dish: MenuItem, quantity: number, notes?: string) => void;
  formatPrice: (price: number) => string;
}

export const DishModal: React.FC<DishModalProps> = ({
  dish,
  onClose,
  onAddToCart,
  formatPrice
}) => {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [added, setAdded] = useState(false);

  if (!dish) return null;

  const handleAdd = () => {
    onAddToCart(dish, quantity, notes.trim() || undefined);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] border border-black/15 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-[#1A1A1A]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF9F6]/80 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center transition-all border border-black/10 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#EAE7E1] flex-shrink-0">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-transparent"></div>
          
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              {dish.popular && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#C05621] text-white text-[11px] font-bold uppercase tracking-wider shadow-sm mb-2">
                  <Flame className="w-3.5 h-3.5" /> Popular Choice
                </span>
              )}
              <h2 className="text-2xl sm:text-3xl font-serif italic font-bold text-[#1A1A1A] leading-tight">
                {dish.name}
              </h2>
              <p className="text-xs text-[#C05621] italic font-serif">
                {dish.nameEs}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A]">
                {formatPrice(dish.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-[#1A1A1A] text-sm">
          
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[#1A1A1A]/60 font-bold mb-1 font-sans">
              Description
            </h4>
            <p className="text-[#1A1A1A]/85 leading-relaxed font-sans">
              {dish.description}
            </p>
            <p className="text-xs text-[#1A1A1A]/60 mt-1 italic font-serif">
              {dish.descriptionEs}
            </p>
          </div>

          {/* Quick Details Chips */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-black/10">
            {dish.prepTimeMinutes && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE7E1] text-xs text-[#1A1A1A] border border-black/10">
                <Clock className="w-3.5 h-3.5 text-[#C05621]" /> ~{dish.prepTimeMinutes} min prep
              </span>
            )}
            {dish.servings && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE7E1] text-xs text-[#1A1A1A] border border-black/10">
                <Users className="w-3.5 h-3.5 text-[#1B4F72]" /> {dish.servings}
              </span>
            )}
            {dish.dietary.isGlutenFree && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE7E1] text-xs text-[#2E7D32] border border-black/10 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Gluten-Free
              </span>
            )}
            {dish.dietary.isVegetarian && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE7E1] text-xs text-[#2E7D32] border border-black/10 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Vegetarian
              </span>
            )}
            {dish.dietary.hasSeafood && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE7E1] text-xs text-[#1B4F72] border border-black/10 font-semibold">
                Fresh Mediterranean Seafood
              </span>
            )}
          </div>

          {/* Wine / Sommelier Pairing Note */}
          {dish.pairingNote && (
            <div className="p-4 rounded-2xl bg-[#EAE7E1] border border-black/10 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1B4F72] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <Wine className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#1B4F72] uppercase tracking-wider block font-sans">
                  Gabriel’s Sommelier Pairing Note
                </span>
                <p className="text-xs text-[#1A1A1A]/80 mt-1 font-serif italic leading-relaxed">
                  {dish.pairingNote}
                </p>
              </div>
            </div>
          )}

          {/* Special Instructions / Preparation Notes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/70 mb-1.5 font-sans">
              Special Requests or Dietary Preferences (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Alioli on the side, extra lemon, no parsley..."
              className="w-full px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
            />
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-6 bg-[#EAE7E1] border-t border-black/10 flex items-center justify-between gap-4 flex-shrink-0">
          
          {/* Quantity stepper */}
          <div className="flex items-center bg-[#FAF9F6] border border-black/15 rounded-full p-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full bg-[#EAE7E1] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] flex items-center justify-center transition-all"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center font-bold text-[#1A1A1A] text-sm font-sans">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full bg-[#EAE7E1] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] flex items-center justify-center transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAdd}
            disabled={added}
            className="pill-btn flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all"
          >
            {added ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Added to Order!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 text-[#D48806]" />
                <span>Add to Order · {formatPrice(dish.price * quantity)}</span>
              </>
            )}
          </button>

        </div>

      </div>
    </div>
  );
};
