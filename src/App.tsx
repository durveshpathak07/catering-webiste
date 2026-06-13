/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChefHat, Sparkles, Scale, Info, CornerDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Modular Luxury Components
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import Portfolio from './components/Portfolio';
import PricingSection from './components/PricingSection';
import ProcessSection from './components/ProcessSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  
  // Dynamic Inquiry Modal State coordinates
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [modalInitialSubject, setModalInitialSubject] = useState('');

  // Initial luxury loader splash screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  // Monitor continuous scroll coordinates to dynamically sync high-light headers
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        'hero', 'about', 'services', 'menu', 'gallery', 
        'portfolio', 'pricing', 'process', 'faq', 'contact'
      ];
      
      const scrollPosition = window.scrollY + 200; // Offset check

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handler to open global booking modal with pre-loaded topics
  const handleOpenInquiryModal = (initialSubject: string = '') => {
    setModalInitialSubject(initialSubject);
    setIsInquiryModalOpen(true);
  };

  // Nav helper for internal actions
  const handleInternalNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-brand-ivory text-brand-charcoal min-h-screen relative font-sans selection:bg-brand-burgundy selection:text-white">
      
      {/* 1. LUXURY INITIAL SPLASH LOADER */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="luxury-splash-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 bg-[#0A0A0A] flex flex-col justify-center items-center text-white"
            style={{ overflow: 'hidden' }}
          >
            {/* Subtle floating patterns behind */}
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-brand-burgundy/5 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 w-96 h-96 bg-brand-gold/2.5 blur-3xl rounded-full pointer-events-none" />

            {/* Premium Gold loader items */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="flex flex-col items-center space-y-6"
            >
              {/* Crest Logo */}
              <div className="relative">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                  className="w-20 h-20 rounded-full border border-dashed border-brand-gold/40 flex items-center justify-center p-1"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <ChefHat className="w-8 h-8 text-brand-gold" />
                </div>
              </div>

              {/* Brand Letter Spacing build */}
              <div className="text-center space-y-2">
                <motion.h1
                  initial={{ letterSpacing: '0.1em', opacity: 0 }}
                  animate={{ letterSpacing: '0.4em', opacity: 1 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                  className="text-2xl md:text-3xl font-serif font-black text-brand-gold uppercase tracking-[0.4em]"
                >
                  DURVESH
                </motion.h1>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="text-[10px] uppercase tracking-[0.25em] text-gray-400 block font-medium"
                >
                  Luxury Catering & Events
                </motion.span>
              </div>

              {/* Status slider indicator bar */}
              <div className="w-36 h-[1.5px] bg-white/5 relative overflow-hidden">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-brand-gold to-transparent"
                />
              </div>

              {/* Five star trust tag */}
              <div className="text-[9px] uppercase tracking-widest text-[#deb04c] flex items-center space-x-1 font-bold pt-4 opacity-50">
                <Sparkles className="w-3 h-3 text-brand-gold animate-pulse" />
                <span>Five-star accredited hospitality</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. MAIN SYSTEM LAYOUT (RENDERED ONCE LOAD FINISHED) */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Header sticky bar */}
          <Header
            onOpenInquiry={handleOpenInquiryModal}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />

          {/* Sections list in structural flow */}
          <main>
            {/* Home section */}
            <Hero
              onOpenInquiry={handleOpenInquiryModal}
              onNavigate={handleInternalNavigate}
            />

            {/* About Us section */}
            <About />

            {/* Services bento section (supports fullscreen detailed overlays) */}
            <ServicesSection
              onOpenInquiry={handleOpenInquiryModal}
              selectedServiceId={selectedServiceId}
              setSelectedServiceId={setSelectedServiceId}
            />

            {/* Featured Menu section */}
            <MenuSection
              onOpenInquiry={handleOpenInquiryModal}
            />

            {/* Gallery masonry visual logging section with zoom Lightbox */}
            <GallerySection
              onOpenInquiry={handleOpenInquiryModal}
            />

            {/* Event past registry portfolio section */}
            <Portfolio
              onOpenInquiry={handleOpenInquiryModal}
            />

            {/* Pricing Tiers package comparison section */}
            <PricingSection
              onOpenInquiry={handleOpenInquiryModal}
            />

            {/* Orchestration process stepper timeline section */}
            <ProcessSection />

            {/* FAQ assurance accordion section */}
            <FAQSection />

            {/* Contact inquiry form page section */}
            <ContactSection />
          </main>

          {/* Majestic Footer quick navigation maps */}
          <Footer
            onOpenInquiry={handleOpenInquiryModal}
            onNavigate={handleInternalNavigate}
          />

          {/* GLOBAL popup booking concierge modal */}
          <InquiryModal
            isOpen={isInquiryModalOpen}
            onClose={() => setIsInquiryModalOpen(false)}
            initialSubject={modalInitialSubject}
          />

        </motion.div>
      )}

    </div>
  );
}
