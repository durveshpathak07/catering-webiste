import React, { useState } from 'react';
import { faqItems } from '../data';
import { FAQItem } from '../types';
import { ChevronDown, ChevronUp, HelpCircle, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type FAQFilter = 'all' | 'booking' | 'pricing' | 'customization' | 'logistics';

export default function FAQSection() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>('f1');
  const [selectedFilter, setSelectedFilter] = useState<FAQFilter>('all');

  const filters: { id: FAQFilter; label: string }[] = [
    { id: 'all', label: 'All Queries' },
    { id: 'booking', label: 'Booking Flow' },
    { id: 'pricing', label: 'Pricing & Investment' },
    { id: 'customization', label: 'Culinary Customization' },
    { id: 'logistics', label: 'Logistics & Safety' }
  ];

  const filteredFAQs = selectedFilter === 'all'
    ? faqItems
    : faqItems.filter(item => item.category === selectedFilter);

  const toggleFAQ = (id: string) => {
    if (activeFAQ === id) {
      setActiveFAQ(null);
    } else {
      setActiveFAQ(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-brand-cream relative overflow-hidden font-sans">
      {/* Decorative background shapes */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-gold/2.5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE SYSTEM OF ASSURANCE
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-charcoal tracking-tight">
            Frequently Explored <br />
            <span className="text-brand-burgundy italic">Guidelines & Enquiries</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Obtain immediate clarity on reservation workflows, billing protocols, sanitation standards, and multi-state logistical travel frameworks.
          </p>
        </div>

        {/* Filter categories tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 border-b border-brand-gold/10 pb-4">
          {filters.map((f) => {
            const isActive = selectedFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setSelectedFilter(f.id);
                  // Auto expand the first matching item in matching filter
                  const firstOfCat = faqItems.find(item => f.id === 'all' || item.category === f.id);
                  if (firstOfCat) setActiveFAQ(firstOfCat.id);
                }}
                className={`px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all relative cursor-pointer ${
                  isActive
                    ? 'text-brand-burgundy'
                    : 'text-gray-400 hover:text-brand-charcoal'
                }`}
              >
                <span>{f.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="faqFilterUnderline"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-brand-gold"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Accordion list */}
        <div className="space-y-4">
          {filteredFAQs.map((faq) => {
            const isOpen = activeFAQ === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-white border rounded-none transition-all duration-300 ${
                  isOpen 
                    ? 'border-brand-gold shadow-lg shadow-brand-burgundy/5' 
                    : 'border-brand-gold/10 hover:border-brand-gold/30'
                }`}
              >
                {/* Accordion trigger header bar */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex justify-between items-center space-x-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3.5">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 transition-colors ${isOpen ? 'text-brand-gold' : 'text-gray-400'}`} />
                    <h3 className={`text-sm sm:text-base font-serif font-bold ${isOpen ? 'text-brand-burgundy' : 'text-brand-charcoal'}`}>
                      {faq.question}
                    </h3>
                  </div>
                  <div>
                    {isOpen ? (
                      <div className="p-1 bg-brand-burgundy text-brand-gold border border-brand-gold/30">
                        <ChevronUp className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="p-1 bg-brand-cream text-brand-gold border border-brand-gold/10 hover:border-brand-gold/45">
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </button>

                {/* Expanded content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-brand-gold/5"
                    >
                      <div className="p-6 sm:p-8 bg-brand-cream/35 text-xs sm:text-sm text-gray-500 leading-relaxed font-sans font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions conversion section */}
        <div className="mt-16 text-center border-t border-brand-gold/10 pt-12 space-y-4">
          <p className="text-gray-400 text-xs">Could not locate your specific logistics or nutritional protocol?</p>
          <div className="flex items-center justify-center space-x-2 text-brand-burgundy text-xs uppercase tracking-wider font-extrabold">
            <FileText className="w-4 h-4 text-brand-gold" />
            <span>We formulate bespoke guidelines for every event scale.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
