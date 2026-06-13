/**
 * Types & Interfaces for Durvesh Catering Website
 */

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedDescription: string;
  features: string[];
  image: string;
  iconName: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'starters' | 'main-course' | 'desserts' | 'beverages' | 'signature';
  subcategory: string;
  description: string;
  price: number;
  tags: string[];
  image: string;
  isSignature?: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'weddings' | 'corporate' | 'private' | 'culinary';
  title: string;
  description: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface PortfolioItem {
  id: string;
  title: string;
  date: string;
  location: string;
  guestCount: number;
  type: string;
  review: {
    clientName: string;
    role: string;
    rating: number;
    text: string;
    avatar?: string;
  };
  image: string;
}

export interface PackageTier {
  id: string;
  name: 'Silver' | 'Gold' | 'Royal' | 'Platinum';
  tagline: string;
  pricePerPlate: number;
  minGuests: number;
  highlighted: boolean;
  features: {
    drinkService: string;
    startersCount: number;
    mainsCount: number;
    dessertsCount: number;
    liveStationsCount: number;
    eventCoordination: boolean;
    serviceStaff: string;
    crockeryType: string;
  };
  additionalServices: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'pricing' | 'customization' | 'logistics';
}

export interface Testimonial {
  id: string;
  name: string;
  eventDate: string;
  eventType: string;
  rating: number;
  text: string;
  tagline: string;
  image: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  details: string[];
}
