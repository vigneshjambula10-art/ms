import type { ServiceItem } from '@/src/lib/booking';

export const BRAND_INFO = {
  name: 'MADHURAM STUDIO',
  descriptor: 'LUXURY UNISEX SALON',
  tagline: 'THE ART OF BEAUTY. THE LUXURY OF SELF-CARE.',
  founderName: 'Pravalika Vemula',
  founderRole: 'Founder & Principal Makeup Artist',
  founderExperience: '10+ Years of Artistry',
  phoneDisplay: '+91 91001 20146',
  phoneHref: 'tel:+919100120146',
  whatsappNumber: '919100120146',
  email: 'madhuramsalon@gmail.com',
  hours: '9:00 AM – 9:00 PM Daily',
  addressLines: [
    '2-7-380, 2nd Floor, Prashath Complex',
    'Opp. Prathima Multiplex, Collectorate Road',
    'Mukarampur',
  ],
  instagramHandle: '@madhuramstudio',
  instagramUrl: 'https://www.instagram.com/',
};

export const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'WHY US', href: '#why-us' },
  { label: 'SERVICES', href: '#services' },
  { label: 'AMBIENCE', href: '#ambience' },
  { label: 'FOUNDER', href: '#founder' },
  { label: 'BOOK YOUR SLOT', href: '#booking' },
] as const;

export const MEDIA_ASSETS = {
  // Generated ultra-HD dark cinematic service visuals
  bridalMakeup: '/src/assets/images/cinema_bridal_makeup_1798389752432.jpg',
  hairBotox: '/src/assets/images/cinema_hair_botox_1798389753316.jpg',
  hydraFacial: '/src/assets/images/cinema_hydra_facial_1798389751460.jpg',
  hairStyling: '/src/assets/images/cinema_hair_styling_1798389753847.jpg',
  mensGrooming: '/src/assets/images/cinema_mens_grooming_1798389754407.jpg',
  bridalArtistry: '/src/assets/images/cinema_saree_draping_1798389751580.jpg',

  // Real uploaded Madhuram Studio ambience & founder photographs
  ambienceStylingFloor:
    '/assets/aistudio/16e452ec-34bc-4bab-b34f-cee2910bdcff_82b18976.webp',
  ambiencePedicureMoon:
    '/assets/aistudio/3f0aaa52-dc70-44b6-9745-06dff8294bb0_2cbc4e79.webp',
  ambienceWashLounge:
    '/assets/aistudio/778af975-7833-4c44-8498-5a3606b01b4e_cad4a52f.webp',
  ambienceEntranceDoor:
    '/assets/aistudio/47029781-a6e8-43be-ab71-395d465bbe92_57bbd237.webp',
  ambienceWindowChairs:
    '/assets/aistudio/a905b130-9f76-4147-87cd-2f6696d93c2d_9f4565b2.webp',
  founderPortrait: '/assets/aistudio/image_da929346.png',

  // Fine-line gold botanical engraving motifs (pure black bg blended with mix-blend-screen)
  botanicalBranch:
    '/src/assets/images/gold_botanical_branch_1798383622687.jpg',
  botanicalBlossom:
    '/src/assets/images/gold_blossom_spray_1798383623077.jpg',
  botanicalStem: '/src/assets/images/gold_flower_stem_1798383623294.jpg',
  botanicalLeaf: '/src/assets/images/gold_single_leaf_1798383670838.jpg',
};

export interface ParallaxEntry {
  src: string;
  alt: string;
  label: string;
  sublabel: string;
  objectPosition?: string;
}

// Exact 7-entry sequence requested for Shaban Zoom Parallax
export const ZOOM_PARALLAX_IMAGES: ParallaxEntry[] = [
  {
    src: MEDIA_ASSETS.bridalMakeup,
    alt: 'Professional Indian bridal makeup artistry at Madhuram Studio',
    label: 'Bridal Makeup',
    sublabel: 'Signature Artistry',
    objectPosition: 'center 25%',
  },
  {
    src: MEDIA_ASSETS.hairBotox,
    alt: 'Hair Botox and Keratin smoothening transformation with glossy shine',
    label: 'Hair Botox & Keratin',
    sublabel: 'Silky Transformation',
    objectPosition: 'center 20%',
  },
  {
    src: MEDIA_ASSETS.hydraFacial,
    alt: 'Premium Hydra Facial skincare treatment in serene salon sanctuary',
    label: 'Hydra Facial',
    sublabel: 'Clinical Radiance',
    objectPosition: 'center 35%',
  },
  {
    src: MEDIA_ASSETS.hairStyling,
    alt: 'Professional salon hair styling and voluminous blow-dry waves',
    label: 'Hair Styling',
    sublabel: 'Editorial Finish',
    objectPosition: 'center 22%',
  },
  {
    src: MEDIA_ASSETS.mensGrooming,
    alt: 'Precision men haircut and tailored grooming at Madhuram Studio',
    label: "Men's Grooming",
    sublabel: 'Precision Tailoring',
    objectPosition: 'center 22%',
  },
  {
    src: MEDIA_ASSETS.bridalArtistry,
    alt: 'Bridal beauty artistry featuring silk saree draping, mehndi, and jasmine adornment',
    label: 'Bridal Artistry',
    sublabel: 'Saree & Finishing',
    objectPosition: 'center 20%',
  },
  {
    src: MEDIA_ASSETS.ambienceStylingFloor,
    alt: 'Madhuram Studio luxury salon interior with arched illuminated mirrors and burgundy styling chairs',
    label: 'Madhuram Sanctuary',
    sublabel: 'Salon Interior',
    objectPosition: 'center center',
  },
];

export interface PopularService {
  id: string;
  number: string;
  name: string;
  gender: 'women' | 'men';
  category: string;
  description: string;
  image: string;
  objectPosition?: string;
}

// ONLY these 6 popular services display photography (with cinematic dark hover effects).
// The full Women's & Men's service menu below stays pure editorial typography without images.
export const POPULAR_SERVICES: PopularService[] = [
  {
    id: 'w-bridal-makeup',
    number: '01',
    name: 'Bridal Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Signature muhurtham and reception artistry led by Pravalika Vemula, crafted for luminous skin harmony and effortless longevity.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 22%',
  },
  {
    id: 'w-hair-botox',
    number: '02',
    name: 'Hair Botox',
    gender: 'women',
    category: 'Hair',
    description:
      'Intensive restorative infusion that seals frizz, revives deep hydration, and leaves dark hair with a silky mirror finish.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 20%',
  },
  {
    id: 'w-hydra-facial',
    number: '03',
    name: 'Hydra Facial',
    gender: 'women',
    category: 'Skin',
    description:
      'Multi-step aqua cleansing, gentle exfoliation, and serum infusion inside a quiet, candlelit sanctuary suite.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 34%',
  },
  {
    id: 'w-hairstyling',
    number: '04',
    name: 'Hairstyling',
    gender: 'women',
    category: 'Hair',
    description:
      'Voluminous editorial blow-dry waves, sculpted bridal buns, and occasion styling framed by warm arched mirror lighting.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 20%',
  },
  {
    id: 'm-classic-cut',
    number: '05',
    name: 'Classic Haircut',
    gender: 'men',
    category: 'Hair',
    description:
      'Precision scissor and taper tailoring crafted for clean masculine silhouette, finished with soothing salon styling.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 20%',
  },
  {
    id: 'w-saree-draping',
    number: '06',
    name: 'Saree Draping',
    gender: 'women',
    category: 'Makeup',
    description:
      'Immaculate custom silk pleating, bridal mehndi coordination, and heirloom floral jasmine hair finishing.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 24%',
  },
];

export interface WhyUsPillar {
  number: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  objectPosition?: string;
}

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    number: '01',
    title: '10+ Years of Founder Makeup Artistry',
    description:
      'Guided directly by Pravalika Vemula, every bridal and occasion look draws from more than a decade of skin-undertone mastery and timeless restraint.',
    detail: 'Led by Pravalika Vemula',
    image: MEDIA_ASSETS.founderPortrait,
    objectPosition: 'center 18%',
  },
  {
    number: '02',
    title: 'Professional Beauty Treatments',
    description:
      'From advanced restorative hair therapies and body polishing to clinical Hydra Facials and nail art extensions, every treatment follows salon-grade protocols.',
    detail: 'Salon-Grade Formulations',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
  },
  {
    number: '03',
    title: 'Personalised Experiences',
    description:
      'No rushed chair turnovers. Every session begins with a focused consultation tailored to your hair texture, skin comfort, outfit palette, and schedule.',
    detail: 'Tailored Consultations',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 25%',
  },
  {
    number: '04',
    title: 'Hair and Skin Expertise',
    description:
      'Comprehensive care under one roof—Hair Botox, Keratin, Nanoplastia, colour artistry, facials, de-tan rituals, waxing, and threading performed with precision.',
    detail: 'Integrated Care',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 20%',
  },
  {
    number: '05',
    title: 'Bridal Artistry',
    description:
      'End-to-end wedding beauty spanning HD and Airbrush makeup, muhurtham draping, mehndi, and serene private preparation designed for camera longevity.',
    detail: 'HD & Airbrush Suites',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 20%',
  },
  {
    number: '06',
    title: "Dedicated Men's Grooming",
    description:
      'Thoughtfully curated haircuts, hair colour, scalp spas, relaxing head and feet massage, facials, and manicure-pedicure care designed for modern gentlemen.',
    detail: 'Refined Unisex Destination',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 20%',
  },
  {
    number: '07',
    title: 'Premium Salon Ambience',
    description:
      'Burgundy quilted seating, illuminated sculpted mirrors, our signature crescent moon glow lounge, and calm hospitality make every visit feel unhurried.',
    detail: 'Mukarampur Flagship',
    image: MEDIA_ASSETS.ambiencePedicureMoon,
    objectPosition: 'center center',
  },
];

export interface AmbienceItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  layout: 'wide' | 'portrait' | 'landscape';
  objectPosition?: string;
}

// Exclusively using all 5 real uploaded Madhuram Studio ambience photographs
export const AMBIENCE_GALLERY: AmbienceItem[] = [
  {
    id: 'styling-floor',
    src: MEDIA_ASSETS.ambienceStylingFloor,
    alt: 'Main styling gallery at Madhuram Studio with burgundy chairs, brass bases, illuminated arch mirrors, and glowing lounge sofa',
    title: 'The Main Styling Gallery',
    caption:
      'Sculpted illuminated mirrors paired with deep burgundy leather seating and brushed gold accents.',
    layout: 'wide',
    objectPosition: 'center 52%',
  },
  {
    id: 'crescent-pedicure',
    src: MEDIA_ASSETS.ambiencePedicureMoon,
    alt: 'Madhuram Studio pedicure spa suite featuring deep burgundy massage recliners and signature crescent moon mirror lighting',
    title: 'The Crescent Spa Suite',
    caption:
      'Private elevated pedicure and feet thalli massage recliners illuminated by our signature moon wall.',
    layout: 'landscape',
    objectPosition: 'center 48%',
  },
  {
    id: 'entrance-emblem',
    src: MEDIA_ASSETS.ambienceEntranceDoor,
    alt: 'Glass entrance door displaying the official Madhuram Studio Luxury Unisex Salon emblem in gold on black',
    title: 'The Threshold',
    caption:
      'Stepping through the glass foyer into an unhurried sanctuary crafted for poise and calm.',
    layout: 'portrait',
    objectPosition: 'center 35%',
  },
  {
    id: 'wash-and-lounge',
    src: MEDIA_ASSETS.ambienceWashLounge,
    alt: 'Full perspective of Madhuram Studio showing burgundy shampoo wash stations, pedicure chairs, and styling floor',
    title: 'Wash, Ritual & Restore',
    caption:
      'Seamless spatial flow from ergonomic shampoo bays to restorative spa loungers and drapes.',
    layout: 'landscape',
    objectPosition: 'center 55%',
  },
  {
    id: 'window-stations',
    src: MEDIA_ASSETS.ambienceWindowChairs,
    alt: 'Vertical view of bespoke wavy LED mirrors and burgundy styling stations near sunlit studio drapes',
    title: 'Daylight Styling Alcove',
    caption:
      'Precision stations angled to balance daylight clarity with bespoke LED mirror warmth.',
    layout: 'portrait',
    objectPosition: 'center 45%',
  },
];

// Centralised full service catalogue (Women + Men)
// Note: Men's services confirmed from uploaded salon menu screenshot (haircut, hair treatment,
// hair colour, hair spa, facial, clean up, pedicure, manicure, feet massage, head massage,
// feet thalli massage) are enabled. Unconfirmed men's specifics (beard/shave & fade-specific variants
// not explicitly listed on the uploaded studio menu) are marked confirmed: false and cleanly
// disabled until studio approval.
export const SERVICES_CATALOGUE: ServiceItem[] = [
  // WOMEN'S HAIR
  {
    id: 'w-hair-spa',
    name: 'Hair Spa',
    gender: 'women',
    category: 'Hair',
    description:
      'Deep-conditioning ritual restoring scalp balance, softness, and natural movement.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 60%',
    confirmed: true,
  },
  {
    id: 'w-hair-botox',
    name: 'Hair Botox',
    gender: 'women',
    category: 'Hair',
    description:
      'Intensive smoothing and repair infusion that seals frizz and revives mirror shine.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 20%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'w-keratin',
    name: 'Keratin',
    gender: 'women',
    category: 'Hair',
    description:
      'Protein-rich humidity control treatment delivering sleek, manageable lengths.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 25%',
    confirmed: true,
  },
  {
    id: 'w-nanoplastia',
    name: 'Nanoplastia',
    gender: 'women',
    category: 'Hair',
    description:
      'Formaldehyde-free organic hair straightening and deep structural nourishment.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 30%',
    confirmed: true,
  },
  {
    id: 'w-smoothening',
    name: 'Smoothening',
    gender: 'women',
    category: 'Hair',
    description:
      'Tailored softness treatment that tames unruly texture while preserving bounce.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 15%',
    confirmed: true,
  },
  {
    id: 'w-straightening',
    name: 'Straightening',
    gender: 'women',
    category: 'Hair',
    description:
      'Crisp, long-lasting pin-straight finish carefully matched to hair porosity.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 22%',
    confirmed: true,
  },
  {
    id: 'w-hairstyling',
    name: 'Hairstyling',
    gender: 'women',
    category: 'Hair',
    description:
      'Voluminous blow-dries, editorial waves, bridal buns, and occasion styling.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 20%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'w-advanced-hair',
    name: 'Advanced Hair Treatments',
    gender: 'women',
    category: 'Hair',
    description:
      'Targeted bond-building and repair therapies for chemically treated or fragile hair.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 45%',
    confirmed: true,
  },
  {
    id: 'w-henna',
    name: 'Henna',
    gender: 'women',
    category: 'Hair',
    description:
      'Botanical conditioning henna ritual imparting subtle natural warmth and strength.',
    image: MEDIA_ASSETS.hairBotox,
    objectPosition: 'center 30%',
    confirmed: true,
  },
  {
    id: 'w-oil-massage',
    name: 'Oil Massage',
    gender: 'women',
    category: 'Hair',
    description:
      'Warm nourishing scalp and temple massage designed to relieve tension and nourish roots.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 65%',
    confirmed: true,
  },
  {
    id: 'w-u-cut',
    name: 'U-Cut',
    gender: 'women',
    category: 'Hair',
    description:
      'Soft rounded perimeter cut adding graceful flow and easy styling volume.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 25%',
    confirmed: true,
  },
  {
    id: 'w-v-cut',
    name: 'V-Cut',
    gender: 'women',
    category: 'Hair',
    description:
      'Tapered angular shaping creating dramatic length definition and movement.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 32%',
    confirmed: true,
  },
  {
    id: 'w-layer-cut',
    name: 'Layer Haircut',
    gender: 'women',
    category: 'Hair',
    description:
      'Custom face-framing multi-tier layers sculpted to complement natural density.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 18%',
    confirmed: true,
  },

  // WOMEN'S SKIN
  {
    id: 'w-hydra-facial',
    name: 'Hydra Facial',
    gender: 'women',
    category: 'Skin',
    description:
      'Multi-step aqua cleansing, gentle exfoliation, and deep serum infusion for glass-like glow.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'w-adv-facial',
    name: 'Advanced Facial Treatments',
    gender: 'women',
    category: 'Skin',
    description:
      'Customised brightening, anti-fatigue, and barrier-repair facial rituals.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 30%',
    confirmed: true,
  },
  {
    id: 'w-clean-up',
    name: 'Clean Up',
    gender: 'women',
    category: 'Skin',
    description:
      'Refining pore cleanse, gentle steam, extraction, and soothing hydration mask.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 40%',
    confirmed: true,
  },
  {
    id: 'w-de-tan',
    name: 'De-Tan',
    gender: 'women',
    category: 'Skin',
    description:
      'Targeted brightening pack restoring even tone and clarity after sun exposure.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 25%',
    confirmed: true,
  },
  {
    id: 'w-bleach',
    name: 'Bleach',
    gender: 'women',
    category: 'Skin',
    description:
      'Gentle skin-tested lightening ritual with post-care cooling nourishment.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: true,
  },
  {
    id: 'w-threading',
    name: 'Threading',
    gender: 'women',
    category: 'Skin',
    description:
      'Precision brow sculpting and facial threading tailored to your natural arch.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 22%',
    confirmed: true,
  },
  {
    id: 'w-waxing',
    name: 'Waxing',
    gender: 'women',
    category: 'Skin',
    description:
      'Hygienic gentle waxing using soothing formulations for velvety smooth skin.',
    image: MEDIA_ASSETS.ambiencePedicureMoon,
    objectPosition: 'center 50%',
    confirmed: true,
  },
  {
    id: 'w-manicure',
    name: 'Manicure',
    gender: 'women',
    category: 'Skin',
    description:
      'Cuticle precision, exfoliation, hand massage, and polish or nail art extensions.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 60%',
    confirmed: true,
  },
  {
    id: 'w-pedicure',
    name: 'Pedicure',
    gender: 'women',
    category: 'Skin',
    description:
      'Elevated spa soak, gentle heel refinement, and restorative feet thalli massage.',
    image: MEDIA_ASSETS.ambiencePedicureMoon,
    objectPosition: 'center 55%',
    confirmed: true,
    highlight: true,
  },

  // WOMEN'S MAKEUP
  {
    id: 'w-bridal-makeup',
    name: 'Bridal Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Heirloom bridal look curated by Pravalika Vemula with seamless luminous longevity.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 22%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'w-hd-makeup',
    name: 'HD Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Ultra-refined camera-ready skin finish built for high-definition wedding cinematography.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 20%',
    confirmed: true,
  },
  {
    id: 'w-airbrush-makeup',
    name: 'Airbrush Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Weightless misted complexion offering sweat-resistant, soft-focus radiance all day.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 26%',
    confirmed: true,
  },
  {
    id: 'w-engagement-makeup',
    name: 'Engagement Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Refined celebratory glamour balancing soft shimmer with sculpted facial harmony.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 22%',
    confirmed: true,
  },
  {
    id: 'w-reception-makeup',
    name: 'Reception Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Evening-calibrated contour, luminous highlight, and dramatic eye artistry for night lighting.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 18%',
    confirmed: true,
  },
  {
    id: 'w-party-makeup',
    name: 'Party Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Effortless occasion styling tailored to cocktail evenings, family functions, and galas.',
    image: MEDIA_ASSETS.hairStyling,
    objectPosition: 'center 22%',
    confirmed: true,
  },
  {
    id: 'w-natural-makeup',
    name: 'Natural Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Second-skin minimalism emphasizing rested radiance, soft brows, and sheer lip tones.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 18%',
    confirmed: true,
  },
  {
    id: 'w-glossy-makeup',
    name: 'Glossy Makeup',
    gender: 'women',
    category: 'Makeup',
    description:
      'Contemporary glass-skin luminosity with sculpted sheen and editorial poise.',
    image: MEDIA_ASSETS.bridalMakeup,
    objectPosition: 'center 24%',
    confirmed: true,
  },
  {
    id: 'w-mehndi',
    name: 'Mehndi',
    gender: 'women',
    category: 'Makeup',
    description:
      'Intricate bridal and festive mehndi motifs crafted for deep, rich heirloom staining.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 55%',
    confirmed: true,
  },
  {
    id: 'w-saree-draping',
    name: 'Saree Draping',
    gender: 'women',
    category: 'Makeup',
    description:
      'Immaculate custom pleating, pre-setting, and secure bridal silk saree draping.',
    image: MEDIA_ASSETS.bridalArtistry,
    objectPosition: 'center 35%',
    confirmed: true,
  },

  // MEN'S HAIR (confirmed core services enabled; specialised variants marked pending confirmation)
  {
    id: 'm-classic-cut',
    name: 'Classic Haircut',
    gender: 'men',
    category: 'Hair',
    description:
      'Timeless tailored haircut finished with crisp neckline detailing and styling.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 20%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'm-fade-cut',
    name: 'Fade Haircut',
    gender: 'men',
    category: 'Hair',
    description: 'Graduated taper fade tailored to head shape and crown length.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 22%',
    confirmed: false,
  },
  {
    id: 'm-skin-fade',
    name: 'Skin Fade',
    gender: 'men',
    category: 'Hair',
    description: 'Ultra-clean zero-to-textured blend for sharp modern structure.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 22%',
    confirmed: false,
  },
  {
    id: 'm-scissor-cut',
    name: 'Scissor Cut',
    gender: 'men',
    category: 'Hair',
    description: 'Hand-scissored shaping crafted for natural fall and longer styles.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 20%',
    confirmed: true,
  },
  {
    id: 'm-hair-wash',
    name: 'Hair Wash',
    gender: 'men',
    category: 'Hair',
    description: 'Invigorating salon cleanse at our ergonomic wash bays.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 60%',
    confirmed: true,
  },
  {
    id: 'm-styling',
    name: 'Styling',
    gender: 'men',
    category: 'Hair',
    description: 'Matte, satin, or classic finish blow-dry and grooming styling.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 20%',
    confirmed: true,
  },
  {
    id: 'm-hair-colour',
    name: 'Hair Colour',
    gender: 'men',
    category: 'Hair',
    description:
      'Natural-toned ammonia-free global colour calibrated for authentic richness.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 18%',
    confirmed: true,
  },
  {
    id: 'm-grey-coverage',
    name: 'Grey Coverage',
    gender: 'men',
    category: 'Hair',
    description: 'Discreet, seamless blending for a natural salt-and-pepper or dark finish.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 18%',
    confirmed: true,
  },
  {
    id: 'm-highlights',
    name: 'Highlights',
    gender: 'men',
    category: 'Hair',
    description: 'Subtle dimensional accents enhancing texture and volume.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 22%',
    confirmed: false,
  },

  // MEN'S BEARD (pending studio confirmation per brief)
  {
    id: 'm-beard-trim',
    name: 'Beard Trimming',
    gender: 'men',
    category: 'Beard',
    description: 'Balanced length refinement with clean cheek and jaw lines.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },
  {
    id: 'm-beard-styling',
    name: 'Beard Styling',
    gender: 'men',
    category: 'Beard',
    description: 'Sculpted grooming tailored to facial geometry and density.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },
  {
    id: 'm-beard-shaping',
    name: 'Beard Shaping',
    gender: 'men',
    category: 'Beard',
    description: 'Architectural jawline contouring with soothing post-trim finish.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },
  {
    id: 'm-clean-shave',
    name: 'Clean Shave',
    gender: 'men',
    category: 'Beard',
    description: 'Smooth precision shave paired with calming cold-compress balm.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },
  {
    id: 'm-hot-towel',
    name: 'Hot Towel Shave',
    gender: 'men',
    category: 'Beard',
    description: 'Classic aromatic steam towel preparation and close straight-edge care.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },
  {
    id: 'm-moustache',
    name: 'Moustache Styling',
    gender: 'men',
    category: 'Beard',
    description: 'Detailed trimming and shaping for refined daily presentation.',
    image: MEDIA_ASSETS.mensGrooming,
    objectPosition: 'center 25%',
    confirmed: false,
  },

  // MEN'S SKIN
  {
    id: 'm-facial',
    name: "Men's Facial",
    gender: 'men',
    category: 'Skin',
    description:
      'Restorative cleanse, exfoliation, and matte hydration tuned for men’s skin.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: true,
    highlight: true,
  },
  {
    id: 'm-hydra-facial',
    name: 'Hydra Facial',
    gender: 'men',
    category: 'Skin',
    description: 'Deep vortex extraction and calm moisture renewal with zero downtime.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 30%',
    confirmed: false,
  },
  {
    id: 'm-deep-cleansing',
    name: 'Deep Cleansing',
    gender: 'men',
    category: 'Skin',
    description: 'Clarifying treatment removing urban buildup and restoring clarity.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: true,
  },
  {
    id: 'm-de-tan',
    name: 'De-Tan',
    gender: 'men',
    category: 'Skin',
    description: 'Even-tone soothing pack targeting outdoor sun fatigue.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: false,
  },
  {
    id: 'm-clean-up',
    name: 'Clean Up',
    gender: 'men',
    category: 'Skin',
    description: 'Focused express pore refresh leaving skin rested and matte.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 40%',
    confirmed: true,
  },
  {
    id: 'm-blackhead',
    name: 'Blackhead Removal',
    gender: 'men',
    category: 'Skin',
    description: 'Gentle steam-assisted extraction with calming pore-refining toner.',
    image: MEDIA_ASSETS.hydraFacial,
    objectPosition: 'center 35%',
    confirmed: false,
  },

  // MEN'S WELLNESS
  {
    id: 'm-head-massage',
    name: 'Head Massage',
    gender: 'men',
    category: 'Wellness',
    description:
      'Deep pressure-point scalp therapy easing tension and promoting restful clarity.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 60%',
    confirmed: true,
  },
  {
    id: 'm-hair-spa',
    name: 'Hair Spa',
    gender: 'men',
    category: 'Wellness',
    description: 'Revitalising scalp detox and conditioning ritual for healthy volume.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 55%',
    confirmed: true,
  },
  {
    id: 'm-scalp-care',
    name: 'Scalp Care',
    gender: 'men',
    category: 'Wellness',
    description: 'Targeted soothing treatment addressing dryness and urban fatigue.',
    image: MEDIA_ASSETS.ambienceWashLounge,
    objectPosition: 'center 55%',
    confirmed: false,
  },
  {
    id: 'm-shoulder-massage',
    name: 'Shoulder Massage',
    gender: 'men',
    category: 'Wellness',
    description: 'Focused upper-back and neck tension release paired with chair comfort.',
    image: MEDIA_ASSETS.ambiencePedicureMoon,
    objectPosition: 'center 50%',
    confirmed: false,
  },
  {
    id: 'm-manicure',
    name: 'Manicure',
    gender: 'men',
    category: 'Wellness',
    description: 'Clean nail shaping, cuticle grooming, buffing, and hand hydration.',
    image: MEDIA_ASSETS.ambienceStylingFloor,
    objectPosition: 'center 55%',
    confirmed: true,
  },
  {
    id: 'm-pedicure',
    name: 'Pedicure',
    gender: 'men',
    category: 'Wellness',
    description: 'Spa foot soak, heel refinement, and restorative feet thalli massage.',
    image: MEDIA_ASSETS.ambiencePedicureMoon,
    objectPosition: 'center 55%',
    confirmed: true,
    highlight: true,
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  context: string;
  service: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Pravalika understood exactly the understated, luminous bridal look I wanted. Twelve hours through the muhurtham and reception, my skin still looked fresh, natural, and completely like myself.',
    name: 'Shruti Rao',
    context: 'Bridal Client · Muhurtham & Reception',
    service: 'Bridal Makeup & Saree Draping',
  },
  {
    id: 't2',
    quote:
      'The Hair Botox transformation completely changed my mornings. Zero frizz, mirror shine, and the calm burgundy sanctuary around the crescent mirror makes the three-hour visit genuinely restful.',
    name: 'Meghana Kulkarni',
    context: 'Regular Studio Guest · Mukarampur',
    service: 'Hair Botox & Hydra Facial',
  },
  {
    id: 't3',
    quote:
      'Rarely do unisex salons treat men’s appointments with the same care and stillness. Sharp classic cut, relaxing head massage, and spotless hospitality from arrival to finish.',
    name: 'Rohan Deshmukh',
    context: 'Returning Client · Grooming & Wellness',
    service: 'Classic Haircut & Pedicure',
  },
  {
    id: 't4',
    quote:
      'From my engagement styling to pre-bridal Hydra Facials and feet thalli massage, every member of the Madhuram Studio team treated our wedding week with extraordinary warmth and precision.',
    name: 'Kavya Nair',
    context: 'Engagement & Pre-Bridal Suite',
    service: 'Engagement Makeup & Skin Care',
  },
];

export const PREFERRED_TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '07:30 PM',
] as const;
