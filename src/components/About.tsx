import React from 'react';
import { ShieldCheck, Flame, Sparkles, Award, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const coreValues = [
    {
      title: 'Flawless Culinary Art',
      dec: 'Our craft is non-negotiable. Every ingredient is sourced organic, prepped fresh, and plated with Michelin precision.',
      icon: Flame
    },
    {
      title: 'Primal Client Security',
      dec: 'From rigorous sanitation checks to smooth timing schedules, our concierge handles files quietly so hosts remain stress-free.',
      icon: ShieldCheck
    },
    {
      title: 'Gold-Standard Detail',
      dec: 'We match menu aesthetics to your floral parameters, printing custom calligraphy cards on fine imported ivory papers.',
      icon: Sparkles
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-cream relative overflow-hidden font-sans">
      {/* Decorative gold background circles */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-brand-gold/2.5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Overlapping Elegant Image Composition (45% space) */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 space-y-4">
              
              {/* Main large portrait image with gold frame */}
              <div className="border border-brand-gold/60 p-2 bg-white shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
                  alt="Durvesh Chef preparing Gastronomy"
                  className="w-full h-[450px] object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Floating gold royal stamp label */}
                <div className="absolute -bottom-6 -right-6 bg-brand-burgundy text-white p-5 border border-brand-gold/40 shadow-xl hidden sm:block">
                  <div className="text-center">
                    <span className="block text-2xl font-serif font-bold text-brand-gold">15+</span>
                    <span className="block text-[8px] uppercase tracking-widest text-gray-300">Years of Luxury</span>
                  </div>
                </div>
              </div>

              {/* Smaller overlapping landscape image */}
              <div className="absolute -top-10 -left-10 w-48 h-48 border border-brand-gold/30 p-1.5 bg-white shadow-xl hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=500"
                  alt="Plating detail"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Behind layout decoration */}
            <div className="absolute -bottom-8 -left-8 w-64 h-64 border-l-2 border-b-2 border-brand-gold/20 -z-0 pointer-events-none" />
          </div>

          {/* Right Column: Narrative (55% space) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-brand-gold text-xs uppercase tracking-[0.25em] font-extrabold block">
                THE LORE OF DURVESH CATERING
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-brand-charcoal tracking-tight">
                Where Elite Storytelling <br />
                <span className="text-brand-burgundy italic">Meets Exquisite Cuisine</span>
              </h2>
              <div className="w-20 h-0.5 bg-brand-gold mt-2" />
            </div>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Founded on the pillars of impeccable five-star hospitality, Durvesh Catering has spent over fifteen years perfecting the art of celebratory culinary theater. What began as an intimate haute-cuisine boutique has blossomed into the country’s premier choice for royal luxury weddings, prestigious executive summits, and confidential private estates.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2 bg-white/70 backdrop-blur-md p-5 border-l-2 border-brand-gold shadow-xs">
                <h3 className="text-sm uppercase tracking-widest font-bold text-brand-burgundy">Our Mission</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  To transcend standard service models, engineering flawless sensory journeys where gastronomy becomes unforgettable fine art.
                </p>
              </div>
              <div className="space-y-2 bg-white/70 backdrop-blur-md p-5 border-l-2 border-brand-gold shadow-xs">
                <h3 className="text-sm uppercase tracking-widest font-bold text-brand-burgundy">Our Vision</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  To remain the absolute sovereign benchmark in luxury event hospitality, continuously reviving cuisines with modern culinary craft.
                </p>
              </div>
            </div>

            <hr className="border-brand-gold/20" />

            {/* Why Clients Trust Us Grid */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400">
                WHY THE SOVEREIGNS TRUST US
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {coreValues.map((val, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-brand-burgundy/10 flex items-center justify-center">
                        <val.icon className="w-4 h-4 text-brand-burgundy" />
                      </div>
                      <h4 className="text-xs font-bold uppercase tracking-wide text-brand-charcoal">
                        {val.title}
                      </h4>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {val.dec}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
