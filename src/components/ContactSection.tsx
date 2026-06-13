import React, { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { 
  Phone, Mail, MapPin, Clock, Send, MessageSquare, 
  CheckCircle, Loader2, RefreshCw, Calendar, ArrowUp, CalendarCheck2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  preferredPackage: string;
  subject: string;
  remarks: string;
}

interface ContactSectionProps {
  initialSubject?: string;
}

export default function ContactSection({ initialSubject = '' }: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<InquiryFormData | null>(null);
  const [receiptNumber, setReceiptNumber] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<InquiryFormData>({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      eventType: 'Wedding Ceremony',
      guestCount: 150,
      eventDate: '',
      preferredPackage: 'Royal Package (₹4,200/plate)',
      subject: initialSubject,
      remarks: ''
    }
  });

  // Watch for initialSubject changing, easily set form value when modal mounts
  React.useEffect(() => {
    if (initialSubject) {
      setValue('subject', initialSubject);
    }
  }, [initialSubject, setValue]);

  const onSubmitForm: SubmitHandler<InquiryFormData> = async (data) => {
    setIsSubmitting(true);
    
    // Simulate premium agency database / SMTP gateway delivery
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const uniqueReceipt = `DC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceiptNumber(uniqueReceipt);
    setSubmittedData(data);
    setIsSubmitting(false);
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    reset();
  };

  // Compile Dynamic WhatsApp Message text based on client inputs
  const compileWhatsAppUrl = () => {
    if (!submittedData) return '';
    const number = "919876543210"; // Concierge phone number
    const textMessage = `Hello Durvesh Catering! I have submitted a Royal Inquiry (ID: ${receiptNumber}). Here are our celebration parameters:
- Name: ${submittedData.fullName}
- Event Category: ${submittedData.eventType}
- Guests count: ${submittedData.guestCount} Plated Attendees
- Date of Celebration: ${submittedData.eventDate || 'TBD'}
- Preferred Cuisine package: ${submittedData.preferredPackage}
- Core Aspirations: ${submittedData.remarks || 'None'}
Looking forward to orchestrating an unforgettable feast!`;

    return `https://wa.me/${number}?text=${encodeURIComponent(textMessage)}`;
  };

  // Compile Mailto link
  const compileMailtoUrl = () => {
    if (!submittedData) return '';
    return `mailto:concierge@durveshcatering.com?subject=Royal%20Inquiry%20%5B${receiptNumber}%5D%20-${encodeURIComponent(submittedData.fullName)}&body=Dear%20Durvesh%20Catering%20Concierge%2C%0D%0A%0D%0AOur%20celebration%20details%20are%20as%20follows%3A%0D%0A-%20Full%20Name%3A%20${encodeURIComponent(submittedData.fullName)}%0D%0A-%20Phone%3A%20${encodeURIComponent(submittedData.phone)}%0D%0A-%20Event%20Category%3A%20${encodeURIComponent(submittedData.eventType)}%0D%0A-%20Guest%20Count%3A%20${submittedData.guestCount}%0D%0A-%20Event%20Date%3A%20${encodeURIComponent(submittedData.eventDate)}%0D%0A-%20Selected%20Package%3A%20${encodeURIComponent(submittedData.preferredPackage)}%0D%0A%0D%0AAspirations%3A%20${encodeURIComponent(submittedData.remarks)}%0D%0A%0D%0ARegards%2C%0D%0A${encodeURIComponent(submittedData.fullName)}`;
  };

  return (
    <section id="contact" className="py-24 bg-brand-charcoal text-white relative overflow-hidden font-sans">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-[500px] bg-brand-burgundy/15 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-extrabold block">
            THE ROYAL INQUIRY PORTAL
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium tracking-tight">
            Initiate Your Sovereign <br />
            <span className="text-brand-gold italic">Celebration Registry</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand-gold mx-auto mt-2" />
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
            Submit your celebration parameters. Our elite event concierge panel will analyze your requirements and draft a custom culinary layout within 12 hours.
          </p>
        </div>

        {/* Form panel / info cards split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left panel: Info cards, Operating Hours & Stylized Interactive Map coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Business Contact details Cards */}
            <div className="bg-brand-dark border border-brand-gold/15 p-8 space-y-6">
              <h3 className="text-base font-serif font-bold text-brand-gold uppercase tracking-wider block">
                The Sovereign Office
              </h3>
              
              <ul className="space-y-5 text-sm text-gray-300">
                <li className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-xs uppercase tracking-wider">Mailing Residence:</strong>
                    <span className="text-xs text-gray-400 font-light mt-0.5 block leading-normal">
                      Durvesh House, 14 Sovereign Lane, Palace Heights, Mumbai, Maharashtra 400001
                    </span>
                  </div>
                </li>
                
                <li className="flex items-start space-x-3.5 border-t border-white/5 pt-4">
                  <Phone className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-xs uppercase tracking-wider">Direct Concierge Link:</strong>
                    <a href="tel:+919876543210" className="text-xs text-gray-400 hover:text-brand-gold transition-colors block mt-0.5">
                      +91 98765 43210
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start space-x-3.5 border-t border-white/5 pt-4">
                  <Mail className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-xs uppercase tracking-wider">Secure Inbox:</strong>
                    <a href="mailto:concierge@durveshcatering.com" className="text-xs text-gray-400 hover:text-brand-gold transition-colors block mt-0.5">
                      concierge@durveshcatering.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-3.5 border-t border-white/5 pt-4">
                  <Clock className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white text-xs uppercase tracking-wider">Working Hours:</strong>
                    <span className="text-xs text-gray-400 font-light mt-0.5 block leading-relaxed">
                      Office Reception: Mon - Sat, 9:00 AM - 8:00 PM <br />
                      Event Operations: 24/7 (Prior reservation only)
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Stylized custom Interactive Google coordinate Map */}
            <div className="bg-brand-dark border border-brand-gold/15 p-6 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-xs uppercase tracking-widest font-bold text-brand-gold">
                  Visual Location map Coordinates
                </span>
                <span className="text-[9px] bg-brand-burgundy text-[#deb04c] px-2 py-0.5 font-bold">
                  mumbai, in
                </span>
              </div>
              
              {/* Premium agency stylized SVG/Glassmorphism map mockup */}
              <div className="relative h-44 bg-[#111] overflow-hidden border border-white/5 flex items-center justify-center text-center">
                
                {/* Simulated coordinate grids and vectors */}
                <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                  backgroundImage: 'radial-gradient(circle, #555 1px, transparent 1px)',
                  backgroundSize: '16px 16px'
                }} />
                
                {/* Decorative map lines */}
                <div className="absolute w-[200%] h-0.5 bg-brand-gold/20 rotate-12 -translate-x-12" />
                <div className="absolute w-[200%] h-0.5 bg-brand-gold/10 -rotate-45" />
                <div className="absolute w-[200%] h-0.5 bg-brand-burgundy/20 rotate-45 -translate-y-6" />
                
                {/* Brand landmark mark */}
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-12 h-12 bg-brand-burgundy rounded-full flex items-center justify-center border border-brand-gold text-brand-gold z-10 shadow-xl relative"
                >
                  <MapPin className="w-5 h-5" />
                  <span className="absolute -bottom-7 bg-brand-burgundy border border-brand-gold/30 text-[8px] tracking-wider uppercase px-2 py-0.5 text-white whitespace-nowrap">
                    Durvesh Headquarters
                  </span>
                </motion.div>

                {/* Sub narrative guide */}
                <div className="absolute bottom-2 right-2 text-[9px] text-gray-500 font-mono">
                  18°57\'N | 72°49\'E
                </div>
              </div>

              <div className="text-center">
                <a
                  href="https://maps.google.com/?q=Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-widest font-bold text-brand-gold hover:text-white transition-colors"
                >
                  Open in Real Google Maps ↗
                </a>
              </div>
            </div>

          </div>

          {/* Right panel: Validation-backed luxury Booking Form / Receipt state selector (7 cols) */}
          <div className="lg:col-span-7 bg-brand-dark/50 border border-brand-gold/15 p-6 sm:p-10 shadow-xl relative backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-brand-gold/15 pointer-events-none" />

            <AnimatePresence mode="wait">
              {!submittedData ? (
                // FIRST STATE: RENDER THE BEAUTIFUL VALIDATED INPUT FORMS
                <motion.form
                  key="contact-inputs"
                  onSubmit={handleSubmit(onSubmitForm)}
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-1.5 pb-2 border-b border-white/5">
                    <h3 className="text-base font-serif font-bold text-white uppercase tracking-wider block">
                      Inquiry Dossier
                    </h3>
                    <p className="text-[10px] text-gray-400">Please provide precise contact parameters and occasion goals.</p>
                  </div>

                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label htmlFor="fullName" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Your Full Name *</label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="e.g. Vikramaditya Oberoi"
                        {...register('fullName', { required: 'Please supply your noble full name.' })}
                        className={`w-full bg-[#121212] border px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors ${
                          errors.fullName ? 'border-red-500' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{errors.fullName.message}</span>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="email" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Secure Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        placeholder="e.g. vikram@oberoiestates.com"
                        {...register('email', { 
                          required: 'Your contact email is required.',
                          pattern: { value: /^\S+@\S+$/i, message: 'Please provide a valid inbox coordinate.' }
                        })}
                        className={`w-full bg-[#121212] border px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-red-400 mt-1 block">{errors.email.message}</span>}
                    </div>
                  </div>

                  {/* Row 2: Phone & Celebration Category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label htmlFor="phone" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Contact Phone number *</label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="e.g. +91 98765 43210"
                        {...register('phone', { 
                          required: 'Please supply a contact telephone value.',
                          pattern: { value: /^[0-9+ ]{8,16}$/i, message: 'Please provide a realistic mobile parameter.' }
                        })}
                        className={`w-full bg-[#121212] border px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors ${
                          errors.phone ? 'border-red-500' : 'border-white/10 focus:border-brand-gold'
                        }`}
                      />
                      {errors.phone && <span className="text-[10px] text-red-400 mt-1 block">{errors.phone.message}</span>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="eventType" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Celebration Category</label>
                      <select
                        id="eventType"
                        {...register('eventType')}
                        className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold custom-select"
                      >
                        <option value="Wedding Ceremony">Wedding Ceremony feast</option>
                        <option value="Corporate Banquet">Corporate Board Banquet/Summit</option>
                        <option value="Elite Private Gathering">Elite Private Tasting Dinner</option>
                        <option value="Royal Birthday Anniversary">Royal Birthday celebration</option>
                        <option value="Exquisite Buffet Launch">Structured Luxury Buffet Layout</option>
                        <option value="Theatric Live Cooking">Theatrical Live station cooking</option>
                        <option value="Prestige Outdoor Retreat">Outdoor mobile kitchen retreat</option>
                        <option value="Bespoke Conceptual Feast">Bespoke Conceptual custom feast</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Guest count & Event Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label htmlFor="guestCount" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Plated Attendees count *</label>
                      <input
                        id="guestCount"
                        type="number"
                        min="10"
                        max="3000"
                        {...register('guestCount', { required: 'Please estimate your guest counts.' })}
                        className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="eventDate" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Celebration Target Date *</label>
                      <input
                        id="eventDate"
                        type="date"
                        required
                        {...register('eventDate', { required: 'Please specify the celebration date.' })}
                        className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                  </div>

                  {/* Choice package selector */}
                  <div className="space-y-1">
                    <label htmlFor="preferredPackage" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Preferred Cuisine Package</label>
                    <select
                      id="preferredPackage"
                      {...register('preferredPackage')}
                      className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-gold"
                    >
                      <option value="Silver Package (₹1,800/plate)">Silver culinary Tier (₹1,800 / Plate)</option>
                      <option value="Gold Package (₹2,800/plate)">Gold aristocratic Tier (₹2,800 / Plate)</option>
                      <option value="Royal Package (₹4,200/plate)">Royal sovereign Masterpiece (₹4,200 / Plate)</option>
                      <option value="Platinum Package (₹6,500/plate)">Platinum Imperial Bespoke (₹6,500 / Plate)</option>
                      <option value="Bespoke Conceptual pricing matrix">Fully Custom Concept formulation (Budget TBD)</option>
                    </select>
                  </div>

                  {/* Core subject line */}
                  <div className="space-y-1">
                    <label htmlFor="subject" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Inquiry subject / Prompt Highlight</label>
                    <input
                      id="subject"
                      type="text"
                      placeholder="e.g. Udaipur Fort wedding layout query"
                      {...register('subject')}
                      className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  {/* Core comments / remarks */}
                  <div className="space-y-1">
                    <label htmlFor="remarks" className="block text-[10px] uppercase tracking-widest text-[#deb04c] font-semibold">Aesthetic Aspirations & dietary instructions</label>
                    <textarea
                      id="remarks"
                      rows={4}
                      placeholder="e.g. Saffron allergy checks, require active live nitrogen pastry carts and copper floral layout tables..."
                      {...register('remarks')}
                      className="w-full bg-[#121212] border border-white/10 px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand-gold font-sans leading-relaxed"
                    />
                  </div>

                  {/* Actions wrapper */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold border border-brand-gold/30 px-6 py-4 text-xs uppercase tracking-[0.25em] font-extrabold transition-all duration-300 flex items-center justify-center space-x-2.5 shadow-xl cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-brand-gold" />
                          <span>Delivering parameters...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-brand-gold" />
                          <span>Submit Noble Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                // SECOND STATE: SUBMISSION SUCCESSFUL - RENDER THE MAJESTIC INQUIRY RECEIPT
                <motion.div
                  key="contact-receipt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="flex justify-center flex-col items-center">
                    <div className="w-16 h-16 bg-brand-gold/15 rounded-full flex items-center justify-center border border-brand-gold mb-3.5">
                      <CalendarCheck2 className="w-8 h-8 text-brand-gold" />
                    </div>
                    <span className="text-brand-gold font-bold text-[10px] uppercase tracking-[0.3em] block">
                      Secured Sovereign Receipt
                    </span>
                    <h3 className="font-serif text-2xl font-bold mt-1 text-white block">
                      Noble Entry Recorded!
                    </h3>
                  </div>

                  <hr className="border-white/5" />

                  {/* Elegant printed bill format detailing parameters */}
                  <div className="text-left bg-brand-dark/95 border border-brand-gold/30 p-6 sm:p-8 font-sans space-y-4 shadow-inner relative overflow-hidden">
                    {/* Simulated watermark */}
                    <div className="absolute inset-0 opacity-[0.02] flex items-center justify-center select-none pointer-events-none text-brand-gold font-serif text-[4rem] font-bold">
                      DURVESH
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono tracking-wider border-b border-white/5 pb-2">
                      <span>INQUIRY CODE: {receiptNumber}</span>
                      <span>DATE: 2026-06-12 (UTC)</span>
                    </div>

                    <ul className="space-y-3.5 text-xs text-gray-300">
                      <li className="flex justify-between">
                        <span className="text-gray-400">Noble Patrons Name:</span>
                        <strong className="text-white">{submittedData.fullName}</strong>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Communication Node:</span>
                        <span className="text-white font-mono">{submittedData.email}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Telephone line:</span>
                        <span className="text-white font-mono">{submittedData.phone}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Celebration Style:</span>
                        <span className="text-white">{submittedData.eventType}</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Roster Estimate:</span>
                        <strong className="text-brand-gold">{submittedData.guestCount} Plated Attendees</strong>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-400">Celebration Date:</span>
                        <span className="text-white">{submittedData.eventDate || 'To Be Confirmed'}</span>
                      </li>
                      <li className="flex justify-between border-t border-white/5 pt-3">
                        <span className="text-gray-400">Selected Cuisine layout:</span>
                        <strong className="text-brand-gold">{submittedData.preferredPackage}</strong>
                      </li>
                    </ul>

                    {submittedData.remarks && (
                      <div className="pt-3 border-t border-white/5 space-y-1">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-bold">Core Aspirations Logged:</span>
                        <p className="text-[11px] text-gray-400 italic leading-relaxed">
                          "{submittedData.remarks}"
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed max-w-md mx-auto">
                    An email copy of this inquiry has been dispatched to your inbox. You can also directly connect with our Lead Concierge on WhatsApp for instant coordination.
                  </p>

                  {/* Functional WhatsApp integration & Direct Email action buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <a
                      href={compileWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] text-white hover:bg-[#1ebd5d] py-3 text-xs uppercase tracking-wider font-extrabold flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Chat WhatsApp Concierge</span>
                    </a>
                    
                    <a
                      href={compileMailtoUrl()}
                      className="bg-brand-burgundy text-white hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold border border-brand-gold/30 py-3 text-xs uppercase tracking-wider font-extrabold flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Dispatch Email copy</span>
                    </a>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={handleResetForm}
                      className="text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors flex items-center justify-center space-x-1.5 mx-auto cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
