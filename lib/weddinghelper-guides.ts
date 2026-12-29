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
  {
    slug: 'paris-wedding-photo-guide',
    category: 'PARIS · DESTINATION PLANNING',
    seoTitle: 'Paris Wedding & Elopement Photo Guide: Best Spots & Costs (2026) | WeddingHelper',
    seoDescription:
      'Plan timeless Paris wedding portraits across Trocadero, Palais Royal, and Seine bridges with realistic sunrise timing, permits, and cost ranges.',
    h1: 'Paris Wedding Photo Guide: Iconic Spots, Timing, and Costs',
    lead: 'Paris rewards early risers—sunrise along the Seine delivers calm limestone arches, soft golden haze, and empty colonnades before daytime crowds arrive.',
    checklistHeading: 'Four Details to Plan for Paris Portraits',
    checklist: [
      {
        title: 'Start at sunrise for iconic backdrops',
        detail: 'Schedule Trocadero, Pont Alexandre III, and Palais Royal within the first 90 minutes after sunrise for serene unobstructed framing.',
      },
      {
        title: 'Group nearby stops together',
        detail: 'Traffic slows cross-river taxis quickly; pair neighboring landmarks on foot so less coverage time disappears in transit.',
      },
      {
        title: 'Confirm private garden rules',
        detail: 'Public squares differ from private hotel terraces and paid venues—verify commercial photography rules in advance.',
      },
      {
        title: 'Prepare editorial wardrobe layers',
        detail: 'Chic ivory wraps, umbrellas, and comfortable walking flats keep shoots effortless between cobblestones.',
      },
    ],
    faq: [
      {
        q: 'How many hours do we need for Paris wedding photos?',
        a: 'Two to three focused sunrise hours usually cover 2–3 classic stops comfortably without rushing.',
      },
      {
        q: 'Which season looks softest in Paris?',
        a: 'Late spring (May) and early autumn (September–October) balance mild morning weather with warm architectural light.',
      },
    ],
    ctaHeadline: 'Preview Classic Paris Portrait Moods Free',
    ctaCopy: 'Compare editorial Parisian concepts inside WeddingHelper’s 12 free AI wedding previews before briefing your photographer.',
  },
  {
    slug: 'bali-wedding-photo-guide',
    category: 'BALI · TROPICAL DESTINATION',
    seoTitle: 'Bali Cliffside & Villa Wedding Photo Guide (2026) | WeddingHelper',
    seoDescription:
      'Compare Uluwatu cliffside villas, Ubud jungle terraces, golden-hour timing, humidity tips, and photography planning for Bali weddings.',
    h1: 'Bali Wedding Photo Guide: Cliffs, Jungle Terraces, and Timing',
    lead: 'From dramatic Uluwatu ocean cliffs to quiet emerald valleys in Ubud, Bali lets couples mix lush botanicals with golden sunset horizons in a single weekend.',
    checklistHeading: 'Four Bali Planning Essentials',
    checklist: [
      {
        title: 'Dry season vs. lush green season',
        detail: 'May–September offers reliable sunset skies; shoulder months deliver dramatic greenery and softer resort rates.',
      },
      {
        title: 'Account for island driving times',
        detail: 'Allow generous buffers between Ubud and southern cliff resorts—coastal traffic regularly stretches short distances.',
      },
      {
        title: 'Humidity-friendly hair & fabric',
        detail: 'Breathable silk, light organza, and soft updos photograph cleanly through tropical afternoon warmth.',
      },
      {
        title: 'Confirm resort exclusivity fees',
        detail: 'Private villas often charge separate event or outside-vendor access fees; confirm terms before signing.',
      },
    ],
    faq: [
      {
        q: 'When is golden hour in Bali?',
        a: 'Bali sits close to the equator, so sunset stays remarkably consistent year-round—typically around 6:00–6:35 PM.',
      },
      {
        q: 'Should we combine Ubud and Uluwatu portraits?',
        a: 'Split them across two separate days (welcome morning in Ubud, ceremony sunset in Uluwatu) rather than spending hours in traffic.',
      },
    ],
    ctaHeadline: 'Test Tropical Resort Portrait Concepts Free',
    ctaCopy: 'Explore serene villa and coastal wedding portrait directions with WeddingHelper before locking your venue.',
  },
  {
    slug: 'kyoto-prewedding-photo-guide',
    category: 'KYOTO · PRE-WEDDING GUIDE',
    seoTitle: 'Kyoto Pre-Wedding Photography Guide: Seasons & Etiquette (2026) | WeddingHelper',
    seoDescription:
      'Plan respectful Kyoto pre-wedding portraits covering cherry blossom timing, autumn foliage, private temple permits, and sunrise street routes.',
    h1: 'Kyoto Pre-Wedding Photo Guide: Seasons, Routes, and Etiquette',
    lead: 'Kyoto blends wooden machiya lanes, bamboo groves, and serene moss gardens—requiring thoughtful etiquette and early timing to honor local rules.',
    checklistHeading: 'Four Kyoto Shoot Rules',
    checklist: [
      {
        title: 'Respect private alley bans',
        detail: 'Certain historic Gion side streets strictly prohibit tourist and commercial shoots; confirm permitted routes with a local photographer.',
      },
      {
        title: 'Peak sakura vs. autumn momiji',
        detail: 'Book 6–10 months ahead for late March cherry blossoms or mid-November crimson maple foliage.',
      },
      {
        title: 'Private garden access windows',
        detail: 'Many temples reserve private morning portrait slots by permit—worth asking about for calm, crowd-free frames.',
      },
      {
        title: 'Minimalist silhouettes work best',
        detail: 'Clean ivory gowns, sleek dark tailoring, or classic kimono echo Kyoto’s quiet timber architecture gracefully.',
      },
    ],
    faq: [
      {
        q: 'What is the calmest month for Kyoto pre-wedding photos?',
        a: 'Early May (fresh green maple season) and late January (quiet winter clarity) offer gorgeous calm backdrops with fewer crowds.',
      },
      {
        q: 'Do we need a local photographer who knows permits?',
        a: 'Strongly recommended—local Kyoto studios navigate temple booking rules and restricted residential streets effortlessly.',
      },
    ],
    ctaHeadline: 'Preview Quiet Architectural Portrait Styles Free',
    ctaCopy: 'Explore 12 AI wedding photo concepts free on WeddingHelper before planning your international shoot.',
  },
  {
    slug: 'santorini-wedding-photo-guide',
    category: 'SANTORINI · AEGEAN COAST',
    seoTitle: 'Santorini Wedding & Elopement Photo Guide (2026) | WeddingHelper',
    seoDescription:
      'Plan crisp Santorini wedding photos in Oia and Imerovigli: wind strategy, midday shade, terrace privacy, and sunset timing.',
    h1: 'Santorini Wedding Photo Guide: Whitewashed Terraces & Aegean Light',
    lead: 'Cycladic white plaster reflects intense Mediterranean sun—smart sunrise timing and sheltered terraces make Santorini portraits feel serene and luminous instead of squinted.',
    checklistHeading: 'Four Santorini Portrait Tips',
    checklist: [
      {
        title: 'Choose Imerovigli for calmer privacy',
        detail: 'Compared to packed Oia alleys, Imerovigli cliff terraces deliver sweeping caldera views with far gentler foot traffic.',
      },
      {
        title: 'Plan for Aegean breezes',
        detail: 'Summer Meltemi winds sweep high ridges—secure veils thoughtfully and pick fabrics that move gracefully.',
      },
      {
        title: 'Shoot early morning for soft white tones',
        detail: 'Morning side-light preserves gentle plaster texture without harsh midday glare bouncing off white walls.',
      },
      {
        title: 'Pair with neutral linen and cream',
        detail: 'Soft ivory, champagne, and crisp slate tailoring harmonize effortlessly against cobalt sea and pale stone.',
      },
    ],
    faq: [
      {
        q: 'Why do photographers recommend sunrise in Oia?',
        a: 'By late afternoon, popular blue-dome overlooks fill shoulder-to-shoulder; sunrise gives clean light and quiet steps.',
      },
      {
        q: 'Is Santorini good for intimate elopements?',
        a: 'Yes—private caldera villa terraces are designed specifically for small ceremonies and seamless golden-hour portraits.',
      },
    ],
    ctaHeadline: 'Compare Coastal & Cliffside Concepts Free',
    ctaCopy: 'Preview 12 destination wedding portrait directions free on WeddingHelper—no subscription required.',
  },
  {
    slug: 'tuscany-villa-wedding-photo-guide',
    category: 'TUSCANY · VILLA PORTRAITS',
    seoTitle: 'Tuscany Villa Wedding Photography Guide (2026): Golden Hour & Budgets | WeddingHelper',
    seoDescription:
      'Plan timeless Val d’Orcia and Chianti wedding portraits—comparing cypress-lined villa access, sunset light windows, travel fees, and wardrobe drape.',
    h1: 'Tuscany Villa Wedding Photography: Light, Estates & Planning',
    lead: 'Rolling cypress hills and sun-warmed stone courtyards turn Tuscany into one of Europe’s calmest portrait backdrops. Plan lighting windows and venue permits early so shoot day feels unhurried.',
    checklistHeading: 'Four Details to Lock Before Booking Tuscany',
    checklist: [
      { title: 'Private Estate Shoot Permits', detail: 'Confirm whether your villa rental includes exterior courtyard rights or charges a separate commercial photography fee.' },
      { title: 'Late-Afternoon Cypress Light', detail: 'Summer midday glare flattens hillside texture—schedule portraits 75–90 minutes before sunset for golden warmth.' },
      { title: 'Gravel-Friendly Footwear Plan', detail: 'Stone terraces and country lanes punish stiletto heels; bring sleek block heels or swap into flats between stops.' },
      { title: 'Realistic Travel & Lodging Buffer', detail: 'Factor photographer car transfers between hill towns so golden hour never disappears in rural traffic.' },
    ],
    faq: [
      { q: 'What month offers the softest Tuscany wedding light?', a: 'May–June and September–October deliver mild temperatures, green-to-gold hills, and relaxed villa availability.' },
      { q: 'How should I map total photography spend?', a: 'Run venue, photo, and travel line items through WeddingHelper’s free Budget Calculator.' },
    ],
    ctaHeadline: 'Estimate Your Tuscany Wedding Budget Free',
    ctaCopy: 'Compare destination photo allocations and preview editorial concepts zero-login on WeddingHelper.',
  },
  {
    slug: 'seoul-hanok-prewedding-photo-guide',
    category: 'SEOUL · HANOK PRE-WEDDING',
    seoTitle: 'Seoul Hanok Pre-Wedding Photography Guide (2026): Timing & Etiquette | WeddingHelper',
    seoDescription:
      'Capture serene Korean courtyard architecture and soft dawn light in Seoul’s historic hanok districts—without weekend crowds or rushed permits.',
    h1: 'Seoul Hanok Pre-Wedding Photography: Calm Courtyards & Timing',
    lead: 'Curved clay rooflines, pale pine beams, and quiet morning stone alleys make Seoul’s hanok neighborhoods unmistakable. Quiet early timing and respectful etiquette guarantee luminous frames.',
    checklistHeading: 'Four Seoul Hanok Portrait Essentials',
    checklist: [
      { title: 'Sunrise Start Beats Crowds Completely', detail: 'Arriving within thirty minutes of dawn opens empty alleys before daytime cafés and tour groups fill the lane.' },
      { title: 'Private Hanok Rental vs. Public Street', detail: 'Residential lanes require quiet voices; booking a private courtyard house unlocks calm seating, changing rooms, and styling.' },
      { title: 'Balance Minimalist Dress Lines', detail: 'Clean silk, satin, or modern monochrome hanbok complements intricate wooden latticework far better than heavy sequins.' },
      { title: 'Plan a Nearby Rain Backup Studio', detail: 'Reserve a daylight architectural studio indoors during July monsoon weeks so you stay calm regardless of weather.' },
    ],
    faq: [
      { q: 'Do public hanok alleys require silence?', a: 'Yes—Bukchon and residential streets enforce quiet visiting hours; respect residents and keep tripods compact.' },
      { q: 'Can I plan a Seoul pre-wedding budget online?', a: 'Yes—use WeddingHelper’s free Budget Calculator to compare photo, hair, and rental allocations.' },
    ],
    ctaHeadline: 'Plan Your Seoul Portrait Budget Free',
    ctaCopy: 'Map photography, attire, and backup studio costs with zero login on WeddingHelper.',
  },
  {
    slug: 'provence-chateau-wedding-photo-guide',
    category: 'PROVENCE · CHATEAU EDITORIAL',
    seoTitle: 'Provence Chateau Wedding Photo Guide (2026): Light, Linen & Timing | WeddingHelper',
    seoDescription:
      'Plan effortless editorial wedding portraits across Provence stone chateaux—covering lavender timing, Mistral wind backups, and clean budget splits.',
    h1: 'Provence Chateau Wedding Photography: Quiet Stone & Summer Light',
    lead: 'Sun-bleached limestone facades, olive groves, and linen table settings give Provence an airy editorial rhythm. Plan around wind patterns and peak heat for relaxed, natural frames.',
    checklistHeading: 'Four Provence Shoot Planning Checks',
    checklist: [
      { title: 'Check Peak Lavender Windows Carefully', detail: 'Fields bloom roughly late June through mid-July depending on rainfall; verify local harvest dates before booking.' },
      { title: 'Prepare Hair & Veil for Mistral Breeze', detail: 'Open hillsides catch gusts quickly—low chignons and weighted silk veils hold shape far cleaner than loose curls.' },
      { title: 'Shaded Courtyard First Looks', detail: 'Keep early-afternoon portraits beneath plane trees or limestone arcades until harsh overhead sun softens.' },
      { title: 'All-In Vendor Travel Transparency', detail: 'Clarify TGV train, rental car, and rural lodging inclusions in writing before signing photography agreements.' },
    ],
    faq: [
      { q: 'Is Provence beautiful even without lavender fields?', a: 'Absolutely—olive groves, vineyards, and pale limestone courtyards stay timeless from April through October.' },
      { q: 'Where can I preview budget splits free?', a: 'Launch WeddingHelper’s free zero-login Budget Calculator to estimate photo, floral, and venue shares.' },
    ],
    ctaHeadline: 'Calculate Your Provence Budget Free',
    ctaCopy: 'Balance venue, photography, and travel costs effortlessly inside WeddingHelper’s free calculator.',
  },
  {
    slug: 'small-intimate-wedding-budget-breakdown',
    category: 'BUDGETING · INTIMATE WEDDING',
    seoTitle: 'Small Intimate Wedding Budget Breakdown (2026): 20–40 Guests Guide | WeddingHelper',
    seoDescription:
      'Allocate your 20-to-40-guest wedding budget wisely—prioritizing photography, dining atmosphere, attire, and contingency buffers over guest-count bloat.',
    h1: 'Small Intimate Wedding Budget Breakdown: Spend Where Memories Last',
    lead: 'Shrinking the guest list frees you to elevate dining quality, floral restraint, and timeless photography without sacrificing calm. Start with clear percentages before booking vendors.',
    checklistHeading: 'Four Smart Intimate-Wedding Budget Rules',
    checklist: [
      { title: 'Protect 15–20% for Photography & Video', detail: 'After the dinner ends, photographs become the single permanent heirloom of the entire day.' },
      { title: 'Lead With Dining & Atmosphere', detail: 'With 20–40 guests, one candlelit long table and exceptional seasonal food feel richer than huge ballroom staging.' },
      { title: 'Keep a 10% Quiet Contingency Line', detail: 'Unexpected weather tents, overtime hours, and currency swings never derail a celebration when buffered up front.' },
      { title: 'Cut Unused Décor Multipliers', detail: 'Skip oversized floral arches that stay visible for twenty minutes and repurpose ceremony arrangements onto dinner tables.' },
    ],
    faq: [
      { q: 'How much can downsizing from 100 to 30 guests save?', a: 'Catering, rentals, stationery, and bar tabs typically shrink proportionally while allowing higher quality per guest.' },
      { q: 'Can I customize my exact percentage breakdown?', a: 'Yes—open WeddingHelper’s free interactive Budget Calculator with zero login.' },
    ],
    ctaHeadline: 'Run Your Custom Budget Breakdown Free',
    ctaCopy: 'Adjust guest count, destination tier, and line-item priorities instantly on WeddingHelper.',
  },
];

export function getWeddingGuide(slug: string): WeddingGuide | undefined {
  return WEDDINGHELPER_GUIDES.find((g) => g.slug === slug);
}
