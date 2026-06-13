import React, { useState, useEffect } from 'react';
import { ChefHat, Menu, X, Phone, CalendarRange } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenInquiry: (initialSubject?: string) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({ onOpenInquiry, activeSection, setActiveSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Our Story' },
    { id: 'services', label: 'Grand Services' },
    { id: 'menu', label: 'Bespoke Menu' },
    { id: 'gallery', label: 'Visual Logbook' },
    { id: 'portfolio', label: 'Event Registry' },
    { id: 'pricing', label: 'Pricing Tiers' },
    { id: 'process', label: 'Orchestration' },
    { id: 'faq', label: 'Assurance' },
    { id: 'contact', label: 'Inquire' }
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top micro-bar for contact/trust */}
      <div className="bg-brand-dark/95 border-b border-gold-800/20 text-gold-200 text-xs py-2 px-4 md:px-8 flex justify-between items-center z-50 relative font-sans">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-1">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-[11px] tracking-widest text-[#deb04c]">PRESTIGE SECURED 2026</span>
          </span>
          <span className="hidden md:inline text-[11px] tracking-widest">● FIVE-STAR QUALITY ACCREDITED</span>
        </div>
        <div className="flex items-center space-x-4">
          <a href="tel:+919876543210" className="hover:text-brand-gold transition-colors flex items-center space-x-1.5">
            <Phone className="w-3.5 h-3.5 text-brand-gold" />
            <span className="tracking-wide text-[11px] font-medium">+91 98765 43210</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 w-full z-40 transition-all duration-300 font-sans ${
          isScrolled
            ? 'bg-brand-dark/95 backdrop-blur-md shadow-lg border-b border-gold-950/40 py-3'
            : 'bg-brand-black/40 backdrop-blur-xs py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo Brand */}
          <div
            onClick={() => handleLinkClick('hero')}
            className="flex items-center space-x-2 cursor-pointer group"
            id="brand-logo"
          >
            <div className="w-10 h-10 bg-brand-burgundy rounded-full flex items-center justify-center border border-brand-gold/60 transition-transform group-hover:scale-105 duration-300">
              <ChefHat className="w-5.5 h-5.5 text-brand-gold" />
            </div>
            <div>
              <span className="text-xl font-serif font-bold text-brand-gold tracking-widest block leading-none">
                DURVESH
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white block mt-0.5 font-medium leading-none">
                Luxury Catering & Events
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <ul className="flex items-center space-x-1 text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => handleLinkClick(link.id)}
                      className={`px-3 py-2 transition-all relative ${
                        isActive
                          ? 'text-brand-gold font-semibold'
                          : 'text-gray-300 hover:text-white'
                      }`}
                    >
                      <span className="tracking-wider text-xs uppercase">{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="navUnderline"
                          className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-gold"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              onClick={() => onOpenInquiry()}
              className="ml-4 bg-brand-burgundy text-brand-ivory border border-brand-gold/40 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 px-5 py-2 rounded-none text-xs uppercase tracking-widest shadow-md flex items-center space-x-1.5 cursor-pointer"
            >
              <CalendarRange className="w-4 h-4" />
              <span>Royal Booking</span>
            </button>
          </nav>

          {/* Mobile Menu Toggle button */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={() => onOpenInquiry()}
              className="bg-brand-burgundy text-brand-ivory border border-brand-gold/30 hover:bg-brand-gold hover:text-[#111] transition-colors px-3 py-1.5 rounded-none text-[10px] uppercase tracking-widest font-medium"
            >
              Book
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-brand-gold hover:text-white transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[110px] bg-brand-dark/95 backdrop-blur-lg border-b border-brand-gold/30 shadow-2xl z-40 lg:hidden overflow-y-auto max-h-[calc(100vh-120px)]"
          >
            <div className="px-4 py-6 space-y-4">
              <ul className="space-y-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <button
                        onClick={() => handleLinkClick(link.id)}
                        className={`w-full text-left py-2.5 px-4 rounded-none border-l-2 transition-all ${
                          isActive
                            ? 'border-brand-gold bg-brand-burgundy/25 text-brand-gold font-bold'
                            : 'border-transparent text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="tracking-wide text-sm uppercase">{link.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4 border-t border-brand-gold/10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full bg-brand-gold text-brand-dark py-3 text-center uppercase tracking-widest text-xs font-bold transition-all hover:bg-brand-gold-dark"
                >
                  Request A Bespoke Plan
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
