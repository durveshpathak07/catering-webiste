import React, { useState } from 'react';
import { menuItems } from '../data';
import { MenuItem } from '../types';
import { Sparkles, Utensils, CheckCircle, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  onOpenInquiry: (initialSubject?: string) => void;
}

type MenuCategory = 'all' | 'starters' | 'main-course' | 'desserts' | 'beverages' | 'signature';

export default function MenuSection({ onOpenInquiry }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');

  const categories: { id: MenuCategory; label: string }[] = [
    { id: 'all', label: 'All Creations' },
    { id: 'starters', label: 'Starters' },
    { id: 'main-course', label: 'Main Course' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'beverages', label: 'Beverages' },
    { id: 'signature', label: 'Signature Dishes' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory || (selectedCategory === 'signature' && item.isSignature));

  return (
    <section id="menu" className="py-24 bg-brand-ivory relative overflow-hidden font-sans">
      {/* Decorative floral/golden background accent */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-gold/2.5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-12 right-0 w-[400px] h-[400px] bg-brand-burgundy/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE GASTRONOMIC TREASURES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-charcoal tracking-tight">
            Menu Masterpieces & <br />
            <span className="text-brand-burgundy italic">Signature Formulations</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            A meticulous showcase of culinary creations formulated by Master Chef Durvesh Pathak. Imbued with organic luxury inputs, gold finishes, and theatrical presentations.
          </p>
        </div>

        {/* Elegant Category Filtering Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16 border-b border-brand-gold/10 pb-4 max-w-4xl mx-auto">
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 text-xs uppercase tracking-widest font-bold transition-all relative cursor-pointer ${
                  isActive
                    ? 'text-brand-gold'
                    : 'text-gray-500 hover:text-brand-charcoal'
                }`}
              >
                <span>{category.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeMenuUnderline"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-brand-gold"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Food Presentation Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`group relative bg-white border rounded-none p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                  item.isSignature 
                    ? 'border-brand-gold bg-brand-cream/40 shadow-xs' 
                    : 'border-brand-gold/10 hover:border-brand-gold/30'
                }`}
              >
                <div className="space-y-4">
                  
                  {/* Photo Display with signature/gold badge */}
                  <div className="relative h-56 overflow-hidden bg-brand-charcoal">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge Overlay */}
                    {item.isSignature && (
                      <div className="absolute top-3 left-3 bg-brand-burgundy/95 border border-brand-gold-dark text-brand-gold text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 backdrop-blur-md flex items-center space-x-1">
                        <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
                        <span>Sovereign Recipe</span>
                      </div>
                    )}
                    
                    {/* Action hover selector button overlay */}
                    <div className="absolute inset-0 bg-[#000]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <button
                        onClick={() => onOpenInquiry(`I would love to request the ${item.name} for my celebration menu`)}
                        className="bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark px-4 py-2 border border-brand-gold/40 hover:border-brand-gold transition-colors text-[9px] uppercase tracking-widest font-extrabold cursor-pointer"
                      >
                        Select For My Celebration
                      </button>
                    </div>
                  </div>

                  {/* Narrative details */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">
                        {item.subcategory}
                      </span>
                      <span className="font-serif text-[#deb04c] font-bold text-sm">
                        ₹{item.price} / Plate
                      </span>
                    </div>

                    <h3 className="text-base font-serif font-bold text-brand-charcoal group-hover:text-brand-burgundy transition-colors block leading-tight">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-xs leading-relaxed font-sans font-light">
                      {item.description}
                    </p>
                  </div>

                </div>

                {/* Dietary Tags */}
                <div className="pt-4 mt-4 border-t border-brand-gold/10 flex flex-wrap gap-1.5">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] bg-brand-gold/5 text-brand-gold-dark border border-brand-gold/20 px-2 py-0.5 uppercase tracking-wide font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic conversion nudge */}
        <div className="text-center mt-16 pb-4">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 bg-brand-cream border border-brand-gold/20 py-4 px-6 md:px-10">
            <span className="text-xs text-brand-burgundy uppercase tracking-wider font-extrabold flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-brand-gold" />
              <span>Tailoring custom dietary protocols?</span>
            </span>
            <span className="text-xs text-gray-500">
              We specialize in custom molecular, kosher, multi-regional vegetarian, and vegan formulations.
            </span>
            <button
              onClick={() => onOpenInquiry('Custom Culinary Menu Strategy Session')}
              className="mt-2 sm:mt-0 bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/40 px-5 py-2 text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer"
            >
              Consult Chef
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
