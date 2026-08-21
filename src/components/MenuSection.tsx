import React, { useState, useMemo } from 'react';
import { 
  Utensils, 
  Search, 
  Filter, 
  Sparkles, 
  Plus, 
  Wine, 
  Clock, 
  Flame, 
  Check, 
  ShieldCheck,
  Eye,
  Info
} from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data/restaurantData';
import { DishModal } from './DishModal';

interface MenuSectionProps {
  onAddToCart: (dish: MenuItem, quantity?: number, notes?: string) => void;
  formatPrice: (price: number) => string;
  onOpenSommelier: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  formatPrice,
  onOpenSommelier
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Specialties' },
    { id: 'paellas', label: '🥘 Signature Paellas' },
    { id: 'tapas', label: '🍤 Tapas Clásicas' },
    { id: 'seafood', label: '🍲 Cazuelas & Seafood' },
    { id: 'pastas', label: '🍝 Pastas & Meats' },
    { id: 'desserts', label: '🍮 Postres & Crema Catalana' },
    { id: 'drinks', label: '🍷 Sangrias & Vinos' },
  ];

  const dietaryOptions = [
    { id: 'all', label: 'All Diets' },
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'seafood', label: 'Seafood Lovers' },
    { id: 'chef', label: "Chef's Specials" },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Dietary filter match
      if (dietaryFilter === 'gluten-free' && !item.dietary.isGlutenFree) return false;
      if (dietaryFilter === 'vegetarian' && !item.dietary.isVegetarian && !item.dietary.isVegan) return false;
      if (dietaryFilter === 'seafood' && !item.dietary.hasSeafood) return false;
      if (dietaryFilter === 'chef' && !item.chefSpecial) return false;

      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inName = item.name.toLowerCase().includes(query) || item.nameEs.toLowerCase().includes(query);
        const inDesc = item.description.toLowerCase().includes(query) || item.descriptionEs.toLowerCase().includes(query);
        const inCategory = item.category.toLowerCase().includes(query);
        return inName || inDesc || inCategory;
      }

      return true;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const handleQuickAdd = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onAddToCart(item, 1);
    setRecentlyAddedId(item.id);
    setTimeout(() => setRecentlyAddedId(null), 1000);
  };

  return (
    <section id="menu" className="py-20 bg-[#FAF9F6] text-[#1A1A1A] relative border-b border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#EAE7E1] border border-black/10 text-[#C05621] text-xs font-bold uppercase tracking-widest mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>Authentic Catalan & Mediterranean Gastronomy</span>
          </div>
          <h2 className="font-serif italic text-4xl sm:text-6xl font-black text-[#1A1A1A] tracking-tight mb-4">
            Culinary Menu & Tapas Selection
          </h2>
          <p className="text-[#1A1A1A]/75 text-sm sm:text-base leading-relaxed font-sans">
            Every paella is simmered with authentic bomba rice and artisan shellfish stock. Fresh seafood is sourced daily from the Mediterranean coast.
          </p>
          <div className="w-24 h-[1px] bg-black/15 mx-auto mt-6"></div>
        </div>

        {/* Search & AI Concierge Banner */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#EAE7E1] p-3 sm:p-4 rounded-2xl sm:rounded-full border border-black/10">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search paellas, sangria, tapas..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FAF9F6] border border-black/10 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-black/40 hover:text-black text-xs font-semibold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Dietary Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <span className="text-xs text-black/60 font-semibold uppercase tracking-wider hidden sm:inline mr-1">
              Dietary:
            </span>
            {dietaryOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setDietaryFilter(opt.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all uppercase tracking-wider ${
                  dietaryFilter === opt.id
                    ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-sm'
                    : 'bg-[#FAF9F6] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FAF9F6] border border-black/10'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* AI Sommelier Quick Trigger */}
          <button
            onClick={onOpenSommelier}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#1B4F72] text-white hover:bg-[#153e5a] text-xs font-bold transition-all shadow-sm flex-shrink-0 uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Wine & Tapas Advisor</span>
          </button>

        </div>

        {/* Category Navigation Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-black/10 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`pill-btn px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all uppercase tracking-wider ${
                activeCategory === cat.id
                  ? 'bg-[#1A1A1A] text-[#FAF9F6] shadow-md border-[#1A1A1A]'
                  : 'bg-transparent text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FAF9F6]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Result Stats */}
        <div className="flex items-center justify-between text-xs text-[#1A1A1A]/70 mb-6 font-sans">
          <span>Showing <strong className="text-[#1A1A1A] font-bold">{filteredItems.length}</strong> culinary items</span>
          <span className="flex items-center gap-1.5 text-[#1A1A1A]/70">
            <Info className="w-3.5 h-3.5 text-[#C05621]" /> Click any dish to view ingredients & pairings
          </span>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#EAE7E1] rounded-3xl border border-black/10 p-8">
            <Utensils className="w-12 h-12 text-black/30 mx-auto mb-3" />
            <h3 className="text-lg font-serif italic font-bold text-[#1A1A1A] mb-1">No dishes match your filter</h3>
            <p className="text-xs text-[#1A1A1A]/70 mb-4 font-sans">Try clearing your search or adjusting the dietary filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setActiveCategory('all');
              }}
              className="pill-btn px-5 py-2 bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isAdded = recentlyAddedId === item.id;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedDish(item)}
                  className="group relative bg-[#FFFFFF] rounded-2xl border border-black/10 hover:border-black/30 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1"
                >
                  {/* Dish Image */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#EAE7E1] flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    {/* Popular / Chef Special Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {item.popular && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C05621] text-white text-[10px] uppercase font-bold tracking-wider shadow-sm">
                          <Flame className="w-3 h-3" /> Popular
                        </span>
                      )}
                      {item.chefSpecial && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1B4F72] text-white text-[10px] uppercase font-bold tracking-wider shadow-sm">
                          <Sparkles className="w-3 h-3" /> Chef's Choice
                        </span>
                      )}
                    </div>

                    {/* Price Tag Badge */}
                    <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#FAF9F6]/95 backdrop-blur-md border border-black/10 text-[#1A1A1A] font-serif font-bold text-sm shadow-sm">
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  {/* Dish Content Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="font-serif italic text-lg sm:text-xl font-bold text-[#1A1A1A] group-hover:text-[#C05621] transition-colors leading-snug">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs text-[#C05621] font-serif italic mb-2">
                        {item.nameEs}
                      </p>
                      <p className="text-xs text-[#1A1A1A]/75 line-clamp-2 leading-relaxed mb-3 font-sans">
                        {item.description}
                      </p>
                    </div>

                    {/* Dietary & Quick Info Badges */}
                    <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#1A1A1A]/60 font-sans">
                        {item.prepTimeMinutes && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-black/40" /> {item.prepTimeMinutes}m
                          </span>
                        )}
                        {item.dietary.isGlutenFree && (
                          <span className="px-2 py-0.5 rounded-full bg-[#EAE7E1] text-[#2E7D32] text-[10px] font-bold">
                            GF
                          </span>
                        )}
                        {item.dietary.isVegetarian && (
                          <span className="px-2 py-0.5 rounded-full bg-[#EAE7E1] text-[#2E7D32] text-[10px] font-bold">
                            VEG
                          </span>
                        )}
                      </div>

                      {/* Add Button */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDish(item);
                          }}
                          className="p-2 rounded-full bg-[#EAE7E1] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white border border-black/10 text-xs transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        
                        <button
                          onClick={(e) => handleQuickAdd(e, item)}
                          className={`pill-btn flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                            isAdded
                              ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                              : 'bg-[#1A1A1A] text-[#FAF9F6] hover:bg-[#C05621] hover:text-white hover:border-[#C05621]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Selected Dish Details Modal */}
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToCart={onAddToCart}
          formatPrice={formatPrice}
        />

      </div>
    </section>
  );
};
