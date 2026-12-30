export interface DnaAxes {
  warmth: number;   // -10 (Cool) <-> +10 (Warm)
  contrast: number; // -10 (Soft) <-> +10 (Crisp)
  pace: number;     // -10 (Serene Retreat) <-> +10 (Urban Editorial)
  texture: number;  // -10 (Organic Tactile) <-> +10 (Architectural Sleek)
}

export interface DnaOption {
  id: string;
  label: string;
  detail: string;
  swatch: string;
  delta: Partial<DnaAxes>;
}

export interface DnaQuestion {
  id: string;
  prompt: string;
  subtitle: string;
  options: DnaOption[];
}

export interface DnaRecommendation {
  platform: string;
  title: string;
  reason: string;
  href: string;
  toolLabel: string;
  toolHref: string;
}

export interface AestheticArchetype {
  id: string;
  name: string;
  tagline: string;
  manifesto: string;
  swatches: string[];
  materials: string[];
  target: DnaAxes;
  kelvin: string;
  recommendations: DnaRecommendation[];
}

export const DNA_QUESTIONS: DnaQuestion[] = [
  {
    id: 'light',
    prompt: '1. Which morning light makes you exhale immediately?',
    subtitle: 'Natural light preference sets your undertone and spatial harmony.',
    options: [
      {
        id: 'amber-linen',
        label: 'Filtered golden sun through linen curtains',
        detail: 'Warm shadows, soft transition, unhurried quiet',
        swatch: '#EFE4D2',
        delta: { warmth: 3, contrast: -2, pace: -2, texture: -2 },
      },
      {
        id: 'crisp-gallery',
        label: 'Clear north-facing white gallery light',
        detail: 'Sharp geometry, calm cool stillness, pure lines',
        swatch: '#EEF1F4',
        delta: { warmth: -3, contrast: 2, pace: 1, texture: 3 },
      },
      {
        id: 'dappled-cedar',
        label: 'Soft overcast rain against dark wood',
        detail: 'Intimate depth, meditative warmth, rich grain',
        swatch: '#8A7968',
        delta: { warmth: 1, contrast: 1, pace: -3, texture: -3 },
      },
      {
        id: 'neon-glass',
        label: 'High-altitude blue glass at dusk',
        detail: 'Editorial tension, electric clarity, precision edge',
        swatch: '#334155',
        delta: { warmth: -3, contrast: 3, pace: 3, texture: 3 },
      },
    ],
  },
  {
    id: 'surface',
    prompt: '2. Run your hand across your ideal tabletop material.',
    subtitle: 'Texture reveals whether your style leans tactile or architectural.',
    options: [
      {
        id: 'honed-travertine',
        label: 'Honed porous travertine stone',
        detail: 'Warm mineral quiet with subtle natural holes',
        swatch: '#D9CBB6',
        delta: { warmth: 2, texture: -2, contrast: -1 },
      },
      {
        id: 'brushed-steel',
        label: 'Satin brushed stainless steel or glass',
        detail: 'Cool, exact, effortlessly modern and low-noise',
        swatch: '#CBD5E1',
        delta: { warmth: -2, texture: 3, pace: 2 },
      },
      {
        id: 'american-walnut',
        label: 'Oiled American walnut timber',
        detail: 'Grounded heritage warmth that deepens over decades',
        swatch: '#6B4E3D',
        delta: { warmth: 3, contrast: 1, texture: -3 },
      },
      {
        id: 'raw-white-oak',
        label: 'Matte unfinished white oak & paper',
        detail: 'Airy Scandinavian-Japanese calm, featherlight grain',
        swatch: '#D7C3A5',
        delta: { warmth: 1, contrast: -2, texture: -2, pace: -1 },
      },
    ],
  },
  {
    id: 'weekend',
    prompt: '3. Choose a 48-hour recharge with zero itinerary pressure.',
    subtitle: 'Pace defines your travel hotel archetype and daily wardrobe flow.',
    options: [
      {
        id: 'seoul-design',
        label: 'Gallery hopping, specialty coffee & Seongsu alleys',
        detail: 'Design discovery balanced with crisp cafe rituals',
        swatch: '#1E293B',
        delta: { pace: 3, contrast: 2, texture: 2 },
      },
      {
        id: 'kyoto-ryokan',
        label: 'Quiet cedar bath, garden tea & analog silence',
        detail: 'Complete sensory reset away from urban pace',
        swatch: '#9C8A74',
        delta: { pace: -3, warmth: 2, texture: -3 },
      },
      {
        id: 'coastal-villa',
        label: 'Salt breeze terrace, linen shirts & late lunch',
        detail: 'Sun-washed effortless ease with classic beauty',
        swatch: '#E6D9C3',
        delta: { warmth: 3, pace: -2, contrast: -1 },
      },
      {
        id: 'alpine-retreat',
        label: 'Minimalist mountain glass lounge & wool layers',
        detail: 'Cool thin air, hushed monochrome horizons',
        swatch: '#94A3B8',
        delta: { warmth: -3, pace: -2, contrast: -1, texture: 1 },
      },
    ],
  },
  {
    id: 'wardrobe',
    prompt: '4. Your instinctive hero outer layer on a cool evening:',
    subtitle: 'Silhouette contrast separates soft blends from razor tailoring.',
    options: [
      {
        id: 'cashmere-oat',
        label: 'Unlined oatmeal cashmere wrap coat',
        detail: 'Fluid drape, tonal softness, zero loud logos',
        swatch: '#DDD5C7',
        delta: { warmth: 2, contrast: -3, texture: -2 },
      },
      {
        id: 'black-blazer',
        label: 'Sharp matte-black structured wool blazer',
        detail: 'Clean shoulder line, confident urban silhouette',
        swatch: '#0F172A',
        delta: { warmth: -2, contrast: 3, pace: 3, texture: 2 },
      },
      {
        id: 'espresso-trench',
        label: 'Belted espresso gabardine trench or tweed',
        detail: 'Timeless tailoring with heritage weight',
        swatch: '#4A3728',
        delta: { warmth: 2, contrast: 2, pace: 1, texture: -1 },
      },
      {
        id: 'slate-shell',
        label: 'Featherlight slate-grey minimalist technical coat',
        detail: 'Crisp matte finish built for fast city movement',
        swatch: '#64748B',
        delta: { warmth: -2, contrast: 1, pace: 2, texture: 3 },
      },
    ],
  },
  {
    id: 'metal',
    prompt: '5. Which hardware detail looks most timeless to you?',
    subtitle: 'Undertone calibration connects jewelry, faucets, and eyewear.',
    options: [
      {
        id: 'champagne-gold',
        label: 'Soft brushed champagne gold',
        detail: 'Warm glow that never flashes loudly',
        swatch: '#C9B182',
        delta: { warmth: 3, contrast: -1 },
      },
      {
        id: 'cool-silver',
        label: 'Polished silver or satin platinum',
        detail: 'Mirror clarity against dark or crisp white',
        swatch: '#CBD5E1',
        delta: { warmth: -3, contrast: 2, texture: 1 },
      },
      {
        id: 'aged-brass',
        label: 'Unlacquered patinated bronze / brass',
        detail: 'Lives gracefully, gains quiet character',
        swatch: '#8B6F4E',
        delta: { warmth: 2, contrast: 1, texture: -2 },
      },
      {
        id: 'matte-graphite',
        label: 'Anodized matte black / graphite',
        detail: 'Invisible precision for modern spaces',
        swatch: '#1F2937',
        delta: { warmth: -1, contrast: 3, texture: 3 },
      },
    ],
  },
  {
    id: 'skin-beauty',
    prompt: '6. Pick the beauty & grooming finish you trust daily:',
    subtitle: 'Bridges K-Beauty routine complexity with your visual palette.',
    options: [
      {
        id: 'sheer-dewy',
        label: 'Effortless glass-skin hydration & sheer tint',
        detail: 'Clean, luminous, high-clarity skin finish',
        swatch: '#F3ECE4',
        delta: { warmth: -1, contrast: 1, pace: 2, texture: 2 },
      },
      {
        id: 'soft-matte',
        label: 'Velvet soft-matte neutral, 3 steps max',
        detail: 'Zero shine glare, quiet editorial polish',
        swatch: '#E5DDD5',
        delta: { contrast: -2, texture: -1, pace: 0 },
      },
      {
        id: 'warm-flush',
        label: 'Sun-warmed terracotta or peach cheek & lip',
        detail: 'Healthy Mediterranean vitality in daylight',
        swatch: '#D9A287',
        delta: { warmth: 3, contrast: 0, pace: -1 },
      },
      {
        id: 'berry-precision',
        label: 'Bare porcelain skin with one crisp lip accent',
        detail: 'High-impact restraint inspired by classic film',
        swatch: '#7F1D3A',
        delta: { warmth: -3, contrast: 3, pace: 2 },
      },
    ],
  },
  {
    id: 'night-light',
    prompt: '7. After 9 PM, how should your ideal room feel?',
    subtitle: 'Matches your evening Kelvin target on RoomHelper.',
    options: [
      {
        id: 'k2700',
        label: 'Candlelit 2700K amber pools & deep shadows',
        detail: 'Cocooning, slow, analog vinyl energy',
        swatch: '#F5C487',
        delta: { warmth: 3, pace: -3, texture: -2 },
      },
      {
        id: 'k3000',
        label: 'Soft 3000K architectural cove & warm stone',
        detail: 'Refined boutique-hotel serenity',
        swatch: '#F2DCBB',
        delta: { warmth: 2, contrast: -1, pace: -1 },
      },
      {
        id: 'k3500',
        label: 'Clean 3500K indirect wall-wash clarity',
        detail: 'Calm modern loft suitable for reading & art',
        swatch: '#ECE8E1',
        delta: { warmth: 0, contrast: 1, texture: 2 },
      },
      {
        id: 'k4000',
        label: 'Focused 4000K museum-crisp lighting',
        detail: 'True color rendering for objects and tailoring',
        swatch: '#E6EEF5',
        delta: { warmth: -2, contrast: 2, pace: 2, texture: 3 },
      },
    ],
  },
];

export const AESTHETIC_ARCHETYPES: AestheticArchetype[] = [
  {
    id: 'quiet-luxury-minimalist',
    name: 'Quiet Luxury Minimalist',
    tagline: 'Whispered proportion, warm stone, zero logos.',
    manifesto:
      'You value material honesty over noise—honed travertine, oatmeal cashmere, and warm 3000K architectural lighting that quietly outlasts every trend cycle.',
    swatches: ['#FAF9F6', '#DDD5C7', '#C8B8A2', '#7E6F5E', '#1E293B'],
    materials: ['Cashmere', 'Honed Travertine', 'Brushed Champagne Gold', 'White Oak'],
    target: { warmth: 5, contrast: -4, pace: -2, texture: -3 },
    kelvin: '3000K Warm Minimal',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Paris Quiet Luxury Hotel Guide',
        reason: 'Intimate courtyard suites with calm limestone interiors and VIP perks.',
        href: '/stayhelper/best-luxury-hotels-paris-2026',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Quiet Luxury Capsule Wardrobe 2026',
        reason: '12 tonal investment staples engineered for effortless cost-per-wear.',
        href: '/stylinghelper/quiet-luxury-capsule-wardrobe-2026',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Warm Minimalist Lighting Guide',
        reason: 'Layer 2700K–3000K indirect illumination without glare or ceiling clutter.',
        href: '/roomhelper/warm-minimalist-lighting-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Soft Autumn Wardrobe Colors',
        reason: 'Muted warm stones, ecru, camel, and soft olive that harmonize effortlessly.',
        href: '/colorhelper/soft-autumn-wardrobe-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: '5-Minute Minimalist K-Beauty Routine',
        reason: 'High-efficacy barrier care with soft-matte editorial skin finish.',
        href: '/beautyhelper/kbeauty-minimalist-5-minute-morning-routine',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Hannam-dong Walking Route 2026',
        reason: 'Boutique galleries, sculptural coffee bars, and quiet flagship ateliers.',
        href: '/seoulhelper/hannam-dong-walking-route-2026',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'seoul-modernist',
    name: 'Seoul Modernist',
    tagline: 'Razor tailoring, raw stone, glass-skin clarity.',
    manifesto:
      'Your taste sits right where contemporary architecture meets effortless Seoul street restraint: crisp silhouettes, cool concrete, and luminous minimal skincare.',
    swatches: ['#FFFFFF', '#CBD5E1', '#64748B', '#1E293B', '#0F172A'],
    materials: ['Brushed Steel', 'Matte Wool', 'Raw Travertine', 'Smoked Glass'],
    target: { warmth: -5, contrast: 7, pace: 8, texture: 7 },
    kelvin: '3800K Gallery Neutral',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Best Luxury Hotels in Seoul 2026',
        reason: 'Skyline design towers and refined modern suites near key districts.',
        href: '/stayhelper/best-luxury-hotels-seoul-2026',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Seoul Minimalist Street Style 2026',
        reason: 'Architectural shoulders, crisp denim, and monochrome layering rules.',
        href: '/stylinghelper/seoul-minimalist-street-style-2026',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Travertine & Stone Decor Guide',
        reason: 'Balance raw mineral planes with warm diffused task light.',
        href: '/roomhelper/travertine-and-stone-decor-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'True Winter Outfit Colors',
        reason: 'Crisp optic white, slate, charcoal, and pure black contrast clarity.',
        href: '/colorhelper/true-winter-outfit-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Korean Glass Skin Minimal Routine',
        reason: 'Hydration layering built for clear, light-reflecting editorial skin.',
        href: '/beautyhelper/korean-glass-skin-minimal-routine',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Seongsu-dong Guide 2026',
        reason: 'Converted warehouse roasteries, design pop-ups, and indie fragrance labs.',
        href: '/seoulhelper/seongsu-dong-guide-2026',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'kyoto-zen-tactile',
    name: 'Kyoto Zen Tactile',
    tagline: 'Honest timber, filtered shadow, slow ritual.',
    manifesto:
      'You collect stillness. Oiled walnut, handmade ceramic vessels, muted earth linens, and serene hospitality sanctuaries define your ideal world.',
    swatches: ['#EFEAE2', '#C8AD8A', '#8E6B53', '#6B4E3D', '#3D352E'],
    materials: ['American Walnut', 'Raw Linen', 'Washi Paper', 'Hand-Thrown Ceramic'],
    target: { warmth: 6, contrast: -2, pace: -8, texture: -8 },
    kelvin: '2700K Candlelit Sanctuary',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Best Luxury Hotels in Kyoto',
        reason: 'Garden ryokans and calm timber sanctuaries built around seasonal silence.',
        href: '/stayhelper/best-luxury-hotels-kyoto',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Autumn Cashmere Layering Formula',
        reason: 'Textural tone-on-tone knits that feel weightless and grounded.',
        href: '/stylinghelper/autumn-cashmere-layering-formula',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Walnut vs White Oak Furniture Guide',
        reason: 'Pick the timber undertone that anchors calm natural interiors.',
        href: '/roomhelper/walnut-vs-white-oak-furniture-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'True Autumn Wardrobe Colors',
        reason: 'Warm cedar, moss, espresso, and toasted ochre with rich natural depth.',
        href: '/colorhelper/true-autumn-wardrobe-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Olive Young Sensitive Skin Routine 2026',
        reason: 'Gentle cica, panthenol, and fragrance-free barrier restoration.',
        href: '/beautyhelper/olive-young-sensitive-skin-routine-2026',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Bukchon & Samcheong Hanok Walk',
        reason: 'Timber eaves, quiet tea houses, and artisan craft alleys before noon.',
        href: '/seoulhelper/bukchon-samcheong-hanok-walk',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'riviera-sunlit-classic',
    name: 'Riviera Sunlit Classic',
    tagline: 'Linen daylight, breezy optimism, timeless coast.',
    manifesto:
      'Effortless sun-drenched elegance defines you: crisp ivory linen, golden hardware, airy proportions, and luminous peach-toned daylight freshness.',
    swatches: ['#FFFDF9', '#F3E8D4', '#E6CFAF', '#C9B182', '#647B8C'],
    materials: ['Belgian Linen', 'Rattan', 'Champagne Brass', 'Limestone'],
    target: { warmth: 8, contrast: -5, pace: -3, texture: -4 },
    kelvin: '3000K Sun-Washed Warm',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Amalfi Coast Luxury Hotels 2026',
        reason: 'Cliffside terraces, private coves, and iconic sunlit breakfasts.',
        href: '/stayhelper/amalfi-coast-luxury-hotels-2026',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Summer Linen Quiet Luxury Outfits',
        reason: 'Breathable tailored resort staples that transition smoothly city-to-coast.',
        href: '/stylinghelper/summer-linen-quiet-luxury-outfits',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Small Living Room Layout Guide',
        reason: 'Light-reflecting proportions and low-profile seating that open sightlines.',
        href: '/roomhelper/small-living-room-layout-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Light Spring Wardrobe Colors',
        reason: 'Clear warm ivory, butter cream, peach, and soft sky tones.',
        href: '/colorhelper/light-spring-wardrobe-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Spring Warm Korean Makeup Shades',
        reason: 'Bright coral tints, airy peach blush, and sunlit sheer cushions.',
        href: '/beautyhelper/spring-warm-korean-makeup-shades',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Namsan & Han River Sunset Spots',
        reason: 'Golden-hour skyline overlooks with gentle pacing and calm views.',
        href: '/seoulhelper/namsan-han-river-sunset-spots',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'nordic-gallery-monochrome',
    name: 'Nordic Gallery Monochrome',
    tagline: 'Soft mist, hushed cool tones, pure breathing room.',
    manifesto:
      'You crave calm visual oxygen. Chalky mineral whites, cool dove greys, frosted glass, and gentle tonal harmony turn everyday routines into quiet art.',
    swatches: ['#F8FAFC', '#E2E8F0', '#CBD5E1', '#94A3B8', '#475569'],
    materials: ['Frosted Glass', 'Matte Porcelain', 'Pale Ash Wood', 'Bouclé'],
    target: { warmth: -7, contrast: -5, pace: -4, texture: 2 },
    kelvin: '3500K Soft Daylight',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Best Luxury Hotels in the Swiss Alps',
        reason: 'Architectural glass spas overlooking serene cool mountain horizons.',
        href: '/stayhelper/best-luxury-hotels-swiss-alps',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Monochrome Outfit Color Formulas',
        reason: 'Layer cool tone-on-tone textures so minimalism never reads flat.',
        href: '/stylinghelper/monochrome-outfit-color-formulas',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Bedroom Calm Palette Guide',
        reason: 'Restful low-contrast cool neutrals engineered for deeper evening unwind.',
        href: '/roomhelper/bedroom-calm-palette-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Soft Summer Wardrobe Colors',
        reason: 'Dusty slate, cool oat, misty lavender-grey, and soft muted navy.',
        href: '/colorhelper/soft-summer-wardrobe-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Summer Cool Korean Makeup Shades',
        reason: 'Rosy mauve tints, cool brightening blushes, and airy skin bases.',
        href: '/beautyhelper/summer-cool-korean-makeup-shades',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Seoul Rainy Day Luxury Indoor Guide',
        reason: 'Private museums, serene library lounges, and spa sanctuaries.',
        href: '/seoulhelper/seoul-rainy-day-luxury-indoor-guide',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'mayfair-heritage-tailored',
    name: 'Mayfair Heritage Tailored',
    tagline: 'Structured wool, deep espresso, enduring provenance.',
    manifesto:
      'You admire craftsmanship with history—bespoke wool coats, dining tables built for decades, patinated brass, and classic city clubs.',
    swatches: ['#EFEAE2', '#9A6340', '#5C4332', '#2E2622', '#171717'],
    materials: ['Heavy Wool', 'Cognac Leather', 'Patinated Brass', 'Dark Oak'],
    target: { warmth: 5, contrast: 5, pace: 4, texture: -3 },
    kelvin: '2700K Library Warm',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Best Luxury Hotels in London Mayfair',
        reason: 'Discreet heritage townhouses paired with classic concierge precision.',
        href: '/stayhelper/best-luxury-hotels-london-mayfair',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Winter Wool Coat Investment Guide',
        reason: 'Fabric GSM, shoulder geometry, and tailoring cues that last 10+ years.',
        href: '/stylinghelper/winter-wool-coat-investment-guide',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Quiet Luxury Dining Table Sizing',
        reason: 'Architectural wood proportions and pendant height formulas for hosting.',
        href: '/roomhelper/quiet-luxury-dining-table-sizing',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Deep Autumn Wardrobe Colors',
        reason: 'Espresso, forest pine, cognac, and burnished bronze power neutrals.',
        href: '/colorhelper/deep-autumn-wardrobe-colors',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Autumn Warm Korean Makeup Shades',
        reason: 'Rich brick-rose lips, warm neutral contours, and satin finishes.',
        href: '/beautyhelper/autumn-warm-korean-makeup-shades',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Cheongdam K-Beauty Shopping Guide',
        reason: 'Flagship salons, private consultations, and heritage luxury streets.',
        href: '/seoulhelper/cheongdam-kbeauty-shopping-guide',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'tokyo-precision-avant',
    name: 'Tokyo Precision Avant-Garde',
    tagline: 'Graphic contrast, technical craft, zero excess.',
    manifesto:
      'Every millimetre matters. You gravitate toward crisp monochromatic uniforms, anodized graphite hardware, razor lighting, and singular bold accents.',
    swatches: ['#FFFFFF', '#E5E7EB', '#374151', '#7F1D3A', '#0F172A'],
    materials: ['Anodized Aluminum', 'Technical Gabardine', 'Basalt Stone', 'Clear Glass'],
    target: { warmth: -7, contrast: 9, pace: 7, texture: 8 },
    kelvin: '4000K Crisp Studio',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Best Luxury Hotels in Tokyo 2026',
        reason: 'High-craft minimalist towers uniting calm interiors with razor service.',
        href: '/stayhelper/best-luxury-hotels-tokyo-2026',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Work-to-Dinner Minimalist Outfits',
        reason: 'Sharp convertible pieces engineered for clean transitions day to night.',
        href: '/stylinghelper/work-to-dinner-minimalist-outfits',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Travertine & Stone Decor Guide',
        reason: 'Sculptural surfaces framed with disciplined negative space.',
        href: '/roomhelper/travertine-and-stone-decor-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Bright Winter Lipstick Shades',
        reason: 'Porcelain contrast paired with one razor-clean berry or cool crimson.',
        href: '/colorhelper/bright-winter-lipstick-shades',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Winter Cool Korean Makeup Shades',
        reason: 'Cool plum, cherry-wine stains, and crisp luminous skin prep.',
        href: '/beautyhelper/winter-cool-korean-makeup-shades',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Hongdae & Yeonnam Design Shopping',
        reason: 'Independent studios, architectural eyewear, and curated concept stores.',
        href: '/seoulhelper/hongdae-yeonnam-design-shopping',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
  {
    id: 'mediterranean-warm-sanctuary',
    name: 'Mediterranean Warm Sanctuary',
    tagline: 'Clay plaster, golden dusk, generous warmth.',
    manifesto:
      'Hospitality starts with light and warmth. Architectural clay walls, sunlit terracotta cheeks, layered brass sconces, and unhurried lakeside evenings feel like home.',
    swatches: ['#F6F1E9', '#D7C9BC', '#C48A69', '#8B6F4E', '#3A3028'],
    materials: ['Limewash Clay', 'Travertine', 'Unlacquered Brass', 'Washed Linen'],
    target: { warmth: 9, contrast: 0, pace: -4, texture: -6 },
    kelvin: '2700K Golden Evening',
    recommendations: [
      {
        platform: 'StayHelper',
        title: 'Lake Como & Portofino Luxury Hotels',
        reason: 'Warm historic villas with golden terraces and timeless lakeside grace.',
        href: '/stayhelper/best-luxury-hotels-lake-como-portofino',
        toolLabel: 'VIP Perks Calculator',
        toolHref: '/stayhelper/vip-value-calculator',
      },
      {
        platform: 'StylingHelper',
        title: 'Neutral Color Pairing Wardrobe Matrix',
        reason: 'Mix cream, sand, terracotta, and espresso without visual clutter.',
        href: '/stylinghelper/neutral-color-pairing-wardrobe-matrix',
        toolLabel: 'Capsule Builder',
        toolHref: '/stylinghelper/capsule-builder',
      },
      {
        platform: 'RoomHelper',
        title: 'Warm Minimalist Lighting Guide',
        reason: 'Sculpt evening plaster glow with layered low-glare warm lamps.',
        href: '/roomhelper/warm-minimalist-lighting-guide',
        toolLabel: 'Mood Simulator',
        toolHref: '/roomhelper/mood-simulator',
      },
      {
        platform: 'ColorHelper',
        title: 'Warm Autumn Lipstick Shades',
        reason: 'Terracotta, soft russet, spiced peach, and golden neutral warmth.',
        href: '/colorhelper/warm-autumn-lipstick-shades',
        toolLabel: '16-Season Quiz',
        toolHref: '/colorhelper/season-quiz',
      },
      {
        platform: 'BeautyHelper',
        title: 'Best Korean Blush Shades by Undertone',
        reason: 'Melt-in warm apricot and baked terracotta formulas that brighten dusk light.',
        href: '/beautyhelper/best-korean-blush-shades-by-undertone',
        toolLabel: 'Routine Builder',
        toolHref: '/beautyhelper/routine-builder',
      },
      {
        platform: 'SeoulHelper',
        title: 'Itaewon & Haebangchon Cafe Walk',
        reason: 'Hilltop sunset terraces, neighborhood bakeries, and calm evening views.',
        href: '/seoulhelper/itaewon-haebangchon-cafe-walk',
        toolLabel: 'Itinerary Builder',
        toolHref: '/seoulhelper/itinerary-builder',
      },
    ],
  },
];

export function computeAestheticDna(scores: DnaAxes): AestheticArchetype {
  let best = AESTHETIC_ARCHETYPES[0];
  let bestDist = Infinity;

  for (const arch of AESTHETIC_ARCHETYPES) {
    const dist =
      Math.pow(scores.warmth - arch.target.warmth, 2) +
      Math.pow(scores.contrast - arch.target.contrast, 2) +
      Math.pow(scores.pace - arch.target.pace, 2) +
      Math.pow(scores.texture - arch.target.texture, 2);
    if (dist < bestDist) {
      bestDist = dist;
      best = arch;
    }
  }
  return best;
}

export function normalizeAxisPercent(val: number): number {
  return Math.max(8, Math.min(92, Math.round(((val + 12) / 24) * 100)));
}
