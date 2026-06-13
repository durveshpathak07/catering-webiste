import React, { useState } from 'react';
import { galleryItems } from '../data';
import { GalleryItem } from '../types';
import { X, Play, ZoomIn, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GallerySectionProps {
  onOpenInquiry: (initialSubject?: string) => void;
}

type GalleryCategory = 'all' | 'weddings' | 'corporate' | 'private' | 'culinary';

export default function GallerySection({ onOpenInquiry }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: 'All Artifacts' },
    { id: 'weddings', label: 'Weddings' },
    { id: 'corporate', label: 'Corporate Gilts' },
    { id: 'private', label: 'Private Estates' },
    { id: 'culinary', label: 'Culinary Showcases' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  const handleOpenLightbox = (item: GalleryItem) => {
    const origIndex = galleryItems.findIndex(g => g.id === item.id);
    setLightboxIndex(origIndex);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = 'auto';
  };

  const activeLightboxItem = lightboxIndex !== null ? galleryItems[lightboxIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const prevIdx = (lightboxIndex - 1 + galleryItems.length) % galleryItems.length;
      setLightboxIndex(prevIdx);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      const nextIdx = (lightboxIndex + 1) % galleryItems.length;
      setLightboxIndex(nextIdx);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-brand-charcoal text-white relative font-sans">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-burgundy/15 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE VISUAL LOGBOOK
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Sensory Records & <br />
            <span className="text-brand-gold italic font-medium">Breathtaking Installations</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Peek behind the heavy velvet drapes. Discover architectural buffet structures, crystal champagne fountains, and hand-painted edible artworks.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 max-w-lg mx-auto">
          {categories.map((c) => {
            const isActive = selectedCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-gold text-brand-dark border-brand-gold'
                    : 'bg-transparent text-gray-400 border-white/10 hover:border-brand-gold/40 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Genuine Masonry Layout using CSS columns */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {filteredItems.map((item, index) => {
            // Determine custom height modifiers based on aspect
            const heightClass = item.aspect === 'portrait' ? 'h-[440px]' : item.aspect === 'landscape' ? 'h-[240px]' : 'h-[320px]';
            
            return (
              <motion.div
                key={item.id}
                layoutId={`gallery-coord-${item.id}`}
                className="break-inside-avoid relative group border border-white/5 bg-brand-dark overflow-hidden shadow-md hover:border-brand-gold/30 transition-all duration-300"
              >
                <div className={`relative ${heightClass} w-full`}>
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle dark gradient overlay holding text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-5">
                    <span className="text-brand-gold text-[9px] uppercase tracking-widest block font-bold mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-sm font-bold text-white block mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-gray-400 font-light leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <button
                      onClick={() => handleOpenLightbox(item)}
                      className="text-[9px] uppercase tracking-widest font-extrabold text-[#deb04c] hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Zoom View</span>
                    </button>
                  </div>

                  {/* Standard ambient pointer indicator */}
                  <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-brand-burgundy/80 text-brand-gold border border-brand-gold/30 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <ZoomIn className="w-4 h-4 text-brand-gold" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner inside Gallery */}
        <div className="text-center mt-16">
          <p className="text-xs text-gray-400 mb-2">Want to see our custom copper ware and table setup inventory?</p>
          <button
            onClick={() => onOpenInquiry('Inventory & Tablescaping Options Review')}
            className="text-xs uppercase tracking-widest text-brand-gold font-bold hover:text-white transition-colors border-b border-brand-gold/40 pb-1 cursor-pointer"
          >
            Review Custom Design Catalogue
          </button>
        </div>

      </div>

      {/* LIGHTBOX MODAL WITH FULL FUNCTIONALITY */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 bg-[#000]/98 backdrop-blur-md flex flex-col justify-between p-6 select-none"
          >
            {/* Lightbox Head */}
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto border-b border-white/5 pb-4">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#deb04c] font-bold">
                  {activeLightboxItem.category} Artifact
                </span>
                <h3 className="font-serif text-lg font-bold text-white leading-none mt-1">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                onClick={handleCloseLightbox}
                className="p-2.5 bg-brand-burgundy border border-brand-gold/30 hover:bg-brand-gold hover:text-brand-dark text-brand-gold transition-all duration-300 cursor-pointer"
                title="Close lightbox"
              >
                <X className="w-5 h-5 text-current" />
              </button>
            </div>

            {/* Lightbox Centre body container */}
            <div className="relative flex-grow flex justify-center items-center max-w-7xl mx-auto w-full group/box">
              {/* Previous button */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 bg-brand-burgundy/45 hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/20 text-brand-gold transition-all z-10 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6 text-current" />
              </button>

              {/* Main Image content panel */}
              <div className="max-w-4xl max-h-[60vh] md:max-h-[70vh] border border-brand-gold/30 p-2 bg-brand-dark relative shadow-2xl">
                <img
                  src={activeLightboxItem.url}
                  alt={activeLightboxItem.title}
                  className="max-w-full max-h-[55vh] md:max-h-[65vh] object-contain"
                  onClick={(e) => e.stopPropagation()}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next button */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 bg-brand-burgundy/45 hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/20 text-brand-gold transition-all z-10 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6 text-current" />
              </button>
            </div>

            {/* Lightbox Foot details */}
            <div className="w-full max-w-4xl mx-auto text-center border-t border-white/5 pt-4 space-y-4">
              <p className="text-gray-400 text-xs font-light max-w-2xl mx-auto leading-relaxed">
                {activeLightboxItem.description}
              </p>
              
              <div className="flex justify-center items-center gap-4">
                <span className="text-[10px] text-gray-500 font-mono">
                  IMAGE {lightboxIndex !== null ? lightboxIndex + 1 : 0} OF {galleryItems.length}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseLightbox();
                    onOpenInquiry(`Book specific setup like ${activeLightboxItem.title}`);
                  }}
                  className="bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/40 px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer"
                >
                  Request Similar Installation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
