import React, { useState } from 'react';
import { 
  Star, 
  ThumbsUp, 
  MessageSquare, 
  CheckCircle2, 
  Camera, 
  Edit3, 
  X, 
  Plus, 
  Filter, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { ReviewItem } from '../types';
import { REVIEWS_DATA } from '../data/restaurantData';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>(REVIEWS_DATA);
  const [activeTag, setActiveTag] = useState<string>('all');
  const [showWriteModal, setShowWriteModal] = useState(false);
  
  // New review form states
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newContent, setNewContent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['seafood paella', 'outdoor seating']);
  const [hoverRating, setHoverRating] = useState(0);

  const tagsList = [
    { id: 'all', label: 'All Reviews (11,014)' },
    { id: 'seafood paella', label: '🥘 Seafood Paella (95)' },
    { id: 'outdoor seating', label: '🏛️ Outdoor Seating (44)' },
    { id: 'sangria', label: '🍷 Sangria (221)' },
    { id: "gould's razor shell", label: "🐚 Gould's Razor Shell (9)" },
    { id: 'service', label: '⭐ Great Service & Hamza' },
  ];

  const availableTags = [
    'seafood paella',
    'outdoor seating',
    'sangria',
    "gould's razor shell",
    'patatas bravas',
    'crema catalana',
    'great service',
    'cazuela de mariscos',
    'arròs negre'
  ];

  const filteredReviews = reviews.filter((rev) => {
    if (activeTag === 'all') return true;
    if (activeTag === 'service') {
      return rev.content.toLowerCase().includes('service') || rev.content.toLowerCase().includes('hamza') || rev.content.toLowerCase().includes('waitress');
    }
    return rev.tags?.some((t) => t.toLowerCase() === activeTag.toLowerCase()) || rev.content.toLowerCase().includes(activeTag.toLowerCase());
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newContent) {
      alert('Please fill in your name and review experience.');
      return;
    }

    const createdReview: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      authorSubtitle: 'Verified Guest Review',
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(newAuthor)}&backgroundColor=e07a5f`,
      rating: newRating,
      date: 'Just now',
      content: newContent,
      tags: [...selectedTags],
      likesCount: 1,
      verified: true,
      ownerReply: {
        date: 'Just now',
        text: `Muchas gracias for dining with us at Placeta del Pi, ${newAuthor}! We hope to welcome you back soon to Restaurant Gabriel.`
      }
    };

    setReviews([createdReview, ...reviews]);
    setShowWriteModal(false);
    setNewAuthor('');
    setNewContent('');
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <section id="reviews" className="py-20 bg-[#FAF9F6] text-[#1A1A1A] relative border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAE7E1] border border-black/15 text-[#1A1A1A] text-xs font-bold uppercase tracking-wider mb-3 font-sans">
            <Star className="w-3.5 h-3.5 fill-[#D48806] text-[#D48806]" />
            <span>Google Verified Dining Reviews</span>
          </div>
          <h2 className="font-serif italic text-3xl sm:text-5xl font-bold text-[#1A1A1A] tracking-tight mb-4">
            Guest Experiences & Praise
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm sm:text-base leading-relaxed font-sans">
            Rated 4.7 stars across more than 11,000 international and local diner reviews on Google Maps.
          </p>
        </div>

        {/* Rating Breakdown & Stats Banner */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-black/10 p-6 sm:p-8 shadow-sm mb-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Big Score (4 cols) */}
            <div className="md:col-span-4 text-center md:text-left md:border-r border-black/10 md:pr-8">
              <div className="font-serif italic text-6xl sm:text-7xl font-bold text-[#1A1A1A] leading-none mb-2">
                4.7
              </div>
              <div className="flex items-center justify-center md:justify-start gap-1 text-[#D48806] mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D48806] text-[#D48806]" />
                ))}
              </div>
              <p className="text-sm font-bold text-[#1A1A1A] font-sans">
                11,014 Verified Reviews
              </p>
              <p className="text-xs text-[#1A1A1A]/60 mt-0.5 font-sans">
                Confirmed Mediterranean Restaurant on Google Maps
              </p>
            </div>

            {/* Bars Distribution (5 cols) */}
            <div className="md:col-span-5 space-y-2 text-xs font-sans">
              {[
                { stars: 5, pct: 84 },
                { stars: 4, pct: 11 },
                { stars: 3, pct: 3 },
                { stars: 2, pct: 1 },
                { stars: 1, pct: 1 },
              ].map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="w-4 font-bold text-[#1A1A1A] text-right">{row.stars}</span>
                  <Star className="w-3.5 h-3.5 text-[#D48806] fill-[#D48806] flex-shrink-0" />
                  <div className="flex-1 h-2.5 rounded-full bg-[#EAE7E1] overflow-hidden border border-black/10">
                    <div
                      style={{ width: `${row.pct}%` }}
                      className="h-full bg-[#1A1A1A] rounded-full"
                    ></div>
                  </div>
                  <span className="w-10 text-right text-[#1A1A1A]/70 text-[11px] font-medium">{row.pct}%</span>
                </div>
              ))}
            </div>

            {/* Write Review CTA (3 cols) */}
            <div className="md:col-span-3 text-center md:text-right font-sans">
              <button
                onClick={() => setShowWriteModal(true)}
                id="write-review-btn"
                className="pill-btn w-full sm:w-auto px-6 py-3.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 mx-auto md:ml-auto"
              >
                <Edit3 className="w-4 h-4 text-[#D48806]" />
                <span>Write a Review</span>
              </button>
              <p className="text-[11px] text-[#1A1A1A]/60 mt-2">
                Share your tapas or paella experience
              </p>
            </div>

          </div>
        </div>

        {/* Topic Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none font-sans">
          {tagsList.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setActiveTag(tag.id)}
              className={`pill-btn text-xs font-semibold whitespace-nowrap transition-all ${
                activeTag === tag.id
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-[#FAF9F6] text-[#1A1A1A]/80 hover:bg-[#EAE7E1] border border-black/15'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FFFFFF] rounded-2xl border border-black/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div>
                {/* Author row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-black/10"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#1A1A1A] leading-tight font-sans">
                        {rev.author}
                      </h4>
                      <p className="text-[11px] text-[#1A1A1A]/60 font-sans">
                        {rev.authorSubtitle || 'Verified Diner'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-[#1A1A1A]/50 whitespace-nowrap font-sans">
                    {rev.date}
                  </span>
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#D48806] mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D48806] text-[#D48806]" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-xs sm:text-sm text-[#1A1A1A]/85 leading-relaxed italic font-serif">
                  "{rev.content}"
                </p>

                {/* Tags */}
                {rev.tags && rev.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 font-sans">
                    {rev.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-[#EAE7E1] text-[10px] font-semibold text-[#1A1A1A]/70 border border-black/10"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Owner Response Box */}
              {rev.ownerReply && (
                <div className="pt-3 border-t border-black/10 text-xs font-sans">
                  <div className="p-3 rounded-xl bg-[#EAE7E1] border border-black/10 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#C05621] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#2E7D32]" /> Response from Gabriel Team
                      </span>
                      <span className="text-[#1A1A1A]/50">{rev.ownerReply.date}</span>
                    </div>
                    <p className="text-[11px] text-[#1A1A1A]/80 leading-normal">
                      {rev.ownerReply.text}
                    </p>
                  </div>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Interactive Write Review Modal */}
        {showWriteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-lg bg-[#FAF9F6] border border-black/15 rounded-3xl p-6 sm:p-8 shadow-2xl text-[#1A1A1A]">
              
              <button
                onClick={() => setShowWriteModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-serif italic font-bold text-[#1A1A1A]">
                  Write a Guest Review
                </h3>
                <p className="text-xs text-[#1A1A1A]/70 mt-1 font-sans">
                  How was your dining experience at Restaurant Gabriel Barcelona?
                </p>
              </div>

              <form onSubmit={handleAddReview} className="space-y-4 text-xs font-sans">
                
                {/* Star rating picker */}
                <div className="text-center py-3 bg-[#EAE7E1] rounded-2xl border border-black/10">
                  <label className="block text-[11px] text-[#1A1A1A]/70 mb-1 font-semibold">
                    Select Your Rating
                  </label>
                  <div className="flex items-center justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setNewRating(star)}
                        className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            (hoverRating || newRating) >= star
                              ? 'text-[#D48806] fill-[#D48806]'
                              : 'text-black/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#C05621] mt-1 block">
                    {newRating === 5 ? 'Exceptional (5 Stars)' : `${newRating} Stars`}
                  </span>
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/80 font-semibold mb-1">Your Full Name</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="e.g. David Miller"
                    className="w-full px-3.5 py-2.5 rounded-full bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/80 font-semibold mb-1">Review Details</label>
                  <textarea
                    rows={4}
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="Tell us about the seafood paella, the sangria, Hamza's friendly service, or sitting on the Placeta del Pi terrace..."
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FFFFFF] border border-black/15 text-[#1A1A1A] text-xs placeholder-black/40 focus:outline-none focus:border-[#C05621]"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/80 font-semibold mb-1.5">
                    Highlight Dishes or Highlights
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {availableTags.map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`pill-btn text-[11px] font-semibold transition-all ${
                            isSelected
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-[#FFFFFF] text-[#1A1A1A]/70 border border-black/15'
                          }`}
                        >
                          #{tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="pill-btn w-full py-3.5 bg-[#1A1A1A] hover:bg-[#C05621] text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all"
                >
                  Publish Verified Review
                </button>
              </form>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
