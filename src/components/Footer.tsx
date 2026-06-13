import React from 'react';
import { ChefHat, Phone, Mail, MapPin, Clock, ArrowUp, Send, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenInquiry: (initialSubject?: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onOpenInquiry, onNavigate }: FooterProps) {
  
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-gray-300 font-sans border-t border-brand-gold/20 pt-16 pb-8 relative overflow-hidden">
      {/* Decorative gold foil leaf details in background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-burgundy/10 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Lore */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-brand-burgundy rounded-full flex items-center justify-center border border-brand-gold/60">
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
            
            <p className="text-gray-400 text-sm leading-relaxed font-serif italic">
              "Crafting memories worth culinary crowns. Every event is a symphony of flavor, presentation, and unmatched hospitality."
            </p>

            <div className="flex space-x-4">
              {['Facebook', 'Instagram', 'Twitter', 'Pinterest'].map((social) => (
                <a
                  key={social}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="w-8 h-8 rounded-full border border-gold-800/20 flex items-center justify-center text-xs text-gold-300 hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold transition-all duration-300"
                  title={`Durvesh Catering on ${social}`}
                >
                  <span className="sr-only">{social}</span>
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Exclusive Services Quick Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#deb04c] border-b border-brand-gold/20 pb-2">
              Grand Occasions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-gold transition-colors block">
                  Wedding Ceremony Masterpieces
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-gold transition-colors block">
                  Executive Corporate Banquets
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-gold transition-colors block">
                  Intimate Plated Soirees
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-gold transition-colors block">
                  Thematic Live Cooking Theatre
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-brand-gold transition-colors block">
                  Prestige Outdoor Expeditions
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Working Hours */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#deb04c] border-b border-brand-gold/20 pb-2">
              The Concierge
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  Durvesh House, 14 Sovereign Lane, Palace Heights, Mumbai, Maharashtra 400001
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-400 hover:text-brand-gold transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <a href="mailto:concierge@durveshcatering.com" className="text-gray-400 hover:text-brand-gold transition-colors">
                  concierge@durveshcatering.com
                </a>
              </li>
              <li className="flex items-start space-x-2.5 pt-2 border-t border-white/5">
                <Clock className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs uppercase text-gold-300 font-bold">Office Hours:</div>
                  <div className="text-xs text-gray-400">Mon - Sat: 9:00 AM - 8:00 PM</div>
                  <div className="text-xs text-gray-400">Sunday: Bookings & Events Only</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Guarantee */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#deb04c] border-b border-brand-gold/20 pb-2">
              Inward Luxury
            </h3>
            <p className="text-sm text-gray-400">
              Subscribe to obtain elite menu releases, visual tablescapes, and celebratory guidelines.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing to Durvesh Catering updates!'); }} className="flex">
              <input
                type="email"
                placeholder="Your email address..."
                required
                className="w-full bg-brand-charcoal border border-brand-gold/30 px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-gold"
              />
              <button
                type="submit"
                className="bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark transition-all px-4 flex items-center border-t border-r border-b border-brand-gold/30 hover:border-brand-gold cursor-pointer"
                title="Subscribe to newsletter"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            
            <div className="flex items-center space-x-2 text-xs text-brand-gold pt-2">
              <ShieldCheck className="w-4 h-4 text-[#deb04c]" />
              <span>100% Privacy. Five-Star culinary certified.</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <div className="text-center md:text-left space-y-1 mb-4 md:mb-0">
            <p>© {currentYear} Durvesh Catering & Event Management. All Sovereigns Reserved.</p>
            <p className="text-[10px] text-gray-600">
              Designed as a luxury gastronomic web installation. Serving the global elite with custom banquets.
            </p>
          </div>
          <div className="flex space-x-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#deb04c] transition-colors">Privacy Charter</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#deb04c] transition-colors">Sovereign Terms</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#deb04c] transition-colors">Safety Protocols</a>
          </div>
        </div>
      </div>

      {/* Floating Scroll Back To Top Button */}
      <button
        onClick={handleScrollToTop}
        className="fixed bottom-6 right-6 p-3 bg-brand-burgundy hover:bg-brand-gold hover:text-brand-dark text-brand-gold border border-brand-gold/40 rounded-none shadow-2xl transition-all hover:-translate-y-1 duration-300 group z-30 cursor-pointer"
        aria-label="Scroll back to top"
      >
        <ArrowUp className="w-5 h-5 text-current" />
      </button>
    </footer>
  );
}
