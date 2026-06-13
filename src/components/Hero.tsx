import React, { useState, useEffect } from 'react';
import { ChevronRight, ChefHat, Sparkles, Star, Award, Users, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenInquiry: (initialSubject?: string) => void;
  onNavigate: (sectionId: string) => void;
}

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1920',
    tagline: 'CREMATION OF FLAVOR & ARTISTRY',
    title: 'Symphony of Luxury Gastronomy',
    desc: 'Bespoke fine-dining curation, synchronized hospitality, and magnificent installations styled for the country elite.',
  },
  {
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920',
    tagline: 'MICHELIN-LEVEL EVENT ORCHESTRATION',
    title: 'Flawless Culinary Majesty',
    desc: 'From grand historical palace unions to high-stakes strategic corporate galas, we deliver sensory poetry on a platter.',
  },
  {
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1920',
    tagline: 'PRESTIGE WEDDING SPECTRUM',
    title: 'Breathtaking Traditional Feasts',
    desc: 'Savor organic cottage cheese layered in gold, tender slow-cooked morels, and liquid nitrogen dessert towers served with imperial grace.',
  }
];

export default function Hero({ onOpenInquiry, onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: '15+', label: 'Years of Royal Heritage', icon: Award },
    { value: '2.5k+', label: 'Elite Banquets Orchestrated', icon: Trophy },
    { value: '4.9/5', label: 'Client Satisfaction Rating', icon: Star },
    { value: '120+', label: 'Master Culinary Artists', icon: Users }
  ];

  return (
    <section id="hero" className="relative min-h-[95vh] flex flex-col justify-center items-center overflow-hidden bg-brand-dark pt-12">
      {/* Background Slideshow with crossfade */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-brand-dark/70 z-10" />
            <img
              src={slides[currentSlide].image}
              alt="Durvesh Catering Banquet background"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hero Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center flex-grow flex flex-col justify-center items-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-4xl"
        >
          {/* Subtle Royal Crest badge */}
          <div className="inline-flex items-center space-x-2 bg-brand-burgundy/45 border border-brand-gold/30 px-4 py-1.5 rounded-full backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
            <span className="text-[10px] tracking-[0.3em] text-[#deb04c] uppercase font-bold">
              {slides[currentSlide].tagline}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-semibold text-white tracking-normal leading-[1.1] sm:leading-[1.1]">
            {slides[currentSlide].title.split(' ').map((word, idx) => {
              const isGold = word.toLowerCase() === 'luxury' || word.toLowerCase() === 'majesty' || word.toLowerCase() === 'artistry';
              return (
                <span key={idx} className={isGold ? 'text-brand-gold italic block sm:inline font-medium' : ''}>
                  {word}{' '}
                </span>
              );
            })}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto font-sans font-light">
            {slides[currentSlide].desc}
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
            <button
              onClick={() => onOpenInquiry('General Consultation & Booking')}
              className="w-full sm:w-auto bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/50 px-8 py-3.5 rounded-none uppercase tracking-widest text-xs font-bold transition-all duration-300 shadow-xl cursor-pointer"
            >
              Request Bespoke Quote
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className="w-full sm:w-auto bg-transparent text-white border border-white/30 hover:border-brand-gold hover:text-brand-gold px-8 py-3.5 rounded-none uppercase tracking-widest text-xs font-bold transition-all duration-300 cursor-pointer flex items-center justify-center space-x-1"
            >
              <span>Explore Signature Menu</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Hero Bottom Trust indicators */}
        <div className="mt-16 border-t border-white/10 pt-8 w-full block">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                className="space-y-1 group"
              >
                <div className="flex justify-center mb-1 text-[#deb04c] group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-5 h-5 text-brand-gold" />
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative page scroll down anchor */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <button
          onClick={() => onNavigate('about')}
          className="text-gray-400 hover:text-brand-gold flex flex-col items-center space-y-1.5 transition-colors cursor-pointer"
          title="Scroll to brand story"
        >
          <span className="text-[9px] uppercase tracking-[0.2em]">Our Story</span>
          <div className="w-6 h-10 border-2 border-brand-gold/30 rounded-full flex justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1.5 h-1.5 bg-brand-gold rounded-full"
            />
          </div>
        </button>
      </div>
    </section>
  );
}
