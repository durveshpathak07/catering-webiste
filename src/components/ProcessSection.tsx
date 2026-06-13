import React, { useState } from 'react';
import { processSteps } from '../data';
import { ChefHat, Compass, ClipboardCheck, Wine, Flame, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(1);

  // Selector icon mapper helper
  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <Compass className="w-5 h-5" />;
      case 2: return <ClipboardCheck className="w-5 h-5" />;
      case 3: return <Wine className="w-5 h-5" />;
      case 4: return <ChefHat className="w-5 h-5" />;
      case 5: return <Flame className="w-5 h-5" />;
      case 6: return <Sparkles className="w-5 h-5" />;
      default: return <ChefHat className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-brand-charcoal text-white relative overflow-hidden font-sans">
      {/* Decorative vertical lines and backdrop drops */}
      <div className="absolute top-0 left-12 w-96 h-96 bg-brand-burgundy/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-12 right-12 w-96 h-96 bg-brand-gold/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE GASTRONOMIC DEPLOYMENT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Our Orchestration <br />
            <span className="text-brand-gold italic">From Blueprint to Presentation</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Crafting royal flavor spectacles demands a highly synchronized, scientific choreography. We leave absolutely nothing to chance.
          </p>
        </div>

        {/* Process Stepper Navigation */}
        <div className="flex flex-wrap justify-between items-center max-w-4xl mx-auto gap-4 mb-16 border-b border-white/5 pb-8">
          {processSteps.map((step) => {
            const isActive = activeStep === step.step;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStep(step.step)}
                className={`flex items-center space-x-2.5 px-4 py-3 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-burgundy text-white border-brand-gold shadow-lg font-bold'
                    : 'bg-brand-dark/40 text-gray-400 border-white/5 hover:border-brand-gold/30 hover:text-white'
                }`}
              >
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${
                  isActive ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'bg-transparent text-gray-500 border-gray-700'
                }`}>
                  {step.step}
                </div>
                <div className="text-left">
                  <span className="block text-[8px] uppercase tracking-widest text-[#deb04c] font-semibold leading-none mb-0.5">STEP {step.step}</span>
                  <span className="block text-xs uppercase tracking-wide font-bold leading-none">{step.title.split(' ')[1] || step.title.split(' ')[0]}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Highlighted Step Content details */}
        {processSteps.map((step) => {
          if (step.step !== activeStep) return null;
          return (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-brand-dark border border-white/10 p-8 sm:p-14 shadow-2xl items-center max-w-5xl mx-auto relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-brand-gold/10 pointer-events-none" />

              {/* Big step number background */}
              <div className="absolute top-4 left-6 text-brand-gold/5 font-serif font-bold text-[8rem] sm:text-[11rem] select-none leading-none pointer-events-none">
                0{step.step}
              </div>

              {/* Details column (6 cols) */}
              <div className="lg:col-span-7 space-y-6 relative z-10">
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 text-brand-gold pt-4">
                    <div className="p-2 border border-brand-gold/45 bg-brand-burgundy/40">
                      {getStepIcon(step.step)}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-extrabold text-[#deb04c]">STRATEGY PROTOCOL 0{step.step}</span>
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
                    {step.title}
                  </h3>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed max-w-xl font-light">
                  {step.description}
                </p>

                <hr className="border-white/5" />

                {/* Sub features list */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase tracking-widest text-[#deb04c] font-bold">OPERATIONAL ASSURANCES:</h4>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start text-xs text-gray-400 space-x-2.5">
                        <span className="text-brand-gold font-bold mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Graphic/Atmosphere visual column (5 cols) */}
              <div className="lg:col-span-5 relative">
                {/* Floating gold frame wrapper around Unsplash visual */}
                <div className="border border-brand-gold/40 p-2 bg-[#121212] shadow-xl relative z-10">
                  <img
                    src={
                      step.step === 1
                        ? 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600'
                        : step.step === 2
                        ? 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600'
                        : step.step === 3
                        ? 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=600'
                        : step.step === 4
                        ? 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600'
                        : step.step === 5
                        ? 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600'
                        : 'https://images.unsplash.com/photo-1555243896-bc9511790686?auto=format&fit=crop&q=80&w=600'
                    }
                    alt={step.title}
                    className="w-full h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Visual coordinate frame */}
                <div className="absolute -bottom-4 -left-4 w-full h-full border border-brand-gold/15 -z-0 pointer-events-none" />
              </div>

            </motion.div>
          );
        })}

      </div>
    </section>
  );
}
