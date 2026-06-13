import { Service, MenuItem, GalleryItem, PortfolioItem, PackageTier, FAQItem, Testimonial, ProcessStep } from './types';

// Services Data as requested (Wedding, Corporate, Private, Birthday, Buffet, Live Station, Outdoor, Custom Event)
export const servicesData: Service[] = [
  {
    id: 'wedding-catering',
    title: 'Wedding Masterpieces',
    subtitle: 'Nuptial Gastronomy',
    description: 'Bespoke grand feasts meticulously designed for luxurious unions. From multi-course plated banquets to royal buffet affairs.',
    detailedDescription: 'Your wedding is a once-in-a-lifetime symphony of love, and the culinary presentation should be nothing short of breathtaking. Durvesh Catering crafts custom, fine-dining wedding menus that reflect your personal story. We orchestrate everything: gorgeous high-end food displays, synchronized white-glove server entries, curated wine pairings, and premium bespoke bars. Whether it is an opulent traditional grand ballroom feast or an intimate garden twilight banquet, we elevate your celebrations to legendary culinary heights.',
    features: [
      'Bespoke multi-course dinner menus crafted by master chefs',
      'Synchronized white-glove silver service and table styling',
      'Premium multi-tiered wedding cake styling & live dessert bars',
      'Exquisite welcome drink rituals & custom champagne towers',
      'Dedicated Bridal Coordinator & VIP table servers'
    ],
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    iconName: 'HeartHandshake'
  },
  {
    id: 'corporate-catering',
    title: 'Corporate Elite',
    subtitle: 'High-Impact Executive Events',
    description: 'Impeccable dining for board meetings, high-stakes product launches, annual galas, and prestigious black-tie dinners.',
    detailedDescription: 'Represent your brand with absolute confidence and elegance. Durvesh Catering delivers sophisticated gastronomic experiences that speak volumes of your corporate stature. We specialize in high-end plating, seamless bento premium business lunches, luxury buffet arrangements, and elite mocktail lounges. Our services are perfectly timed, visually stunning, and crafted to accommodate a global palette of dietary guidelines and refined preferences.',
    features: [
      'Sophisticated cold & hot passed hors d\'oeuvres',
      'Premium executive lunch bento boxes & elite buffets',
      'Seamless setups complying with corporate timelines',
      'Discreet, professional five-star uniformed staffing',
      'Worldwide dietary accommodations (Vegan, Gluten-Free, Organic)'
    ],
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Briefcase'
  },
  {
    id: 'private-events',
    title: 'Elite Private Gatherings',
    subtitle: 'Intimate Grand Tastings',
    description: 'Gourmet multi-course plated dinners designed for exclusive residences, birthdays, anniversaries, and luxury yacht charters.',
    detailedDescription: 'Turn your residence into a high-end Michelin-star establishment for an evening. Our customized private catering turns intimate celebrations into masterpieces of flavor. A private master chef will orchestrate a personalized menu focused on seasonal and premium ingredients, prepared right in your home kitchen, paired beautifully with an exquisite table layout, customized linens, and private sommelier-style drink services.',
    features: [
      'Interactive multi-course personalized plated menus',
      'Chef-guided narrative of each menu course',
      'Complete luxury table setting and floral coordination',
      'Post-event spotless clean-up service',
      'Customized premium menu cards for guests'
    ],
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Award'
  },
  {
    id: 'birthday-parties',
    title: 'Royal Birthday Celebrations',
    subtitle: 'Magnificent Milestones',
    description: 'Playful yet luxurious catering ideas, rich thematic sweet displays, interactive mocktail sliders, and exquisite culinary counters.',
    detailedDescription: 'Whether celebrating a grand golden jubilee milestone or a gorgeous high-society birthday, we design customized food styles that add color, luxury, and interactive fun. We craft unique theme elements, customize birthday pastries, build lavish dessert towers, and curate whimsical passed bites that delight guests of all generations with exceptional premium quality.',
    features: [
      'Thematic tablescapes and molecular gastronomy sliders',
      'Bespoke luxury artisan cake and decadent sweet boutiques',
      'Interactive child-friendly premium culinary options',
      'Fascinating candy bars and custom milkshakes',
      'Dynamic gourmet finger food service'
    ],
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Cake'
  },
  {
    id: 'buffet-services',
    title: 'Luxury Buffet Layouts',
    subtitle: 'A Feast of Abundance',
    description: 'Stunning copper, brass, and glass visual landscapes holding gourmet cuisines meticulously maintained at optimal temperatures.',
    detailedDescription: 'Our buffet dining is a feast for the eyes before it ever touches the palate. We present food across a curated multi-tiered landscape, utilizing luxurious brass-rubbed chafers, copper serveware, organic slate trays, and lavish floral installations. Every dish is continually refreshed, beautifully garnished, and maintained at the peak of flavor by our on-site culinary ambassadors.',
    features: [
      'Artisanal brass, modern glass, and rustic organic serveware',
      'Wide regional varieties from Pan-Asian, Mughlai, to French Classic',
      'Continuous replenishment and fresh culinary garnishing',
      'Interactive item tags with allergens and ingredient stories',
      'Professional carving active ambassadors'
    ],
    image: 'https://images.unsplash.com/photo-1555243896-bc9511790686?auto=format&fit=crop&q=80&w=1200',
    iconName: 'FlameKindling'
  },
  {
    id: 'live-food-stations',
    title: 'Spectacular Live Stations',
    subtitle: 'Gastronomy in Motion',
    description: 'Active cooking displays by culinary craftsmen: flashing teppanyakis, hand-streched pastas, nitrogen deserts, and artisanal bread-making.',
    detailedDescription: 'Bring active sensory theater to your events. Our live stations create a high-engagement environment where guests converse with gourmet chefs while custom-designing their meals. Watch the sizzle of pan-seared scallops, the aromatic flame of wok-tossed truffly noodles, or the magical vapor of cryogenic berry sorbets. It is part high-art entertainment, part absolute fresh flavor indulgence.',
    features: [
      'Liquid Nitrogen theatrical dessert crafting',
      'Gourmet Hand-pulled Artisan Pasta & Truffle Wheels',
      'Smoked BBQ Firepits and Flambé fruits',
      'Regional live culinary counters (Tacos, Woodfired, Chaats)',
      'Highly professional interactive master show-chefs'
    ],
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Flame'
  },
  {
    id: 'outdoor-catering',
    title: 'Prestige Outdoor Catering',
    subtitle: 'Wherever Your Heart Roams',
    description: 'State-of-the-art mobile kitchens delivering warm, five-star restaurant precision in high hills, countryside vineyards, or pristine beaches.',
    detailedDescription: 'Catering in open spaces requires strict logistical mastery. Durvesh Catering boasts peerless, military-grade outdoor kitchen setups that enable our chefs to sear, bake, grill, and presentation-finish meals anywhere on the planet with the exact same gourmet finesse as a five-star kitchen. We supervise absolute temperature control, water sanitization, and electricity lines cleanly behind the scenes.',
    features: [
      'Strict logistical mastery with premium mobile cold-chains',
      'Sophisticated setup for wind, temperature, and insect protection',
      'Starkly architectural wooden or metal outdoor bar pavilions',
      'Professional beachside or mountain glamping dinner profiles',
      'Highly sustainable green practices leaving zero waste'
    ],
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200',
    iconName: 'MapPin'
  },
  {
    id: 'custom-event-catering',
    title: 'Bespoke Concept Catering',
    subtitle: 'Tailored Beyond Borders',
    description: 'Imaginative culinary structures that fit specific high-fashion, custom gallery openings, architectural events, or historic themes.',
    detailedDescription: 'When standard menus simply will not suffice, we develop customized, abstract culinary frameworks. From edible canvas gardens, monochrome tasting boards, and color-coded luxury cocktail menus, to historic royal era recipes resurrected with contemporary gastronomy tools. Let us write a custom script for your mind, designing foods that are conversation pieces and memorable art highlights in themselves.',
    features: [
      'Interactive custom moodboard creation with food designers',
      'Historically inspired medieval feasts or neo-futurist dishes',
      'Edible architecture, molecular hanging bites, and mist machines',
      'Tailored matching uniforms and menu typeface scripts',
      'Exclusive private menu dry-run tastings for client panels'
    ],
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1200',
    iconName: 'Sparkles'
  }
];

// Featured Gallery Items
export const menuItems: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Edible Gold leaf Paneer Nawabi Tikka',
    category: 'starters',
    subcategory: 'Traditional Elite',
    description: 'Premium organic cottage cheese infused with fresh clotted cream, white saffron strands, and hand-capped with delicate edible 24k gold foil.',
    price: 1200,
    tags: ['Signature', 'Vegetarian', 'Royal'],
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=500',
    isSignature: true
  },
  {
    id: 's2',
    name: 'Truffle & Forest Morel Arancini',
    category: 'starters',
    subcategory: 'Italian Delicacy',
    description: 'Crisped Risotto balls filled with luxurious wild Italian morels and liquid black truffle heart, served over a rich parmesan foam.',
    price: 1450,
    tags: ['Gourmet', 'Vegetarian'],
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 's3',
    name: 'Caviar & Cream Blinis',
    category: 'starters',
    subcategory: 'Coastal Elite',
    description: 'Delicate buckwheat pancakes topped with chilled organic sour cream and ethically-harvested premium Ossetra caviar, micro dills.',
    price: 3200,
    tags: ['Exclusive', 'Seafood', 'Signature'],
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=500',
    isSignature: true
  },
  {
    id: 's4',
    name: 'Smoked Rosemary Avocado Crostini',
    category: 'starters',
    subcategory: 'Plant-Based Fusion',
    description: 'Whipped avocado, compressed heirloom cherry tomatoes, and aged balsamic beads on woodfired sourdough, cold-smoked in applewood.',
    price: 850,
    tags: ['Vegan', 'Fresh'],
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=500'
  },

  // MAIN COURES
  {
    id: 'm1',
    name: 'Saffron-infused Royal Shahi Biryani',
    category: 'main-course',
    subcategory: 'Imperial Mughlai',
    description: 'Aromatic aged Basmati rice dum-cooked with milk-steeped Kashmiri saffron, rare cardamoms, organic slow-roasted vegetables, and caramelized onions.',
    price: 1800,
    tags: ['Royal', 'Gluten-Free', 'Staff Pick'],
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=500',
    isSignature: true
  },
  {
    id: 'm2',
    name: 'Tender Rosemary Lamb Shank Confit',
    category: 'main-course',
    subcategory: 'French Classic',
    description: 'Premium grass-fed lamb shank slow-braised for 14 hours in fresh rosemary, red grape reductions, and served over a silky parsnip purée.',
    price: 2400,
    tags: ['Signature', 'Award Winning'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500',
    isSignature: true
  },
  {
    id: 'm3',
    name: 'Glazed Black Cod with Miso & Yuzu',
    category: 'main-course',
    subcategory: 'Japanese Modern',
    description: 'Sustainably sourced flaky black cod glazed in sweet organic white miso, scorched over charcoal, accented with sweet yuzu caviar.',
    price: 2950,
    tags: ['Seafood', 'Gourmet'],
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'm4',
    name: 'Wild Maitake & Porcini Hand-Cut Ravioli',
    category: 'main-course',
    subcategory: 'Artisanal Pasta',
    description: 'Fresh eggless chestnut-flour ravioli pockets filled with wood-roasted wild porcini, blanketed in sage-steeped brown butter emulsion.',
    price: 1650,
    tags: ['Vegetarian', 'Fresh-Made'],
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=500'
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Molten Belgian Chocolate Gold Fondant',
    category: 'desserts',
    subcategory: 'Patisserie Special',
    description: 'Rich dark 74% single-estate Belgian chocolate lava cake decorated with crushed gold leaf dust, served with liquid nitrogen milk ice cream.',
    price: 950,
    tags: ['Chocolate', 'Decadent', 'Signature'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=500',
    isSignature: true
  },
  {
    id: 'd2',
    name: 'Kashmiri Saffron Rabdi & Pistachio Tart',
    category: 'desserts',
    subcategory: 'Indo-French Fusion',
    description: 'Almond tart-shell layered with slow-reduced milk saffron cream, pistachio brittles, and accented with a crystallised rose foam spray.',
    price: 880,
    tags: ['Fusion', 'Vegetarian'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'd3',
    name: 'Deconstructed Mango Coconut Ivory Sphere',
    category: 'desserts',
    subcategory: 'Avant-Garde',
    description: 'A white chocolate hollow sphere containing cold mango purée and fresh young coconut water jelly, melted at the table with warm lime syrup.',
    price: 1100,
    tags: ['Interactive', 'Visual Masterpiece'],
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=500'
  },

  // BEVERAGES
  {
    id: 'b1',
    name: 'Smoked Rosemary & Pomegranate Nectar',
    category: 'beverages',
    subcategory: 'Artisan Mocktails',
    description: 'Pressed organic ruby pomegranate juice, fresh lime acid, sparkling mineral tonic, served under glass domes filled with aromatic rosemary steam.',
    price: 450,
    tags: ['Popular', 'Refreshing'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'b2',
    name: 'Lavish Gold-Dusted Saffron Latte',
    category: 'beverages',
    subcategory: 'The Royalty Brew',
    description: 'Freshly extracted premium Arabica beans, frothed oat-milk infused with sweet saffron cloves, and capped with 24k gold sparkles.',
    price: 550,
    tags: ['Warm', 'Royal'],
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=500'
  },
  {
    id: 'b3',
    name: 'Elderflower-Peachy Rose Sparkler',
    category: 'beverages',
    subcategory: 'Fizzy Botanical',
    description: 'Organic elderflower syrup, cold-pressed white peaches, organic rose distillate, bubbling alkaline seltzer waters, served with frozen orchid petals.',
    price: 400,
    tags: ['Floral', 'Signature'],
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&q=80&w=500'
  },

  // SIGNATURES
  {
    id: 'sig1',
    name: 'Durvesh Imperial Mughal Platter',
    category: 'signature',
    subcategory: 'Exclusive Legacy',
    description: 'The ultimate showcase: Gold leaf Paneer tikka, Saffron Biryani, Truffle arancini, and Caviar blini compiled as an organic slate tasting landscape.',
    price: 5500,
    tags: ['Imperial Masterpiece', 'Must Try'],
    image: 'https://images.unsplash.com/photo-1555243896-bc9511790686?auto=format&fit=crop&q=80&w=800',
    isSignature: true
  }
];

// Luxury Masonry Gallery
export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800',
    category: 'weddings',
    title: 'The Royal Canopy Wedding reception',
    description: 'Ivory tables styled with golden cutlery and crystal candle chandeliers.',
    aspect: 'landscape'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    category: 'culinary',
    title: 'The Rosemary Lamb Finishing Touch',
    description: 'Our master chef drizzling sweet grape reduction over slow-cooked lamb joints.',
    aspect: 'portrait'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    category: 'corporate',
    title: 'Global Leadership Dinner',
    description: 'A crisp charcoal-and-gold presentation banquet for corporate executives.',
    aspect: 'landscape'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800',
    category: 'culinary',
    title: 'Live Seared Scallops Flame',
    description: 'Master artisan executing pan-sear techniques with high visual drama.',
    aspect: 'square'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800',
    category: 'private',
    title: 'Warm Wine-cellar Anniversary',
    description: 'Intimate private lighting setup with heavy burgundy floral runners on long rustic wood Tables.',
    aspect: 'portrait'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800',
    category: 'private',
    title: 'Decadent Crystal Champagne Tower',
    description: 'Welcome bubbles cascading elegantly for a high-society luxury gather.',
    aspect: 'landscape'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800',
    category: 'culinary',
    title: 'Gold Saffron Desserts Presentation',
    description: 'Fine-detailed plating incorporating micro flora and authentic gold leaf flecks.',
    aspect: 'square'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800',
    category: 'weddings',
    title: 'Countryside Garden Ceremony Aperitifs',
    description: 'Cocktail tables with fresh fruit-infused gin bars at twilight hours.',
    aspect: 'landscape'
  }
];

// Event Portfolio (Previous events tracker)
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Grand Royal Rajput Union',
    date: 'February 2026',
    location: 'Suryagarh Palace, Jaisalmer',
    guestCount: 850,
    type: 'Royal Wedding',
    review: {
      clientName: 'Aditya & Devyani Rathore',
      role: 'Groom & Bride',
      rating: 5,
      text: 'Durvesh Catering did not just cater our wedding; they orchestrated a historical culinary legend. Our international guests are still calling us months later talking about the 24k Saffron Biryani and the live molecular liquid nitrogen counters. Truly phenomenal!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    },
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p2',
    title: 'Vanguard Tech Leadership Summit Gala',
    date: 'April 2026',
    location: 'The Leela, Mumbai',
    guestCount: 320,
    type: 'Corporate Black-Tie Dinner',
    review: {
      clientName: 'Meera Deshmukh',
      role: 'VP Corporate Relations, Vanguard India',
      rating: 5,
      text: 'Exquisite service, completely synchronized white-glove servers, and brilliant dietary adaptability. Our global leadership board expects extreme precision, and Durvesh Catering hit it with absolute five-star ease.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
    },
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'p3',
    title: 'Amor y Estetica Autumnal Soiree',
    date: 'October 2025',
    location: 'Private Greenhouse Villa, Lonavala',
    guestCount: 65,
    type: 'Exclusive Private Tasting Dinner',
    review: {
      clientName: 'Vikramaditya Oberoi',
      role: 'Art Collector & Patron',
      rating: 5,
      text: 'Intimate, majestic, and completely custom. The chefs crafted a 7-course plated tasting inspired by natural colors. The Morel arancinis and yuzu misos were Michelin-worthy, made directly in our villa garden kitchen.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
    },
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800'
  }
];

// Packages Data
export const packageTiers: PackageTier[] = [
  {
    id: 'pk1',
    name: 'Silver',
    tagline: 'Sophistication & Grace',
    pricePerPlate: 1800,
    minGuests: 150,
    highlighted: false,
    features: {
      drinkService: 'Standard Mocktail Bar (3 types) & Aerated drinks',
      startersCount: 4,
      mainsCount: 6,
      dessertsCount: 3,
      liveStationsCount: 1,
      eventCoordination: false,
      serviceStaff: 'Professional uniform buffet stewards',
      crockeryType: 'Fine Elegant White Porcelain'
    },
    additionalServices: [
      'Basic floral buffet table outlines',
      'Fresh lemon ice waters on arrival',
      'Food allergen labelling',
      'Standard clean up'
    ]
  },
  {
    id: 'pk2',
    name: 'Gold',
    tagline: 'Aristocratic Abundance',
    pricePerPlate: 2800,
    minGuests: 100,
    highlighted: false,
    features: {
      drinkService: 'Premium Botanical bar (5 types) + fresh fruit punch',
      startersCount: 6,
      mainsCount: 8,
      dessertsCount: 4,
      liveStationsCount: 2,
      eventCoordination: true,
      serviceStaff: 'Premium butler passed appetizers + buffet stewards',
      crockeryType: 'Fine Bone China with gold borders'
    },
    additionalServices: [
      'Custom menus custom printed on ivory cards',
      'Premium floral arrangements on buffet tables',
      'On-site Sanitation Supervisor',
      'Dessert station layout decoration'
    ]
  },
  {
    id: 'pk3',
    name: 'Royal',
    tagline: 'Our Famous Sovereign Feast',
    pricePerPlate: 4200,
    minGuests: 50,
    highlighted: true,
    features: {
      drinkService: 'Elite Sommelier & Mixology liquid nitrogen bar (7 types)',
      startersCount: 8,
      mainsCount: 10,
      dessertsCount: 6,
      liveStationsCount: 4,
      eventCoordination: true,
      serviceStaff: 'Synchronized fully-trained silver coat table butler service',
      crockeryType: 'Premium customized Versace style goldware & royal goblets'
    },
    additionalServices: [
      'Pre-event private tasting lounge session for up to 6 VIPs',
      'Customized premium thematic service uniforms',
      'Luxury scenting of food service lounges (Oudh / Jasmine)',
      'Bridal suite custom meal delivery priority service'
    ]
  },
  {
    id: 'pk4',
    name: 'Platinum',
    tagline: 'Imperial Infinity Bespoke',
    pricePerPlate: 6500,
    minGuests: 30,
    highlighted: false,
    features: {
      drinkService: 'Custom bespoke molecular beverage lab + gold infusion ritual',
      startersCount: 10,
      mainsCount: 12,
      dessertsCount: 8,
      liveStationsCount: 6,
      eventCoordination: true,
      serviceStaff: 'Personal master-chefs and 1:1 guest butler allocation options',
      crockeryType: 'Custom hand-blown high-end crystals & real silver plated servers'
    },
    additionalServices: [
      'Executive Chef customized menu consultation & design from scratch',
      'Edible 24k gold leaf integration across selected courses',
      'Comprehensive waste recycling & 100% green organic composting',
      'Live harpist or violin player integrated near the dessert pavilion'
    ]
  }
];

// High-end Customer Testimonials
export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh & Shreya Singhania',
    eventDate: 'December 2025',
    eventType: 'Elite Wedding at Udaipur Fort',
    rating: 5,
    tagline: 'An absolute masterpiece of Gastronomy!',
    text: 'We wanted a luxurious, traditional feast combined with contemporary fine dining for our 600 wedding guests. Durvesh Catering blew our expectations away! The gold paneer tikkas and live truffle pasta wheels were huge highlights. Every single staff member moved with extreme precision, like a luxury hotel. Totally worth every rupee!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't2',
    name: 'Siddharth Mittal',
    eventDate: 'March 2026',
    eventType: 'Strategic Founders Dinner at Taj Land\'s End',
    rating: 5,
    tagline: 'Flawless corporate execution.',
    text: 'Durvesh Catering manages corporate events with an elegance that deeply impresses high-stake investors. The cold-smoked appetizers and impeccable timing of the courses matched our intense corporate agenda. Our global partners explicitly commended the black cod miso. Peerless service.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 't3',
    name: 'Princess Gayatri Devi Jadeja',
    eventDate: 'January 2026',
    eventType: 'Royal Anniversary Banquets',
    rating: 5,
    tagline: 'They resurrected authentic royal histories.',
    text: 'We commissioned them to recreate historic royal Mewari dishes. Their culinary team studied traditional recipes and executed them using molecular gastronomy tools. The presentation on heavy hand-beaten brass plates and custom scenting of the dining hall felt exceptionally imperial.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
  }
];

// Process steps
export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'The Royal Consultation',
    description: 'We host an intense tasting dialogue to map out your thematic architecture, guest flavor profiles, and core design aspirations.',
    details: [
      'Defining event visual themes (Burgundy, Gold, Modern Charcoal)',
      'Understanding specific dietary protocols & gourmet interests',
      'Reviewing venue logistics & site kitchen setups'
    ]
  },
  {
    step: 2,
    title: 'Menu Architecture & Calligraphy',
    description: 'Our culinary designers draft custom menu configurations incorporating fresh seasonal components and signature gold-leaf luxuries.',
    details: [
      'Tailoring custom ingredient sources (morels, truffles, local spices)',
      'Balancing hot-to-cold transitions across courses',
      'Providing an elegant printed leather-bound design preview'
    ]
  },
  {
    step: 3,
    title: 'Sovereign Dry-Run Tasting',
    description: 'We welcome you into an exclusive private tasting salon to evaluate and tweak flavors, crockery pairing, and mixology balance.',
    details: [
      'Direct interaction with your designated Lead Event Chef',
      'Adjusting spice counts, texture weight, and plating heights',
      'Selecting fine bone china and customized linen boundaries'
    ]
  },
  {
    step: 4,
    title: 'Sartorial Event Coordination',
    description: 'Our operation directors execute comprehensive site inspections, establishing precise server entry timelines and temperature control tracks.',
    details: [
      'Liaising with florists, lighting crews, and event planners',
      'Deploying state-of-the-art climate-controlled cooking equipment',
      'Final briefing sessions for selected service ambassadors'
    ]
  },
  {
    step: 5,
    title: 'Gourmet Culinary Execution',
    description: 'On-site master chefs prepare, flamber, smoke, and construct masterpieces at optimal temperatures, delivering pristine elegance.',
    details: [
      'Hourly check points for cold-chains and warm items',
      'Synchronized server table drops with military precision',
      'Live action show-manship across interactive stations'
    ]
  },
  {
    step: 6,
    title: 'Elite Legacy Aftercare',
    description: 'We orchestrate comprehensive kitchen sanitization, waste separation recycling, pack leftover VIP meals, and wrap up securely.',
    details: [
      'Completing a deep wash and reset of venue kitchen zones',
      'Carefully packaging select items on elegant silverware for brides/hosts',
      'Generating an open feedback dialogue for continuous refinement'
    ]
  }
];

// FAQs Data as requested (Booking, Pricing, Customization, Logistics)
export const faqItems: FAQItem[] = [
  {
    id: 'f1',
    question: 'How early should we secure Durvesh Catering booking?',
    answer: 'To ensure our signature master chefs and pristine design cutlery packages are available, elite weddings or grand corporate galas should secure bookings 4 to 8 months in advance. For intimate private tastings, we require a minimum of 14 days notice.',
    category: 'booking'
  },
  {
    id: 'f2',
    question: 'Is there a minimum guest count policy for events?',
    answer: 'We cater events ranging from intimate residential plates for 20 guests up to massive palace weddings hosting 1,500 delegates. While our Royal and Platinum packages have lower guest thresholds, we easily adjust layouts to match your specific roster perfectly.',
    category: 'booking'
  },
  {
    id: 'f3',
    question: 'How are plate prices structured and finalized?',
    answer: 'Our Plate Pricing is inclusive of gourmet chef formulation, premium ingredients, live stations (matching package level), clean uniforms, on-site cooks, and our standard elegant crockery. Custom structural elements, complex floral bars, extreme travel logistics, or bespoke brand print runs are computed as separate design add-ons.',
    category: 'pricing'
  },
  {
    id: 'f4',
    question: 'Are there travel levies for events outside city hubs?',
    answer: 'Durvesh Catering operates all over the country. True to our "Prestige Outdoor Catering" division, we deploy robust mobile temperature-controlled assets to distant castles, hill-country vineyards, or isolated islands. A travel, boarding, and local logistics levy is computed based on transport distance.',
    category: 'pricing'
  },
  {
    id: 'f5',
    question: 'Can you design fully Vegetarian or Vegan Michelin-level menus?',
    answer: 'Absolutely. Over 50% of our ultra-luxury weddings feature fully-vegetarian menus. We specialize in elevating vegetarian gastronomy to elite heights, sourcing organic premium cottage cheeses, Himalayan saffron, wild international mushrooms, and utilizing molecular preparation methods that leave meat-eaters absolutely astonished.',
    category: 'customization'
  },
  {
    id: 'f6',
    question: 'Do we get to taste and sample the menu items beforehand?',
    answer: 'Certainly. For confirmed bookings (Gold and above), we host a lavish Private Tasting Session in our custom design lounge for up to 6 designated host panel members. Here, you interact with the primary Lead Chef, customize plating concepts, and evaluate the tableware pairing.',
    category: 'customization'
  },
  {
    id: 'f7',
    question: 'What are your health, sanitation, and safety credentials?',
    answer: 'Pristine hygiene is the fundamental pillar of Durvesh Catering. All kitchen members carry strict five-star culinary certifications, wear pristine gloves, beard guards, and hair caps. Our processes comply fully with municipal fire safety codes, maintain ISO-ready temperature tracking systems, and feature a dedicated health supervisor at every layout.',
    category: 'logistics'
  },
  {
    id: 'f8',
    question: 'Do you manage beverages and high-end bar services?',
    answer: 'Yes. We build architectural wood-and-gold mocktail pavilions, providing liquid nitrogen fusions, artisan botanical pressings, gold-sparkled lattes, and high-quality ice works. If alcoholic beverages are requested, clients provide the liquor stock and standard venue excise permits, while we supply the world-class certified mixologists, gourmet garnishes, and glassware.',
    category: 'logistics'
  }
];
