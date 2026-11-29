export interface GuideChecklistItem {
  title: string;
  detail: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface WeddingGuide {
  slug: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  checklistHeading: string;
  checklist: GuideChecklistItem[];
  faq: GuideFaq[];
  ctaHeadline: string;
  ctaCopy: string;
}

export const WEDDINGHELPER_GUIDES: WeddingGuide[] = [
  {
    slug: 'lake-como-wedding-photo-guide',
    category: 'LAKE COMO · DESTINATION PLANNING',
    seoTitle: 'Lake Como Wedding Photography Cost & Planning Guide (2026) | WeddingHelper',
    seoDescription:
      'Planning wedding photos in Lake Como? Compare photographer costs, villa access rules, boat timing, and key logistics before booking.',
    h1: 'Lake Como Wedding Photography Cost and Planning',
    lead: 'Lake Como offers villa gardens, lakeside views, and boat portraits, but each setting involves different access rules and travel time. Use this guide to plan your photography budget and compare locations before booking.',
    checklistHeading: 'Compare These Four Planning Details',
    checklist: [
      {
        title: 'Photographer coverage',
        detail:
          'Published 2026 regional estimates place Lake Como photography packages roughly between €2,000 and €9,000+, depending on hours, experience, and deliverables. Ask for a written breakdown of coverage hours, edited photos, and travel fees.',
      },
      {
        title: 'Location access & permits',
        detail:
          'Confirm in advance whether your chosen villa or lakeside garden allows professional photography and whether a separate access fee or permit is required.',
      },
      {
        title: 'Travel between spots',
        detail:
          'A wooden boat session or portraits across multiple towns adds transport costs and transition time. Build your portrait route directly around your ceremony schedule.',
      },
      {
        title: 'Season and timing',
        detail:
          'Ask your photographer how seasonal light, crowd levels, weather shifts, and your ceremony timeline affect the best window for lakeside portraits.',
      },
    ],
    faq: [
      {
        q: 'How much does a Lake Como wedding photographer cost?',
        a: 'Prices vary by coverage hours, experience, season, and inclusions. Published 2026 guides cite a broad range of roughly €2,000 to €9,000 or more; request itemized quotes tailored to your date and itinerary.',
      },
      {
        q: 'Are villa or garden photography fees included in the photographer’s quote?',
        a: 'Not always. Confirm with both the venue and your photographer whether private villa access fees, garden permits, or location charges are billed separately.',
      },
      {
        q: 'Should we book a boat for Lake Como wedding portraits?',
        a: 'A boat makes it easier to capture the lake and historic shoreline from the water, though it adds cost and scheduling constraints. Confirm the boat fee, departure pier, and round-trip duration.',
      },
    ],
    ctaHeadline: 'Preview Lake Como Portrait Styles Before You Book',
    ctaCopy:
      'Explore a free AI preview across 12 wedding photo concepts—including Lake Como—before deciding which portrait direction to discuss with your photographer.',
  },
  {
    slug: 'amalfi-coast-elopement-photos',
    category: 'AMALFI COAST · ELOPEMENT GUIDE',
    seoTitle: 'Amalfi Coast Elopement Photos: Locations & Budget (2026) | WeddingHelper',
    seoDescription:
      'Compare Amalfi Coast elopement photo locations (Positano, Ravello, Praiano), travel logistics, and photography costs before planning your day.',
    h1: 'Amalfi Coast Elopement Photos: Locations and Budget',
    lead: 'The Amalfi Coast’s hillside towns, cliffside gardens, and shoreline each create a distinct backdrop for elopement portraits. Your budget depends on coverage hours, transport between stops, and venue access rules.',
    checklistHeading: 'Compare These Four Planning Details',
    checklist: [
      {
        title: 'Choose a location style',
        detail:
          'Positano offers colorful hillside views; Ravello is known for elevated gardens and coastal terraces; Praiano suits couples seeking a quieter base. Check current venue access rules before finalizing.',
      },
      {
        title: 'Match coverage to your plans',
        detail:
          'Published 2026 vendor guides list roughly €1,100–€2,200 for about two hours of ceremony and portrait coverage with one photographer, though packages and deliverables vary widely.',
      },
      {
        title: 'Budget for transportation',
        detail:
          'Narrow coastal roads, steep stairways, ferries, and summer traffic directly affect travel time and vendor logistics. Clarify how transport between photo stops is handled.',
      },
      {
        title: 'Plan around light and crowds',
        detail:
          'Discuss early-morning or golden-hour timing with your photographer—especially if you plan to shoot in popular public alleys or overlooks.',
      },
    ],
    faq: [
      {
        q: 'How much does Amalfi Coast elopement photography cost?',
        a: 'It depends on hours and inclusions. Published 2026 vendor examples cite around €1,100–€2,200 for two hours with a single photographer; request a custom quote for your exact route and date.',
      },
      {
        q: 'Which Amalfi Coast town is best for elopement photos?',
        a: 'There is no single best choice. Compare the visual mood you prefer, venue access, travel time between spots, and how many locations fit comfortably into your timeline.',
      },
      {
        q: 'Do we need a permit for photos on the Amalfi Coast?',
        a: 'Requirements depend on the exact villa, garden, or municipal area. Confirm directly with the venue or local authority, and ask your photographer if they help check rules.',
      },
    ],
    ctaHeadline: 'Compare Coastal Portrait Concepts for Free',
    ctaCopy:
      'Preview wedding portrait concepts inspired by 12 destinations—including coastal settings—with WeddingHelper’s free AI preview before finalizing your itinerary.',
  },
  {
    slug: 'destination-wedding-photo-budget',
    category: 'BUDGETING · 2026 CHECKLIST',
    seoTitle: 'Destination Wedding Photography Cost Breakdown (2026) | WeddingHelper',
    seoDescription:
      'Build a 2026 destination wedding photography budget with a clear checklist for coverage hours, travel, permits, and optional add-ons.',
    h1: 'Destination Wedding Photography Cost Breakdown for 2026',
    lead: 'A destination photography quote often includes far more than the hours spent taking pictures. Compare coverage scope, travel terms, venue permits, and deliverables side by side before signing a contract.',
    checklistHeading: 'Four Budget Items to Compare',
    checklist: [
      {
        title: 'Photography coverage',
        detail:
          'Confirm total coverage hours, number of photographers, events included (welcome dinner, ceremony, day-after session), and edited-image count. Regional packages vary widely—for example, published Lake Como estimates span roughly €2,000 to €9,000+.',
      },
      {
        title: 'Travel and lodging',
        detail:
          'Ask whether airfare, local transfers, meals, and hotel nights for the photography team are bundled into the flat fee or billed as separate reimbursable expenses.',
      },
      {
        title: 'Venue access and permits',
        detail:
          'Check whether your ceremony venue, private gardens, or public landmarks require photography permits or location fees paid separately from the photographer’s invoice.',
      },
      {
        title: 'Optional products and services',
        detail:
          'Fine-art albums, prints, a second shooter, 35mm film rolls, and highlight video are often separate line items. Compare only the add-ons you actually plan to use.',
      },
    ],
    faq: [
      {
        q: 'What does destination wedding photography usually cost in 2026?',
        a: 'There is no single standard rate: destination, hours, photographer experience, and travel logistics all shape the quote. Use regional ranges as a starting point and request itemized proposals.',
      },
      {
        q: 'What should a destination photography quote include?',
        a: 'Look for coverage hours, number of shooters, edited-image count and delivery timeline, travel terms, overtime rates, cancellation policies, and any location or permit fees.',
      },
      {
        q: 'Is travel usually included in a destination photographer’s price?',
        a: 'It varies by studio and package. Always ask for a written quote that itemizes travel and lodging separately if they are not built into the base fee.',
      },
    ],
    ctaHeadline: 'Test Your Visual Direction Before Spending Thousands',
    ctaCopy:
      'Use WeddingHelper’s free AI preview to explore 12 wedding photo concepts. Optional paid packages are one-time purchases—Classic ($15 for 20 images) or Grand VIP ($29 for 240 images), with no subscription.',
  },
  {
    slug: 'ai-wedding-portrait-preview-guide',
    category: 'PLANNING GUIDE · AI PREVIEW',
    seoTitle: 'How to Preview Wedding Portraits Before Booking a Photographer | WeddingHelper',
    seoDescription:
      'Learn how an AI wedding portrait preview helps couples compare styles, destinations, and lighting directions before briefing a wedding photographer.',
    h1: 'How to Preview Wedding Portraits Before Booking a Photographer',
    lead: 'Describing a wedding portrait style from Pinterest mood boards alone can be surprisingly difficult. An AI preview lets you test visual directions and settings before briefing your photographer.',
    checklistHeading: 'Four Things to Consider',
    checklist: [
      {
        title: 'Start with a style direction',
        detail:
          'Decide whether you gravitate toward candid documentary, editorial fashion, romantic garden, or classic architectural portraits, then compare concepts that fit.',
      },
      {
        title: 'Explore destination settings',
        detail:
          'WeddingHelper offers previews across 12 destination concepts—including Lake Como, the Amalfi Coast, Paris, and Bali—so you can see which backdrop feels most natural.',
      },
      {
        title: 'Use previews to guide a conversation',
        detail:
          'Share the framing, mood, and settings you like with your photographer, and ask how they would adapt those ideas to your real venue and schedule.',
      },
      {
        title: 'Keep expectations clear',
        detail:
          'An AI preview is a planning reference, not a guarantee of exact final photos. Real-world lighting, weather, venue access, and your photographer’s style all shape the final gallery.',
      },
    ],
    faq: [
      {
        q: 'Can an AI preview show exactly how my real wedding photos will look?',
        a: 'No. It is a visual planning tool to explore styles and backdrops, not a prediction of exact real-world camera results.',
      },
      {
        q: 'Can I use preview images to brief my wedding photographer?',
        a: 'Yes. Many couples share preview concepts to communicate preferences for mood, composition, and setting, then align on what is realistic for their venue and timeline.',
      },
      {
        q: 'How much does WeddingHelper cost?',
        a: 'You can preview 12 concepts for free. Classic is a one-time $15 purchase for 20 images, and Grand VIP is a one-time $29 purchase for 240 images—neither is a recurring subscription.',
      },
    ],
    ctaHeadline: 'Start With 12 Free Wedding Photo Concepts',
    ctaCopy:
      'Explore WeddingHelper’s 12 free AI wedding photo previews to clarify your preferred style and destination before booking your photographer.',
  },
];

export function getWeddingGuide(slug: string): WeddingGuide | undefined {
  return WEDDINGHELPER_GUIDES.find((g) => g.slug === slug);
}
