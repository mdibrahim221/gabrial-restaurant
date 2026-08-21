import React, { useState } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { GalleryPhoto } from '../types';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'paella', label: '🥘 Paellas' },
    { id: 'tapas', label: '🍤 Tapas' },
    { id: 'seafood', label: '🍲 Seafood & Cazuelas' },
    { id: 'drinks', label: '🍷 Sangria & Cava' },
    { id: 'vibe', label: '🏛️ Terrace & Gothic Ambiance' },
  ];

  const filteredPhotos = GALLERY_PHOTOS.filter((photo) => {
    if (activeCategory === 'all') return true;
    return photo.category === activeCategory;
  });

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex > 0 ? lightboxIndex - 1 : filteredPhotos.length - 1);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex < filteredPhotos.length - 1 ? lightboxIndex + 1 : 0);
  };

  return (
    <section id="gallery" className="py-20 bg-[#FAF9F6] text-[#1A1A1A] relative border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAE7E1] border border-black/15 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider mb-3 font-sans">
            <Camera className="w-3.5 h-3.5 text-[#1B4F72]" />
            <span>Visual Tour & Ambiance</span>
          </div>
          <h2 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#1A1A1A] tracking-tight mb-4">
            Flavors & Atmosphere of Gabriel
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm sm:text-base leading-relaxed font-sans">
            From the sizzling pans of freshly cooked paella to sunlit afternoons on our historic square in Ciutat Vella.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none font-sans">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`pill-btn text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-[#FAF9F6] text-[#1A1A1A]/80 hover:bg-[#EAE7E1] border border-black/15'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photos Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPhotos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-64 rounded-2xl overflow-hidden bg-[#EAE7E1] border border-black/10 cursor-pointer shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-xs font-bold text-white mb-0.5 font-sans">
                  {photo.title}
                </span>
                <p className="text-[11px] text-white/80 line-clamp-2 font-sans">
                  {photo.caption}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-[#D48806] font-semibold font-sans">
                  <Eye className="w-3 h-3" /> View full photo
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev/Next buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
              <img
                src={filteredPhotos[lightboxIndex].imageUrl}
                alt={filteredPhotos[lightboxIndex].title}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
              />
              <div className="text-center mt-4">
                <h3 className="text-xl font-serif italic font-bold text-white">
                  {filteredPhotos[lightboxIndex].title}
                </h3>
                <p className="text-xs text-white/80 max-w-md mx-auto mt-1 font-sans">
                  {filteredPhotos[lightboxIndex].caption}
                </p>
                <span className="text-[11px] text-white/50 mt-1 block font-sans">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
