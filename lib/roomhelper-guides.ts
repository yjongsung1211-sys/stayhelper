export interface RoomGuideChecklistItem {
  title: string;
  detail: string;
}

export interface RoomGuideFaq {
  q: string;
  a: string;
}

export interface RoomGuide {
  slug: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  checklistHeading: string;
  checklist: RoomGuideChecklistItem[];
  faq: RoomGuideFaq[];
  ctaHeadline: string;
  ctaCopy: string;
}

export const ROOMHELPER_GUIDES: RoomGuide[] = [
  {
    slug: 'small-living-room-layout-guide',
    category: 'ROOM LAYOUT · PROPORTIONS',
    seoTitle: 'Small Living Room Layout Guide: Proportions & Rug Sizing | RoomHelper',
    seoDescription:
      'Practical spacing rules for small living rooms: sofa depth, coffee table clearance, rug size formulas, and walkway widths for calm visual flow.',
    h1: 'Small Living Room Layout Guide: Calm Proportions That Actually Fit',
    lead: 'Compact living rooms feel cramped less from square footage than from broken clearances and undersized rugs. Use these standard architectural spacing rules to open up sightlines immediately.',
    checklistHeading: 'Four Clearances to Lock First',
    checklist: [
      {
        title: 'Walkway width (75–90 cm)',
        detail: 'Keep at least 75 cm (30 in) for main traffic paths and 90 cm (36 in) behind seating where guests regularly pass through.',
      },
      {
        title: 'Sofa-to-coffee-table gap (40–45 cm)',
        detail: 'Maintain 40–45 cm (16–18 in) between the sofa front edge and coffee table so knees stay comfortable while drinks remain within reach.',
      },
      {
        title: 'Undersized rug mistake',
        detail: 'Select a rug wide enough for at least the front legs of the sofa and accent chair to rest squarely on it—avoiding a floating mat look.',
      },
      {
        title: 'Low-profile silhouette',
        detail: 'Slimmer raised legs and lighter upholstery tones reveal more continuous floor area, visually expanding narrow apartments.',
      },
    ],
    faq: [
      {
        q: 'What is the ideal rug size for a compact apartment living room?',
        a: 'A 160×230 cm (5×8 ft) or 200×300 cm (8×10 ft) rug usually anchors a 2–3 seater sofa far better than a smaller throw rug.',
      },
      {
        q: 'Should the sofa be pushed flush against the wall?',
        a: 'Even pulling a sofa 8–12 cm off the wall reduces visual flatness and improves curtain drape lines behind it.',
      },
    ],
    ctaHeadline: 'Compare Real Living Room Furniture Proportions Free',
    ctaCopy: 'Browse curated sofas, lounge chairs, lighting, and tables side by side inside RoomHelper’s clean showroom directory.',
  },
  {
    slug: 'warm-minimalist-lighting-guide',
    category: 'LIGHTING · COLOR TEMPERATURE',
    seoTitle: 'Warm Minimalist Lighting Guide: 2700K vs 3000K Layering | RoomHelper',
    seoDescription:
      'Design calm residential lighting with layered ambient, task, and accent lamps. Learn when to pick 2700K vs 3000K bulbs and avoid harsh glare.',
    h1: 'Warm Minimalist Lighting Guide: 2700K vs. 3000K Layering',
    lead: 'Harsh overhead cool lighting flattens wood grain, linen, and plaster instantly. Switching to layered eye-level warmth transforms an ordinary room into a quiet boutique space for minimal cost.',
    checklistHeading: 'Four Lighting Layers to Balance',
    checklist: [
      {
        title: 'Living rooms & bedrooms: 2700K',
        detail: 'Use 2700K warm-white high-CRI (90+) bulbs in floor and table lamps for relaxing evening ambiance that flatters natural textures.',
      },
      {
        title: 'Kitchens & desks: 3000K',
        detail: 'Slightly crisper 3000K lighting improves visual clarity for cooking and reading without feeling sterile like 4000K office tubes.',
      },
      {
        title: 'Three-point room rule',
        detail: 'Replace a single ceiling fixture with at least three lower light sources—such as a floor lamp, sideboard lamp, and shelf accent.',
      },
      {
        title: 'Diffused shades over bare glare',
        detail: 'Linen, opal glass, and paper lanterns soften shadows across walls far better than exposed filament bulbs.',
      },
    ],
    faq: [
      {
        q: 'Why does CRI 90+ matter when choosing home bulbs?',
        a: 'High Color Rendering Index bulbs keep oak, walnut, textiles, and artwork looking rich and true-to-life instead of greenish or dull.',
      },
      {
        q: 'Should all bulbs in an open-plan space match Kelvin?',
        a: 'Yes—stick within one Kelvin rating (either all 2700K or 3000K) across connected zones so the room looks cohesive at night.',
      },
    ],
    ctaHeadline: 'Discover Sculptural Lamps for Quiet Interiors',
    ctaCopy: 'Explore timeless table lamps, floor lamps, and warm minimalist accents curated inside RoomHelper.',
  },
  {
    slug: 'walnut-vs-white-oak-furniture-guide',
    category: 'MATERIALS · WOOD TONES',
    seoTitle: 'Walnut vs White Oak Furniture: How to Mix Wood Tones | RoomHelper',
    seoDescription:
      'Decide between walnut and white oak furniture for your home. Learn undertone matching, contrast balance, and how to pair wood with stone and linen.',
    h1: 'Walnut vs. White Oak Furniture: How to Choose and Mix Wood Tones',
    lead: 'Mixing wood finishes looks intentional when you repeat each tone at least twice and align undertones. Compare white oak and walnut before investing in anchor pieces.',
    checklistHeading: 'Four Material Pairing Checks',
    checklist: [
      {
        title: 'White oak for airy calm',
        detail: 'Pale muted-blonde white oak brightens low-light apartments and pairs effortlessly with travertine, bouclé, and soft plaster walls.',
      },
      {
        title: 'Walnut for warm contrast',
        detail: 'Rich espresso-chocolate walnut adds architectural grounding, depth, and mid-century character against crisp off-white walls.',
      },
      {
        title: 'Repeat each wood tone twice',
        detail: 'If you bring in a walnut lounge chair, echo that darkness with a tray, picture frame, or dining leg elsewhere in the room.',
      },
      {
        title: 'Bridge with stone or textiles',
        detail: 'A woven wool rug, travertine coffee table, or linen sofa creates visual breathing room where two different wood grains meet.',
      },
    ],
    faq: [
      {
        q: 'Can you mix walnut furniture with light oak flooring?',
        a: 'Yes—high contrast between dark walnut seating and pale oak floors is one of the most timeless luxury-apartment combinations.',
      },
      {
        q: 'Which wood hides everyday dust better?',
        a: 'Natural matte white oak generally hides light lint and minor scratches slightly better than dark satin walnut.',
      },
    ],
    ctaHeadline: 'Explore Curated Walnut & Oak Accent Pieces',
    ctaCopy: 'Compare designer wood chairs, side tables, and storage pieces side by side in RoomHelper.',
  },
  {
    slug: 'travertine-and-stone-decor-guide',
    category: 'MATERIALS · NATURAL STONE',
    seoTitle: 'Travertine & Natural Stone Decor: Buying & Care Guide | RoomHelper',
    seoDescription:
      'Understand honed vs filled travertine, marble patina, and practical maintenance before adding natural stone coffee tables or plinths to your home.',
    h1: 'Travertine and Natural Stone Decor: Buying and Care Basics',
    lead: 'Natural stone introduces quiet weight and organic veining that engineered veneers rarely match. Check finish sealing and everyday durability before bringing travertine or marble home.',
    checklistHeading: 'Four Stone Selection Tips',
    checklist: [
      {
        title: 'Honed matte over glossy polish',
        detail: 'Honed finishes diffuse daylight softly and show subtle etching far less than mirror-polished stone tops.',
      },
      {
        title: 'Filled vs. unfilled travertine',
        detail: 'Filled travertine offers a smooth practical surface for drinks and dining, while unfilled travertine emphasizes raw architectural pores.',
      },
      {
        title: 'Seal before daily use',
        detail: 'Apply a breathable penetrating sealer once or twice a year to reduce coffee, wine, and oil absorption.',
      },
      {
        title: 'Balance heavy stone with softness',
        detail: 'Pair monolithic stone tables with tactile wool rugs, rounded linen seating, and warm timber legs.',
      },
    ],
    faq: [
      {
        q: 'Is travertine safe as a daily coffee table?',
        a: 'Yes, provided it is filled and sealed—and you use coasters for citrus, wine, and hot mugs.',
      },
      {
        q: 'What is the easiest way to clean natural stone?',
        a: 'Use only a damp microfiber cloth and pH-neutral stone soap. Avoid vinegar or acidic bathroom sprays.',
      },
    ],
    ctaHeadline: 'Browse Timeless Stone Tables & Sculptural Accents',
    ctaCopy: 'Find travertine side tables, sculptural plinths, and matching warm minimalist furniture inside RoomHelper.',
  },
  {
    slug: 'bedroom-calm-palette-guide',
    category: 'BEDROOM · COLOR & TEXTILES',
    seoTitle: 'Calm Bedroom Color Palette & Bedding Layering Guide | RoomHelper',
    seoDescription:
      'Build a hotel-calm bedroom with low-glare neutral paint tones, washed linen layering, blackout drapery widths, and clutter-free nightstand styling.',
    h1: 'Calm Bedroom Color Palette and Bedding Layering Guide',
    lead: 'Restorative bedrooms rely on muted contrast, breathable natural fibers, and zero visual clutter. Use this simple framework to create a boutique-hotel retreat at home.',
    checklistHeading: 'Four Elements of a Restful Bedroom',
    checklist: [
      {
        title: 'Low-contrast warm neutrals',
        detail: 'Layer warm alabaster, oatmeal, pale taupe, and soft sage rather than stark black-and-white wall contrasts.',
      },
      {
        title: 'Washed linen + crisp percale',
        detail: 'Combine cool matte cotton percale sheets against your skin with a textured linen duvet and folded wool throw.',
      },
      {
        title: 'Drapery hung high and wide',
        detail: 'Mount curtain rods 10–15 cm below the ceiling and extend 20 cm past the window frame so full daylight enters when opened.',
      },
      {
        title: 'Three-object nightstand limit',
        detail: 'Stick strictly to a warm lamp, one ceramic dish or carafe, and a single book for calm waking visuals.',
      },
    ],
    faq: [
      {
        q: 'Which wall sheen is best for bedrooms?',
        a: 'Matte or eggshell paint absorbs glare softly under evening lamp light and feels noticeably calmer than semi-gloss.',
      },
      {
        q: 'What temperature lighting should bedside lamps use?',
        a: 'Use 2400K–2700K dimmable warm bulbs positioned below eye level when seated in bed.',
      },
    ],
    ctaHeadline: 'Style a Serene Boutique Bedroom With RoomHelper',
    ctaCopy: 'Explore clean lighting, natural wood nightstands, and calm neutral accents curated in one directory.',
  },
  {
    slug: 'quiet-luxury-dining-table-sizing',
    category: 'DINING · PROPORTIONS',
    seoTitle: 'Dining Table Sizing Guide: Chair Counts & Pendant Height | RoomHelper',
    seoDescription:
      'Calculate the exact dining table size for 4, 6, or 8 guests, chair pull-out clearances, and the ideal pendant lamp hanging height.',
    h1: 'Dining Table Sizing Guide: Chair Counts and Pendant Height',
    lead: 'A dining area feels effortless when chairs pull out smoothly and overhead lighting frames the table without blocking sightlines. Use these proven dimension targets before ordering.',
    checklistHeading: 'Four Dining Dimensions to Measure',
    checklist: [
      {
        title: 'Space per diner (60 cm width)',
        detail: 'Allow 60 cm (24 in) of table edge per chair: ~150 cm seats 4 comfortably, ~180–200 cm seats 6, and ~240 cm seats 8.',
      },
      {
        title: 'Chair pull-out clearance (90 cm)',
        detail: 'Leave at least 90 cm (36 in) from the table edge to walls or sideboards so guests can slide out cleanly.',
      },
      {
        title: 'Pendant lamp height (75–85 cm)',
        detail: 'Hang dining pendants 75–85 cm (30–34 in) above the tabletop—high enough for conversation, low enough to feel intimate.',
      },
      {
        title: 'Round tables for square rooms',
        detail: 'In tight square dining zones, a 110–120 cm round table seats four with dramatically smoother corner traffic.',
      },
    ],
    faq: [
      {
        q: 'How wide should a dining pendant be relative to the table?',
        a: 'Aim for roughly one-half to two-thirds of the table width (or linear span) so light spreads evenly across every place setting.',
      },
      {
        q: 'Should dining chairs match the table wood exactly?',
        a: 'No—pairing a walnut table with woven paper-cord oak chairs or upholstered linen seating looks far more collected and relaxed.',
      },
    ],
    ctaHeadline: 'Compare Curated Dining Chairs & Sculptural Pendants',
    ctaCopy: 'Preview real dining proportions and modern minimalist picks inside RoomHelper.',
  },
];

export function getRoomGuide(slug: string): RoomGuide | undefined {
  return ROOMHELPER_GUIDES.find((g) => g.slug === slug);
}
