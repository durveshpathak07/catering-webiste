import React, { useState } from 'react';
import { servicesData } from '../data';
import { Service } from '../types';
import { 
  HeartHandshake, Briefcase, Award, Cake, Flame, MapPin, Sparkles, Utensils, 
  X, Check, CalendarRange, ArrowRight, ArrowLeft 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesSectionProps {
  onOpenInquiry: (initialSubject?: string) => void;
  selectedServiceId: string | null;
  setSelectedServiceId: (id: string | null) => void;
}

export default function ServicesSection({ onOpenInquiry, selectedServiceId, setSelectedServiceId }: ServicesSectionProps) {
  
  const handleOpenService = (id: string) => {
    setSelectedServiceId(id);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseService = () => {
    setSelectedServiceId(null);
    document.body.style.overflow = 'auto';
  };

  const activeService = servicesData.find(s => s.id === selectedServiceId);

  // Icon mapping helper
  const getIcon = (name: string) => {
    switch (name) {
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6" />;
      case 'Award': return <Award className="w-6 h-6" />;
      case 'Cake': return <Cake className="w-6 h-6" />;
      case 'FlameKindling': return <Utensils className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      default: return <Utensils className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-brand-charcoal text-white relative font-sans">
      {/* Decorative vertical line and gold ambient drops */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-burgundy/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-80 h-80 bg-brand-gold/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE GASTRONOMIC SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Curating Five-Star Hospitality <br />
            <span className="text-brand-gold italic">for Elite Occasions</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Every celebration has a unique soul. We design tailored visual layouts, sensory culinary theater, and perfect white-glove flows optimized for each event style.
          </p>
        </div>

        {/* Services Bento Grid (8 Services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group relative h-[380px] bg-brand-dark overflow-hidden border border-white/5 hover:border-brand-gold/40 transition-all duration-500 flex flex-col justify-end"
            >
              {/* Background Culinary Photo */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-brand-dark/10 group-hover:via-brand-dark/60 transition-all duration-300 z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Service content layout */}
              <div className="p-6 relative z-20 space-y-4">
                {/* Floating gold-bordered icon */}
                <div className="w-12 h-12 bg-brand-burgundy/80 text-brand-gold border border-brand-gold/30 rounded-none flex items-center justify-center mb-1 group-hover:bg-brand-gold group-hover:text-brand-dark group-hover:border-brand-gold transition-all duration-500">
                  {getIcon(service.iconName)}
                </div>

                <div className="space-y-1">
                  <span className="text-brand-gold text-[10px] uppercase tracking-widest block font-medium">
                    {service.subtitle}
                  </span>
                  <h3 className="text-lg font-serif font-bold group-hover:text-brand-gold transition-colors block">
                    {service.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                  {service.description}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => handleOpenService(service.id)}
                    className="text-xs uppercase tracking-widest text-[#deb04c] font-bold inline-flex items-center space-x-1 group-hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL-SCALE SERVICE DETAIL PAGE (MODAL-OVERLAY) AS REQUESTED */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#000]/95 backdrop-blur-md overflow-y-auto font-sans"
          >
            <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="bg-brand-dark border border-brand-gold/30 max-w-5xl w-full relative shadow-2xl rounded-none text-white my-auto overflow-hidden"
              >
                {/* Close absolute button */}
                <button
                  onClick={handleCloseService}
                  className="absolute top-6 right-6 z-30 p-2 bg-brand-burgundy border border-brand-gold/40 hover:bg-brand-gold hover:text-brand-dark transition-all transition-colors cursor-pointer"
                  aria-label="Close details page"
                >
                  <X className="w-5 h-5 text-current" />
                </button>

                {/* Grid for content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  
                  {/* Left structural image block */}
                  <div className="lg:col-span-5 relative h-64 lg:h-auto">
                    <div className="absolute inset-0 bg-gradient-to-r lg:bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent z-10" />
                    <img
                      src={activeService.image}
                      alt={activeService.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-6 left-6 z-20">
                      <span className="bg-brand-burgundy border border-brand-gold/40 text-brand-gold text-[10px] uppercase tracking-widest px-3 py-1 font-bold">
                        {activeService.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Right Narrative block (highly detailed storyteller page) */}
                  <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
                    <div className="space-y-1.5 pt-4">
                      <span className="text-brand-gold text-xs uppercase tracking-[0.2em] font-medium block">
                        Durvesh Exclusive Specialty
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                        {activeService.title}
                      </h2>
                      <div className="w-12 h-0.5 bg-brand-gold" />
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed font-sans font-light">
                      {activeService.detailedDescription}
                    </p>

                    {/* Features block */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-[#deb04c]">
                        WHAT THE CELEBRATION COMPRISES:
                      </h4>
                      <ul className="grid grid-cols-1 gap-2.5">
                        {activeService.features.map((feature, i) => (
                          <li key={i} className="flex items-start space-x-2.5 text-xs text-gray-400">
                            <span className="w-4 h-4 rounded-full bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5 text-brand-gold" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Section */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/5">
                      <button
                        onClick={() => {
                          handleCloseService();
                          onOpenInquiry(`Inquiry about ${activeService.title}`);
                        }}
                        className="bg-brand-burgundy text-brand-ivory hover:bg-brand-gold hover:text-brand-dark transition-all border border-brand-gold/40 px-6 py-3 text-xs uppercase tracking-widest font-bold shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <CalendarRange className="w-4 h-4" />
                        <span>Book {activeService.title}</span>
                      </button>
                      <button
                        onClick={handleCloseService}
                        className="bg-transparent text-gray-400 hover:text-white border border-white/10 hover:border-white/30 px-6 py-3 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back To All Services</span>
                      </button>
                    </div>

                  </div>

                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
