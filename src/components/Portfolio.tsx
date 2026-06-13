import React, { useState } from 'react';
import { portfolioItems } from '../data';
import { Star, MapPin, Calendar, Users, Trophy, Quote, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PortfolioProps {
  onOpenInquiry: (initialSubject?: string) => void;
}

export default function Portfolio({ onOpenInquiry }: PortfolioProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeEvent = portfolioItems[activeIndex];

  return (
    <section id="portfolio" className="py-24 bg-brand-cream relative overflow-hidden font-sans">
      {/* Decorative side badge coordinates */}
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-brand-burgundy/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE CELEBRATION REGISTRY
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-charcoal tracking-tight">
            Historic Banquets & <br />
            <span className="text-brand-burgundy italic">Sovereign Chronicles</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
            Real records of absolute five-star precision executed inside castles, executive ballrooms, and tropical private gardens. Explore real guest scales, formats, and true client testimonials.
          </p>
        </div>

        {/* Master layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Event Selector sidebar (col-span-4) */}
          <div className="lg:col-span-4 flex flex-col justify-start space-y-4">
            <span className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">
              SELECT CHRONICLE TO INSPECT:
            </span>
            
            <div className="space-y-3.5">
              {portfolioItems.map((event, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={event.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left p-5 transition-all border rounded-none relative flex flex-col justify-center cursor-pointer ${
                      isActive
                        ? 'bg-brand-burgundy text-white border-brand-gold shadow-lg translate-x-1'
                        : 'bg-white hover:bg-brand-cream text-brand-charcoal border-brand-gold/10 hover:border-brand-gold/35'
                    }`}
                  >
                    <span className={`text-[9px] uppercase tracking-wider font-extrabold mb-1.5 ${isActive ? 'text-brand-gold' : 'text-gray-400'}`}>
                      {event.type}
                    </span>
                    <h3 className="font-serif text-sm font-bold block leading-tight">
                      {event.title}
                    </h3>
                    <span className={`text-xs block mt-1.5 font-light ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                      {event.location.split(',')[1] || event.location}
                    </span>
                    
                    {isActive && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gold">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="bg-brand-dark text-white p-5 space-y-3.5 border border-brand-gold/20 flex-grow hidden lg:flex flex-col justify-end">
              <div className="flex items-center space-x-2 text-brand-gold">
                <Trophy className="w-5 h-5 text-[#deb04c]" />
                <span className="text-xs uppercase tracking-widest font-bold">Absolute Assurance</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Every event profile represents real chef deployment parameters, legal clearances, and exact customer approvals.
              </p>
            </div>
          </div>

          {/* Right panel: Active Chronicle Showcase (col-span-8) */}
          <div className="lg:col-span-8 bg-white border border-brand-gold/10 p-6 sm:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-brand-gold/15 pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Event header & details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  
                  {/* Event key photo with gold badge frame */}
                  <div className="border border-brand-gold/30 p-1.5 bg-brand-cream shadow-md">
                    <img
                      src={activeEvent.image}
                      alt={activeEvent.title}
                      className="w-full h-48 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Operational metrics */}
                  <div className="space-y-4">
                    <div>
                      <span className="bg-brand-burgundy/10 text-brand-burgundy border border-brand-burgundy/20 text-[9px] uppercase tracking-widest px-2.5 py-1 font-bold inline-block mb-2">
                        {activeEvent.type} Chronicles
                      </span>
                      <h3 className="text-xl font-serif font-bold text-brand-charcoal block leading-tight">
                        {activeEvent.title}
                      </h3>
                    </div>

                    <ul className="space-y-2.5 text-xs text-gray-600 font-sans">
                      <li className="flex items-center space-x-2.5">
                        <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0" />
                        <span><strong>Venue:</strong> {activeEvent.location}</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <Calendar className="w-4 h-4 text-brand-gold flex-shrink-0" />
                        <span><strong>Occasion Date:</strong> {activeEvent.date}</span>
                      </li>
                      <li className="flex items-center space-x-2.5">
                        <Users className="w-4 h-4 text-brand-gold flex-shrink-0" />
                        <span><strong>Guest Roster count:</strong> {activeEvent.guestCount} Plated Attendees</span>
                      </li>
                    </ul>
                  </div>

                </div>

                {/* Event review detailed quotes container */}
                <div className="bg-brand-cream/60 border-l-4 border-brand-gold p-6 space-y-4 relative">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-brand-gold/10" />
                  
                  {/* Rating stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(activeEvent.review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>

                  <p className="text-gray-700 italic text-sm leading-relaxed font-serif">
                    "{activeEvent.review.text}"
                  </p>

                  <div className="flex items-center space-x-3 pt-2">
                    {activeEvent.review.avatar && (
                      <img
                        src={activeEvent.review.avatar}
                        alt={activeEvent.review.clientName}
                        className="w-10 h-10 rounded-full object-cover border border-brand-gold/30"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div>
                      <h4 className="text-xs font-bold text-brand-charcoal">{activeEvent.review.clientName}</h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{activeEvent.review.role}</p>
                    </div>
                  </div>
                </div>

                {/* Conversion nudge */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-brand-burgundy/5 border border-brand-burgundy/10 p-5 gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-brand-burgundy">Planning a similar celebration profile?</h4>
                    <p className="text-[10px] text-gray-500 leading-normal">
                      We replicate similar structural logistics and customized chef recipes with effortless timing precision.
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenInquiry(`I would like to plan a similar celebration like ${activeEvent.title}`)}
                    className="w-full sm:w-auto bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark px-4 py-2 border border-brand-gold/30 hover:border-brand-gold text-[10px] uppercase tracking-widest font-extrabold transition-all cursor-pointer text-center"
                  >
                    Discuss Operational Framework
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
