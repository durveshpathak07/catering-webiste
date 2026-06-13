import React from 'react';
import { X, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ContactSection from './ContactSection';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export default function InquiryModal({ isOpen, onClose, initialSubject = '' }: InquiryModalProps) {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#000]/90 backdrop-blur-md overflow-y-auto flex items-center justify-center font-sans"
        >
          <div className="absolute inset-0" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-brand-charcoal border border-brand-gold/30 w-full max-w-4xl relative z-10 shadow-2xl overflow-hidden my-8 sm:my-16"
          >
            {/* Header branding on top of modal */}
            <div className="bg-brand-dark/95 border-b border-gold-800/20 px-6 py-4 flex justify-between items-center text-brand-gold relative z-20">
              <div className="flex items-center space-x-2">
                <ChefHat className="w-5 h-5 text-brand-gold" />
                <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-white">
                  Durvesh Royal Concierge
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 px-2.5 bg-brand-burgundy border border-brand-gold/30 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300 text-xs font-bold text-brand-gold cursor-pointer uppercase tracking-widest flex items-center space-x-1"
                title="Close modal"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Embed the majestic contact section */}
            <div className="max-h-[calc(100vh-140px)] overflow-y-auto">
              {/* Reset some of the contact section margins of its wrapper so it embeds pristine */}
              <div className="px-1 -mt-8 sm:-mt-12 pb-12">
                <ContactSection initialSubject={initialSubject} />
              </div>
            </div>
            
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
