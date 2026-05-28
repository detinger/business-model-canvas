export interface CanvasCardItem {
  id: string;
  text: string;
  color?: string; // Tailwind color class names (e.g. 'indigo', 'rose', 'emerald', 'amber', 'purple', 'blue')
  priority: 'high' | 'medium' | 'low';
}

export interface BusinessModelCanvas {
  id: string;
  name: string;
  description: string;
  industry: string;
  isTemplate: boolean;
  blocks: {
    kp: CanvasCardItem[]; // Key Partners
    ka: CanvasCardItem[]; // Key Activities
    kr: CanvasCardItem[]; // Key Resources
    vp: CanvasCardItem[]; // Value Propositions
    cr: CanvasCardItem[]; // Customer Relationships
    ch: CanvasCardItem[]; // Channels
    cs: CanvasCardItem[]; // Customer Segments
    cost: CanvasCardItem[]; // Cost Structure
    revenue: CanvasCardItem[]; // Revenue Streams
  };
}

export const TEMPLATES: BusinessModelCanvas[] = [
  {
    id: "airbnb",
    name: "Airbnb",
    description: "A community-based two-sided marketplace that matches travelers looking for affordable lodging with hosts who have spare rooms or properties to rent.",
    industry: "Travel & Hospitality",
    isTemplate: true,
    blocks: {
      kp: [
        { id: "kp-1", text: "Hosts (Property owners who list spare rooms/houses)", color: "rose", priority: "high" },
        { id: "kp-2", text: "Professional Photographers (To take high-quality property pictures)", color: "indigo", priority: "medium" },
        { id: "kp-3", text: "Map Providers (Google Maps / Apple Maps integration)", color: "blue", priority: "low" },
        { id: "kp-4", text: "Payment Processors (Stripe, PayPal for secure international payouts)", color: "amber", priority: "high" },
        { id: "kp-5", text: "Local Regulatory / Government Bodies (Compliance & hotel tax reporting)", color: "purple", priority: "medium" }
      ],
      ka: [
        { id: "ka-1", text: "Platform development & maintenance (Web, iOS, Android apps)", color: "rose", priority: "high" },
        { id: "ka-2", text: "Marketing and customer acquisition (Host and guest recruitment)", color: "indigo", priority: "high" },
        { id: "ka-3", text: "Customer Support & Dispute Resolution (Trust & safety operations)", color: "purple", priority: "medium" },
        { id: "ka-4", text: "Managing host and guest reviews database", color: "blue", priority: "low" }
      ],
      kr: [
        { id: "kr-1", text: "The network effect (Critical mass of listings and active users)", color: "rose", priority: "high" },
        { id: "kr-2", text: "Proprietary software platform and mobile application", color: "indigo", priority: "high" },
        { id: "kr-3", text: "Data assets & machine learning algorithms (Search ranking, dynamic pricing)", color: "blue", priority: "medium" },
        { id: "kr-4", text: "Airbnb Brand Equity & reputation", color: "purple", priority: "high" }
      ],
      vp: [
        { id: "vp-1", text: "For Guests: Affordable accommodation, authentic local experiences, and safe payments", color: "rose", priority: "high" },
        { id: "vp-2", text: "For Hosts: Easy extra income generation, comprehensive property insurance, and flexible scheduling", color: "indigo", priority: "high" },
        { id: "vp-3", text: "For Both: Trust verification systems, review-based transparency, and frictionless transaction handling", color: "purple", priority: "high" }
      ],
      cr: [
        { id: "cr-1", text: "Self-service platform backed by high-quality FAQ and help systems", color: "rose", priority: "medium" },
        { id: "cr-2", text: "Co-creation through reciprocal ratings (host rates guest, guest rates host)", color: "indigo", priority: "high" },
        { id: "cr-3", text: "Dedicated resolution center for damage claims and host mediation", color: "purple", priority: "high" },
        { id: "cr-4", text: "Social media communities & local host meetups", color: "blue", priority: "low" }
      ],
      ch: [
        { id: "ch-1", text: "Official Airbnb website and mobile apps (iOS & Android)", color: "rose", priority: "high" },
        { id: "ch-2", text: "Search Engine Optimization (SEO) & search engine marketing (PPC)", color: "indigo", priority: "medium" },
        { id: "ch-3", text: "Word of mouth, referrals, and affiliate programs", color: "blue", priority: "medium" },
        { id: "ch-4", text: "Travel blogs, news channels, and press coverage", color: "purple", priority: "low" }
      ],
      cs: [
        { id: "cs-1", text: "Leisure Travelers (Looking for affordable, homelike lodging)", color: "rose", priority: "high" },
        { id: "cs-2", text: "Business Travelers (Preferring work-friendly setups with fast Wi-Fi)", color: "blue", priority: "medium" },
        { id: "cs-3", text: "Adventure/Experiential Travelers (Seeking unique homes: treehouses, castles)", color: "purple", priority: "medium" },
        { id: "cs-4", text: "Property Hosts (People with empty rooms, apartments, or holiday homes)", color: "indigo", priority: "high" }
      ],
      cost: [
        { id: "cost-1", text: "Platform development, software licenses, and IT infrastructure", color: "rose", priority: "high" },
        { id: "cost-2", text: "Marketing, paid advertisements, and brand building campaigns", color: "indigo", priority: "high" },
        { id: "cost-3", text: "Customer service payroll and Trust & Safety claim payouts", color: "purple", priority: "medium" },
        { id: "cost-4", text: "Legal compliance, insurance premiums, and tax administration", color: "blue", priority: "medium" }
      ],
      revenue: [
        { id: "revenue-1", text: "Guest service fees (typically 5% to 15% of the reservation subtotal)", color: "rose", priority: "high" },
        { id: "revenue-2", text: "Host service fees (typically 3% charged on completed bookings)", color: "indigo", priority: "high" },
        { id: "revenue-3", text: "Airbnb Experiences commission (20% fee on curated local experiences)", color: "purple", priority: "medium" }
      ]
    }
  },
  {
    id: "netflix",
    name: "Netflix",
    description: "A subscription-based streaming giant that transitioned from DVD rentals to producing and delivering premium movies and TV shows directly to global viewers.",
    industry: "Entertainment & Media",
    isTemplate: true,
    blocks: {
      kp: [
        { id: "kp-1", text: "Media companies & major studios (Sony, Warner Bros for licensed content)", color: "rose", priority: "high" },
        { id: "kp-2", text: "Content Creators (Independent producers, actors, directors, writers)", color: "indigo", priority: "high" },
        { id: "kp-3", text: "Smart TV and gaming console manufacturers (Pre-installed Netflix app & buttons)", color: "blue", priority: "medium" },
        { id: "kp-4", text: "Cloud infrastructure providers (AWS for global scalable streaming)", color: "amber", priority: "high" },
        { id: "kp-5", text: "Telecom operators & ISPs (For zero-rating or bundled subscriptions)", color: "purple", priority: "low" }
      ],
      ka: [
        { id: "ka-1", text: "Original Content Production (Netflix Originals: casting, filming, editing)", color: "rose", priority: "high" },
        { id: "ka-2", text: "License negotiation & content acquisition strategy", color: "indigo", priority: "high" },
        { id: "ka-3", text: "Recommendation algorithm engineering & data analysis", color: "blue", priority: "medium" },
        { id: "ka-4", text: "Global CDN (Open Connect) and cloud architecture maintenance", color: "purple", priority: "medium" }
      ],
      kr: [
        { id: "kr-1", text: "Proprietary recommendation algorithm & machine learning engine", color: "rose", priority: "high" },
        { id: "kr-2", text: "Massive library of owned content (IP portfolio of Netflix Originals)", color: "indigo", priority: "high" },
        { id: "kr-3", text: "Substantial brand reputation and global subscriber network", color: "purple", priority: "high" },
        { id: "kr-4", text: "Strategic consumer data (viewing history, search behavior, scroll habits)", color: "blue", priority: "medium" }
      ],
      vp: [
        { id: "vp-1", text: "Unlimited, ad-free access to movies and TV shows on-demand", color: "rose", priority: "high" },
        { id: "vp-2", text: "Hyper-personalized content recommendations based on viewing history", color: "blue", priority: "medium" },
        { id: "vp-3", text: "High-definition multi-device compatibility (watch anywhere, anytime)", color: "indigo", priority: "medium" },
        { id: "vp-4", text: "Exclusive, award-winning original content (Netflix Originals)", color: "purple", priority: "high" }
      ],
      cr: [
        { id: "cr-1", text: "Automated, self-service subscription management", color: "rose", priority: "medium" },
        { id: "cr-2", text: "Personalized user profiles within a single household account", color: "blue", priority: "high" },
        { id: "cr-3", text: "Dynamic, algorithm-driven user experience (UX is tailored for every profile)", color: "indigo", priority: "high" }
      ],
      ch: [
        { id: "ch-1", text: "Netflix.com web portal and native desktop applications", color: "rose", priority: "high" },
        { id: "ch-2", text: "Mobile and tablet apps (iOS, Android, Windows)", color: "indigo", priority: "high" },
        { id: "ch-3", text: "Pre-installed apps on Smart TVs, Apple TV, Roku, Chromecast", color: "blue", priority: "high" },
        { id: "ch-4", text: "Gaming consoles (PlayStation, Xbox, Nintendo Switch)", color: "purple", priority: "medium" }
      ],
      cs: [
        { id: "cs-1", text: "Movie and TV enthusiasts looking for convenient, ad-free entertainment", color: "rose", priority: "high" },
        { id: "cs-2", text: "Cord-cutters (People moving away from traditional cable television)", color: "indigo", priority: "high" },
        { id: "cs-3", text: "Families (Seeking age-appropriate children's content with parental locks)", color: "blue", priority: "medium" },
        { id: "cs-4", text: "Global audiences preferring local language original content", color: "purple", priority: "medium" }
      ],
      cost: [
        { id: "cost-1", text: "Enormous content production expenses (billions spent on original movies/series)", color: "rose", priority: "high" },
        { id: "cost-2", text: "Content licensing fees paid to third-party media distributors", color: "indigo", priority: "high" },
        { id: "cost-3", text: "R&D for streaming technology, recommendation systems, and platform infrastructure", color: "blue", priority: "medium" },
        { id: "cost-4", text: "Marketing, customer acquisition ads, and PR campaigns", color: "purple", priority: "medium" }
      ],
      revenue: [
        { id: "revenue-1", text: "Monthly recurring subscription fees (tiered pricing based on screens/quality)", color: "rose", priority: "high" },
        { id: "revenue-2", text: "Ad-supported subscription tiers (newer lower-cost hybrid revenue stream)", color: "indigo", priority: "medium" }
      ]
    }
  },
  {
    id: "uber",
    name: "Uber",
    description: "A pioneer of the gig economy that matches passengers with local drivers through a high-frequency real-time booking app.",
    industry: "Transport & Logistics",
    isTemplate: true,
    blocks: {
      kp: [
        { id: "kp-1", text: "Independent contract drivers (The supply side of the platform)", color: "emerald", priority: "high" },
        { id: "kp-2", text: "Map providers & routing software (Google Maps API)", color: "indigo", priority: "high" },
        { id: "kp-3", text: "Payment gateway vendors (Stripe, Braintree, Adyen)", color: "blue", priority: "high" },
        { id: "kp-4", text: "Insurance partners (Providing liability coverage during active rides)", color: "amber", priority: "medium" },
        { id: "kp-5", text: "Investors, financial backers, and vehicle rental companies", color: "purple", priority: "low" }
      ],
      ka: [
        { id: "ka-1", text: "Product development: app maintenance, routing algorithms, payment engine", color: "emerald", priority: "high" },
        { id: "ka-2", text: "Driver onboarding: background checks, vehicle standards auditing", color: "indigo", priority: "high" },
        { id: "ka-3", text: "Marketing: driver and rider acquisition incentives, promo code operations", color: "blue", priority: "medium" },
        { id: "ka-4", text: "Customer service, trust, safety, and regulatory legal compliance", color: "purple", priority: "medium" }
      ],
      kr: [
        { id: "kr-1", text: "Highly advanced matching, mapping, and surge-pricing algorithms", color: "emerald", priority: "high" },
        { id: "kr-2", text: "Dual network effects (more drivers attract riders, more riders attract drivers)", color: "indigo", priority: "high" },
        { id: "kr-3", text: "Global, recognizable Uber brand equity", color: "purple", priority: "medium" },
        { id: "kr-4", text: "Real-time location, travel pattern, and transaction data assets", color: "blue", priority: "medium" }
      ],
      vp: [
        { id: "vp-1", text: "For Riders: One-tap bookings, cashless transactions, upfront pricing, and tracked safety", color: "emerald", priority: "high" },
        { id: "vp-2", text: "For Drivers: Flexible working hours, easy income generation, and instant digital payouts", color: "indigo", priority: "high" },
        { id: "vp-3", text: "For Both: Two-sided rating transparency and integrated dispute mediation", color: "purple", priority: "medium" }
      ],
      cr: [
        { id: "cr-1", text: "Automated, transactional ride matching with minimal human intervention", color: "emerald", priority: "medium" },
        { id: "cr-2", text: "Dynamic support tickets via app dashboard", color: "indigo", priority: "medium" },
        { id: "cr-3", text: "Loyalty systems: Uber Rewards (tiered status benefits, priority bookings)", color: "purple", priority: "low" },
        { id: "cr-4", text: "Driver-partner relations (incentives, safety seminars, local hubs)", color: "blue", priority: "medium" }
      ],
      ch: [
        { id: "ch-1", text: "Rider app and Driver app (iOS, Android, Huawei AppGallery)", color: "emerald", priority: "high" },
        { id: "ch-2", text: "Social media campaigns, digital influencer sponsorships", color: "blue", priority: "low" },
        { id: "ch-3", text: "App Store & Play Store search optimization (ASO)", color: "indigo", priority: "medium" }
      ],
      cs: [
        { id: "cs-1", text: "Urban commuters seeking quick, reliable, on-demand transport", color: "emerald", priority: "high" },
        { id: "cs-2", text: "Travelers & tourists arriving at unfamiliar airports/stations", color: "blue", priority: "medium" },
        { id: "cs-3", text: "Non-car owners needing occasional direct private rides", color: "purple", priority: "medium" },
        { id: "cs-4", text: "Gig-workers seeking full-time or part-time flexible driving income", color: "indigo", priority: "high" }
      ],
      cost: [
        { id: "cost-1", text: "Platform development, cloud servers, map API usage fees", color: "emerald", priority: "high" },
        { id: "cost-2", text: "Customer acquisition: sign-up bonuses, referral discounts, advertisement", color: "indigo", priority: "high" },
        { id: "cost-3", text: "Legal defense, local lobbying, and regulatory compliance fees", color: "purple", priority: "medium" },
        { id: "cost-4", text: "Corporate administration, credit card merchant processing fees", color: "blue", priority: "medium" }
      ],
      revenue: [
        { id: "revenue-1", text: "Platform commission: 20% to 30% cut of every fare calculated", color: "emerald", priority: "high" },
        { id: "revenue-2", text: "Surge pricing multiplier (dynamic high-demand fare increases)", color: "indigo", priority: "high" },
        { id: "revenue-3", text: "Uber One subscription memberships (recurring delivery/ride benefits)", color: "purple", priority: "medium" }
      ]
    }
  },
  {
    id: "spotify",
    name: "Spotify",
    description: "A streaming pioneer operating a classic freemium business model, licensing music from labels and using playlists to drive engagement.",
    industry: "Music & Audio",
    isTemplate: true,
    blocks: {
      kp: [
        { id: "kp-1", text: "Major Record Labels (Universal, Sony, Warner for catalog access)", color: "purple", priority: "high" },
        { id: "kp-2", text: "Independent artists and aggregators (DistroKid, TuneCore)", color: "indigo", priority: "high" },
        { id: "kp-3", text: "Device manufacturers (Sonos, Bose, Bose, smart speaker ecosystems)", color: "blue", priority: "medium" },
        { id: "kp-4", text: "Advertisers (Brands buying display/audio placements in free tier)", color: "amber", priority: "medium" },
        { id: "kp-5", text: "Podcast creators and networks (Exclusive network hosts)", color: "emerald", priority: "low" }
      ],
      ka: [
        { id: "ka-1", text: "Platform engineering: recommendation pipelines, scalable content serving", color: "purple", priority: "high" },
        { id: "ka-2", text: "Royalty management and copyright auditing calculations", color: "indigo", priority: "high" },
        { id: "ka-3", text: "Curating and updating editorial playlists (RapCaviar, Discover Weekly)", color: "blue", priority: "medium" },
        { id: "ka-4", text: "Strategic licensing negotiations and business development", color: "emerald", priority: "medium" }
      ],
      kr: [
        { id: "kr-1", text: "Extensive library catalog of over 100 million music tracks and podcasts", color: "purple", priority: "high" },
        { id: "kr-2", text: "Highly sophisticated recommendation algorithm (Discover Weekly ML pipelines)", color: "indigo", priority: "high" },
        { id: "kr-3", text: "A massive active global user base (network and social sharing effects)", color: "blue", priority: "high" },
        { id: "kr-4", text: "Brand reputation as the global leader in audio streaming", color: "emerald", priority: "medium" }
      ],
      vp: [
        { id: "vp-1", text: "For Free Users: Legal, instant access to massive music library with audio ads", color: "purple", priority: "medium" },
        { id: "vp-2", text: "For Premium Users: Ad-free, high-quality audio, offline downloads, unlimited skips", color: "indigo", priority: "high" },
        { id: "vp-3", text: "For Advertisers: Highly targeted audio, video, and banner ads to a massive audience", color: "blue", priority: "medium" },
        { id: "vp-4", text: "Hyper-accurate discovery and algorithmic play-listing (tailored taste)", color: "emerald", priority: "high" }
      ],
      cr: [
        { id: "cr-1", text: "Highly automated self-service account management", color: "purple", priority: "medium" },
        { id: "cr-2", text: "Algorithmic personal assistant feeling (personalized daily mixes, yearly Spotify Wrapped)", color: "indigo", priority: "high" },
        { id: "cr-3", text: "Community co-creation through collaborative playlists and social following", color: "blue", priority: "low" }
      ],
      ch: [
        { id: "ch-1", text: "Desktop application (Windows, macOS, Linux)", color: "purple", priority: "high" },
        { id: "ch-2", text: "Mobile applications (iOS, Android)", color: "indigo", priority: "high" },
        { id: "ch-3", text: "Web browser player (play.spotify.com)", color: "blue", priority: "medium" },
        { id: "ch-4", text: "API and SDK integration (Spotify Connect on smart home systems)", color: "emerald", priority: "medium" }
      ],
      cs: [
        { id: "cs-1", text: "Casual music listeners happy with ad interruptions (Free Tier)", color: "purple", priority: "high" },
        { id: "cs-2", text: "Dedicated audiophiles and heavy listeners demanding ad-free controls (Premium)", color: "indigo", priority: "high" },
        { id: "cs-3", text: "Podcast consumers looking for comprehensive audio content", color: "emerald", priority: "medium" },
        { id: "cs-4", text: "Brands & Advertisers seeking to reach specific demographics through audio ads", color: "blue", priority: "medium" }
      ],
      cost: [
        { id: "cost-1", text: "Heavy royalties paid to record labels & publishers (approx 70% of revenue)", color: "purple", priority: "high" },
        { id: "cost-2", text: "Platform development, global bandwidth, and infrastructure server hosting", color: "indigo", priority: "high" },
        { id: "cost-3", text: "Sales & marketing: promotions, partnerships, student discount subsidization", color: "blue", priority: "medium" },
        { id: "cost-4", text: "Administrative payroll, licensing compliance legal fees", color: "emerald", priority: "medium" }
      ],
      revenue: [
        { id: "revenue-1", text: "Premium recurring subscription fees (Individual, Duo, Family, Student tiers)", color: "indigo", priority: "high" },
        { id: "revenue-2", text: "Ad-supported revenue (audio, video, display ads served to free users)", color: "purple", priority: "medium" }
      ]
    }
  },
  {
    id: "tesla",
    name: "Tesla",
    description: "An innovative automotive and energy disruptor that sells premium electric vehicles directly to consumers, skipping third-party dealerships.",
    industry: "Automotive & Energy",
    isTemplate: true,
    blocks: {
      kp: [
        { id: "kp-1", text: "Battery component suppliers (Panasonic, CATL, LG Chem)", color: "blue", priority: "high" },
        { id: "kp-2", text: "Raw material suppliers (Lithium, Nickel, Cobalt mining partners)", color: "indigo", priority: "high" },
        { id: "kp-3", text: "Government agencies (providing EV tax credits and regulatory credits)", color: "emerald", priority: "medium" },
        { id: "kp-4", text: "Commercial real estate developers (Supercharger host locations)", color: "amber", priority: "medium" }
      ],
      ka: [
        { id: "ka-1", text: "R&D: Advanced battery cells, drivetrain engineering, Full Self-Driving (FSD) software", color: "blue", priority: "high" },
        { id: "ka-2", text: "Advanced manufacturing: Gigafactory operations, casting, automated assembly", color: "indigo", priority: "high" },
        { id: "ka-3", text: "Direct sales management & Supercharger network expansion", color: "emerald", priority: "medium" },
        { id: "ka-4", text: "Software OTA updates deployment and grid services management", color: "purple", priority: "medium" }
      ],
      kr: [
        { id: "kr-1", text: "Highly automated Gigafactories across the US, China, and Europe", color: "blue", priority: "high" },
        { id: "kr-2", text: "Proprietary technology: FSD autopilot computer, high-density batteries", color: "indigo", priority: "high" },
        { id: "kr-3", text: "Global Supercharger infrastructure network (exclusive charging speed utility)", color: "emerald", priority: "high" },
        { id: "kr-4", text: "The Tesla Brand: charismatic leadership, passionate fan community, premium reputation", color: "purple", priority: "medium" }
      ],
      vp: [
        { id: "vp-1", text: "High-performance, long-range electric vehicles with zero tailpipe emissions", color: "blue", priority: "high" },
        { id: "vp-2", text: "Futuristic driving tech: Autopilot, Full Self-Driving capabilities, and OTA software updates", color: "indigo", priority: "high" },
        { id: "vp-3", text: "Seamless fast charging via dedicated, widespread Supercharger network", color: "emerald", priority: "high" },
        { id: "vp-4", text: "Integrated clean energy ecosystem (Solar panels, Powerwall battery storage)", color: "purple", priority: "medium" }
      ],
      cr: [
        { id: "cr-1", text: "Direct-to-consumer relationship (bypassing traditional dealer franchise networks)", color: "blue", priority: "high" },
        { id: "cr-2", text: "Digital-first transactional purchase experience (order online/in-app in 2 minutes)", color: "indigo", priority: "medium" },
        { id: "cr-3", text: "Direct service network (Mobile service vans go directly to owners' houses)", color: "emerald", priority: "medium" },
        { id: "cr-4", text: "High brand loyalty co-creation via community referrals and forums", color: "purple", priority: "low" }
      ],
      ch: [
        { id: "ch-1", text: "Tesla.com official website (Main sales, customization, and booking hub)", color: "blue", priority: "high" },
        { id: "ch-2", text: "Company-owned showrooms and galleries (located in premium shopping malls)", color: "indigo", priority: "medium" },
        { id: "ch-3", text: "Tesla mobile app (vehicle controls, service appointments, charging payments)", color: "emerald", priority: "high" },
        { id: "ch-4", text: "Word of mouth & PR (Zero spent on paid media advertising)", color: "purple", priority: "medium" }
      ],
      cs: [
        { id: "cs-1", text: "Premium car buyers looking for cutting-edge technology & acceleration", color: "blue", priority: "high" },
        { id: "cs-2", text: "Environmentally conscious drivers wishing to reduce carbon footprints", color: "indigo", priority: "medium" },
        { id: "cs-3", text: "Tech enthusiasts wanting self-driving tech and smart vehicles", color: "purple", priority: "medium" },
        { id: "cs-4", text: "Homeowners looking to integrate residential solar generation & storage", color: "emerald", priority: "low" }
      ],
      cost: [
        { id: "cost-1", text: "Gigafactory construction and high-capital manufacturing machinery equipment", color: "blue", priority: "high" },
        { id: "cost-2", text: "Direct material costs (battery mineral procurement, electronics, steel)", color: "indigo", priority: "high" },
        { id: "cost-3", text: "Massive R&D payroll for software engineering, battery design, and robotics", color: "purple", priority: "medium" },
        { id: "cost-4", text: "Supercharger network rollout capital and vehicle servicing payroll", color: "emerald", priority: "medium" }
      ],
      revenue: [
        { id: "revenue-1", text: "Vehicle Sales (Direct sales of Model 3, Y, S, X, Cybertruck)", color: "blue", priority: "high" },
        { id: "revenue-2", text: "FSD Software sales (recurring subscription or high upfront payment)", color: "indigo", priority: "medium" },
        { id: "revenue-3", text: "Supercharger pay-per-use electricity fees and idle penalties", color: "emerald", priority: "medium" },
        { id: "revenue-4", text: "Energy generation/storage sales (Solar Roof, Powerwall, Megapack grid batteries)", color: "purple", priority: "medium" },
        { id: "revenue-5", text: "High-margin Regulatory Credits (selling credits to other polluting carmakers)", color: "amber", priority: "high" }
      ]
    }
  }
];
