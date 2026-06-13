import React, { useState } from 'react';
import { testimonialsData } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const activeTest = testimonialsData[currentIndex];

  return (
    <section className="py-24 bg-brand-ivory relative overflow-hidden font-sans">
      {/* Visual coordinates inside backdrop */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-gold/2.5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-burgundy/2.5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="space-y-4 mb-16 max-w-2xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE ACCREDITATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-charcoal tracking-tight">
            Sovereign Commendations & <br />
            <span className="text-brand-burgundy italic">Success Stories</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
        </div>

        {/* Testimonials Frame with seamless slider dynamics */}
        <div className="relative bg-white border border-brand-gold/15 p-8 sm:p-14 shadow-2xl rounded-none">
          {/* Double background quotes element */}
          <Quote className="absolute top-6 left-6 w-16 h-16 text-brand-gold/5 pointer-events-none" />
          <Quote className="absolute bottom-6 right-6 w-16 h-16 text-brand-gold/5 rotate-180 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Rating stars */}
              <div className="flex justify-center items-center space-x-1">
                {[...Array(activeTest.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Tagline highlight */}
              <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-burgundy italic">
                "{activeTest.tagline}"
              </h3>

              {/* Comprehensive Quote Body */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto font-light">
                {activeTest.text}
              </p>

              {/* Client Profile Box */}
              <div className="flex flex-col items-center space-y-2 pt-4">
                <img
                  src={activeTest.image}
                  alt={activeTest.name}
                  className="w-12 h-12 rounded-full object-cover border border-brand-gold shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-charcoal">
                    {activeTest.name}
                  </h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
                    {activeTest.eventType} ● {activeTest.eventDate}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Testimonial Navigators */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 justify-between items-center px-4 hidden md:flex">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-brand-cream hover:bg-brand-burgundy hover:text-white border border-brand-gold/20 hover:border-brand-burgundy transition-all text-brand-gold -translate-x-10 cursor-pointer shadow-lg"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3 bg-brand-cream hover:bg-brand-burgundy hover:text-white border border-brand-gold/20 hover:border-brand-burgundy transition-all text-brand-gold translate-x-10 cursor-pointer shadow-lg"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile testemonial buttons bottom */}
          <div className="flex justify-center space-x-3 pt-6 md:hidden">
            <button
              onClick={prevTestimonial}
              className="p-2.5 bg-brand-cream text-brand-gold border border-brand-gold/20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-2.5 bg-brand-cream text-brand-gold border border-brand-gold/20"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Trust indicators undercarriages */}
        <div className="mt-12 flex justify-center items-center space-x-2 text-[11px] text-gray-400 font-mono">
          <ShieldCheck className="w-4 h-4 text-brand-gold" />
          <span>Real, fully legally accredited success portfolios. Identities preserved with honor.</span>
        </div>

      </div>
    </section>
  );
}
