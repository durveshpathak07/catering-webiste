import React, { useState } from 'react';
import { packageTiers } from '../data';
import { PackageTier } from '../types';
import { Check, Info, ArrowDown, ArrowUp, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PricingProps {
  onOpenInquiry: (initialSubject?: string) => void;
}

export default function PricingSection({ onOpenInquiry }: PricingProps) {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-brand-charcoal text-white relative overflow-hidden font-sans">
      {/* Decorative vertical coordinates */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-brand-burgundy/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE CELEBRATION INVESTMENT
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Curated Hospitality Tiers & <br />
            <span className="text-brand-gold italic">Exquisite Packages</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Transparent gold-standard formulations tailored for diverse guest counts. Secure world-class culinary art paired with pristine crockery models and synchronized butler drop flows.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch mb-16">
          {packageTiers.map((tier) => {
            const isRoyal = tier.name === 'Royal';
            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`relative flex flex-col justify-between border p-8 transition-all duration-300 ${
                  isRoyal
                    ? 'bg-brand-burgundy border-brand-gold shadow-2xl scale-[1.03] z-10'
                    : 'bg-brand-dark border-white/5 hover:border-brand-gold/40'
                }`}
              >
                {/* Highlight Badge */}
                {isRoyal && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-dark text-[9px] uppercase tracking-[0.2em] font-black px-4 py-1 flex items-center space-x-1 whitespace-nowrap shadow-md">
                    <Star className="w-3 h-3 fill-brand-dark text-brand-dark" />
                    <span>Highly Commended Sovereign Tier</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Package Identity */}
                  <div className="text-center pb-6 border-b border-white/5 space-y-1.5">
                    <h3 className={`text-xl font-serif font-bold ${isRoyal ? 'text-white' : 'text-brand-gold'}`}>
                      {tier.name} Packages
                    </h3>
                    <p className={`text-[10px] uppercase tracking-widest ${isRoyal ? 'text-gold-200' : 'text-gray-400'}`}>
                      {tier.tagline}
                    </p>
                    
                    <div className="pt-4 flex justify-center items-baseline">
                      <span className="text-3xl sm:text-4xl font-serif font-semibold text-brand-gold">
                        ₹{tier.pricePerPlate}
                      </span>
                      <span className={`text-[10px] ml-1.5 uppercase tracking-wide ${isRoyal ? 'text-gold-200/75' : 'text-gray-400'}`}>
                        / Plate
                      </span>
                    </div>
                    
                    <span className={`text-[9px] uppercase tracking-wider block mt-1.5 ${isRoyal ? 'text-gray-300' : 'text-gray-500'}`}>
                      Min Roster: {tier.minGuests} Guests
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 text-xs text-gray-300 leading-normal">
                    <li className="flex items-start space-[#deb04c]">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Cocktails/Mocktails:</strong> {tier.features.drinkService}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Starters Count:</strong> {tier.features.startersCount}Passed Canapes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Main Courses:</strong> {tier.features.mainsCount} Signature Entries</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Dessert Pavilion:</strong> {tier.features.dessertsCount} Selection Items</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Active Live Stations:</strong> {tier.features.liveStationsCount} Sizzling Desks</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Staff Level:</strong> {tier.features.serviceStaff}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-brand-gold mr-2 flex-shrink-0 mt-0.5">✔</span>
                      <span><strong>Table Crockery:</strong> {tier.features.crockeryType}</span>
                    </li>
                  </ul>
                </div>

                {/* Card CTA Inquire */}
                <div className="pt-8">
                  <button
                    onClick={() => onOpenInquiry(`Inquiry for ${tier.name} Celebration Package (₹${tier.pricePerPlate}/plate)`)}
                    className={`w-full py-3.5 px-4 text-[10px] uppercase tracking-[0.2em] font-extrabold cursor-pointer border transition-all duration-300 text-center block ${
                      isRoyal
                        ? 'bg-brand-gold text-brand-dark border-brand-gold hover:bg-white hover:text-brand-dark hover:border-white shadow-lg'
                        : 'bg-brand-burgundy text-white border-brand-gold/40 hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold'
                    }`}
                  >
                    Inquire {tier.name} Package
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* FEATURE COMPARISON TABLE & INQUIRY BUTTONS */}
        <div className="text-center max-w-4xl mx-auto border-t border-white/5 pt-12">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="inline-flex items-center space-x-2 border border-brand-gold/30 bg-brand-dark/40 px-6 py-3 text-xs uppercase tracking-widest hover:border-brand-gold hover:text-brand-gold transition-all duration-300 cursor-pointer"
          >
            <span>{showComparison ? 'Collapse Feature Matrix' : 'Expand Feature Matrix'}</span>
            {showComparison ? <ArrowUp className="w-4 h-4 text-brand-gold" /> : <ArrowDown className="w-4 h-4 text-brand-gold" />}
          </button>

          <AnimatePresence>
            {showComparison && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden mt-8"
              >
                <div className="overflow-x-auto border border-white/10 shadow-xl bg-brand-dark">
                  <table className="w-full text-left text-xs text-gray-300 font-sans border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 bg-brand-burgundy/25 text-brand-gold text-[10px] uppercase tracking-widest font-bold">
                        <th className="p-4 sm:p-5">Catering Metric</th>
                        <th className="p-4 sm:p-5 text-center">Silver</th>
                        <th className="p-4 sm:p-5 text-center">Gold</th>
                        <th className="p-4 sm:p-5 text-center bg-brand-burgundy/40 text-white">Royal (Best)</th>
                        <th className="p-4 sm:p-5 text-center">Platinum</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Base Plate Investment</td>
                        <td className="p-4 text-center border-r border-white/5">₹1,800</td>
                        <td className="p-4 text-center border-r border-white/5">₹2,800</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 font-bold text-brand-gold">₹4,200</td>
                        <td className="p-4 text-center">₹6,500</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Minimum Host Count</td>
                        <td className="p-4 text-center border-r border-white/5">150 Guests</td>
                        <td className="p-4 text-center border-r border-white/5">100 Guests</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15">50 Guests</td>
                        <td className="p-4 text-center">30 Guests</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Passed Hors D\'oeuvres</td>
                        <td className="p-4 text-center border-r border-white/5">4 choices</td>
                        <td className="p-4 text-center border-r border-white/5">6 choices</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-brand-gold">8 choices</td>
                        <td className="p-4 text-center">10 choices</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Main Course Formulas</td>
                        <td className="p-4 text-center border-r border-white/5">6 choices</td>
                        <td className="p-4 text-center border-r border-white/5">8 choices</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-brand-gold">10 choices</td>
                        <td className="p-4 text-center">12 choices</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Active Chef Stations</td>
                        <td className="p-4 text-center border-r border-white/5">1 Station</td>
                        <td className="p-4 text-center border-r border-white/5">2 Stations</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-brand-gold">4 Stations</td>
                        <td className="p-4 text-center">6 Stations</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Table Dinnerware Fine</td>
                        <td className="p-4 text-center border-r border-white/5">Fine White Porcelain</td>
                        <td className="p-4 text-center border-r border-white/5">Bone china gold rim</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-brand-gold">Versace gold frames</td>
                        <td className="p-4 text-center">Custom crystals & silver</td>
                      </tr>
                      <tr className="border-b border-white/5 hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">Dry-Run Tasting for 6 VIPs</td>
                        <td className="p-4 text-center border-r border-white/5 text-gray-600">✖</td>
                        <td className="p-4 text-center border-r border-white/5 text-gray-600">✖</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-brand-gold">✔ Included</td>
                        <td className="p-4 text-center text-brand-gold">✔ Included</td>
                      </tr>
                      <tr className="hover:bg-white/2.5 transition-all">
                        <td className="p-4 font-bold border-r border-white/5">24k Gold leaf Infusions</td>
                        <td className="p-4 text-center border-r border-white/5 text-gray-600">✖</td>
                        <td className="p-4 text-center border-r border-white/5 text-gray-600">✖</td>
                        <td className="p-4 text-center border-r border-white/5 bg-brand-burgundy/15 text-gray-500">Add-on Option</td>
                        <td className="p-4 text-center text-brand-gold">✔ Included</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
