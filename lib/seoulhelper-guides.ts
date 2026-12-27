export interface SeoulGuideChecklistItem {
  title: string;
  detail: string;
}

export interface SeoulGuideFaq {
  q: string;
  a: string;
}

export interface SeoulGuide {
  slug: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  checklistHeading: string;
  checklist: SeoulGuideChecklistItem[];
  faq: SeoulGuideFaq[];
  ctaHeadline: string;
  ctaCopy: string;
}

export const SEOULHELPER_GUIDES: SeoulGuide[] = [
  {
    slug: 'hannam-dong-walking-route-2026',
    category: 'HANNAM-DONG · WALKING ROUTE',
    seoTitle: 'Hannam-dong Quiet Luxury Walking Route & Budget (2026) | SeoulHelper',
    seoDescription:
      'One-day Hannam-dong itinerary starting at Hangangjin Station Exit 3: museum architecture, independent fashion ateliers, fragrance shops, and tea views.',
    h1: 'Hannam-dong Quiet Luxury Walking Route (Half-Day Guide)',
    lead: 'Hannam-dong trades neon billboards for red-brick hillside alleys, curated fashion showrooms, and peaceful tea rooms. Follow this calm loop on foot from Hangangjin Station.',
    checklistHeading: 'Four Stops Along the Walk',
    checklist: [
      {
        title: 'Start at Hangangjin Station (Exit 3)',
        detail: 'Walk straight uphill toward the museum avenue around 10:00 AM before afternoon foot traffic peaks.',
      },
      {
        title: 'Museum & architecture stop',
        detail: 'Pre-book timed museum admission online whenever traveling on weekends to avoid sold-out slots.',
      },
      {
        title: 'Independent fashion & fragrance lanes',
        detail: 'Duck into side alleys for Korean knitwear ateliers, leather studios, and niche perfume boutiques. Always carry your passport for tax-free checkout.',
      },
      {
        title: 'Late-afternoon tea & Namsan view',
        detail: 'Wrap up at an upper-floor tea room facing Namsan Mountain as golden-hour light warms the red-brick rooftops.',
      },
    ],
    faq: [
      {
        q: 'How much time do I need for Hannam-dong?',
        a: 'Plan 4 to 5 comfortable hours including a museum visit, relaxed boutique browsing, lunch, and afternoon tea.',
      },
      {
        q: 'Is Hannam-dong hilly?',
        a: 'Yes—several side lanes climb gently, so supportive walking shoes make the route much more enjoyable.',
      },
    ],
    ctaHeadline: 'Plan Your Full Seoul Route & Tax Refund Free',
    ctaCopy: 'Use SeoulHelper to map neighborhood routes, check instant tax refund math, and compare K-beauty prices with zero login.',
  },
  {
    slug: 'bukchon-samcheong-hanok-walk',
    category: 'BUKCHON · HERITAGE ROUTE',
    seoTitle: 'Bukchon & Samcheong-dong Hanok Morning Walk Guide | SeoulHelper',
    seoDescription:
      'Visit Bukchon Hanok Village respectfully with quiet visiting hours, Samcheong-dong craft galleries, traditional teahouses, and nearby subway access.',
    h1: 'Bukchon & Samcheong-dong Hanok Morning Walk Guide',
    lead: 'Traditional tiled eaves meet quiet contemporary galleries between Gyeongbokgung and Changdeokgung. Arrive gently on foot to experience Seoul’s calmest historic corridor.',
    checklistHeading: 'Four Respectful Walk Tips',
    checklist: [
      {
        title: 'Respect residential quiet hours',
        detail: 'Bukchon is a lived-in neighborhood—follow posted visitor hours, keep voices soft, and check restricted alley signage on-site.',
      },
      {
        title: 'Loop down into Samcheong-dong',
        detail: 'Stroll south along Samcheong-ro for ceramic studios, stationery shops, and calm courtyard cafés.',
      },
      {
        title: 'Traditional tea break',
        detail: 'Try roasted barley, omija, or jujube tea inside a renovated wooden hanok overlooking a small stone garden.',
      },
      {
        title: 'Easy subway transit',
        detail: 'Use Anguk Station (Line 3) as your starting hub; pair with a late-afternoon walk beside Gyeongbokgung stone walls.',
      },
    ],
    faq: [
      {
        q: 'When is the quietest time to visit Samcheong-dong?',
        a: 'Weekday mornings around 10:00–11:30 AM offer clean daylight, softer crowds, and immediate café seating.',
      },
      {
        q: 'Can I walk from Bukchon to Insadong?',
        a: 'Yes—it is an easy 15-minute flat walk south from Anguk Station.',
      },
    ],
    ctaHeadline: 'Build a Stress-Free Seoul Itinerary',
    ctaCopy: 'Open SeoulHelper for curated walking routes, airport transfers, and real-time travel tools.',
  },
  {
    slug: 'cheongdam-kbeauty-shopping-guide',
    category: 'CHEONGDAM · BEAUTY & WELLNESS',
    seoTitle: 'Cheongdam & Apgujeong K-Beauty Shopping Guide (2026) | SeoulHelper',
    seoDescription:
      'Navigate Apgujeong Rodeo and Cheongdam-dong cleanly: flagship skincare counters, head spa bookings, tax refund thresholds, and transit tips.',
    h1: 'Cheongdam & Apgujeong K-Beauty and Wellness Guide',
    lead: 'Beyond crowded Myeongdong storefronts, Apgujeong Rodeo and Cheongdam offer unhurried skincare flagships, private scalp spas, and minimalist design cafés.',
    checklistHeading: 'Four Essentials Before You Go',
    checklist: [
      {
        title: 'Reserve wellness & head spas early',
        detail: 'Popular English-friendly scalp clinics and skin studios fill up 2–4 weeks ahead during peak spring and autumn travel.',
      },
      {
        title: 'Carry your physical passport',
        detail: 'Instant tax refund checkout at flagship counters requires an original passport for eligible purchases.',
      },
      {
        title: 'Compare global prices first',
        detail: 'Check exact KRW vs. USD pricing on BeautyHelper before stuffing heavy serum bottles into checked luggage.',
      },
      {
        title: 'Apgujeong Rodeo Station access',
        detail: 'Exit 5 puts you within a short flat walk of major fashion and beauty flagships.',
      },
    ],
    faq: [
      {
        q: 'Are flagship prices in Cheongdam higher than Olive Young?',
        a: 'Base retail prices are set by each brand, though flagship stores often offer exclusive gift-with-purchase sets or personalization.',
      },
      {
        q: 'Do luxury boutiques accept international credit cards?',
        a: 'Yes—Visa, Mastercard, and American Express are widely accepted across Cheongdam and Apgujeong.',
      },
    ],
    ctaHeadline: 'Check Instant K-Beauty Prices Before Buying',
    ctaCopy: 'Compare Olive Young, Sephora, and US retailers inside BeautyHelper—linked directly from SeoulHelper.',
  },
  {
    slug: 'ikseon-euljiro-evening-guide',
    category: 'IKSEON & EULJIRO · EVENING',
    seoTitle: 'Ikseon-dong & Euljiro Evening Cafe & Dining Guide | SeoulHelper',
    seoDescription:
      'Explore Seoul’s charming Ikseon-dong hanok lanes at dusk, then stroll to Euljiro’s hidden espresso bars and vintage-modern restaurants.',
    h1: 'Ikseon-dong and Euljiro Evening Alley Guide',
    lead: 'As dusk settles, Ikseon-dong’s narrow wooden alleys glow warmly while nearby Euljiro opens tucked-away upstairs cafés and bistro rooms above historic print shops.',
    checklistHeading: 'Four Smart Evening Tips',
    checklist: [
      {
        title: 'Arrive before 18:00 for Ikseon-dong',
        detail: 'Peak dinner queues form fast on Friday and Saturday nights; arriving right before sunset yields smoother seating.',
      },
      {
        title: 'Walk 12 minutes south to Euljiro',
        detail: 'Follow Jongno 3-ga south into Euljiro’s side streets for creative espresso bars and warm evening dining.',
      },
      {
        title: 'Look up for hidden entrances',
        detail: 'Many beloved Euljiro spots occupy second- or third-floor walkups with minimal street-level signage.',
      },
      {
        title: 'Last subway timing',
        detail: 'Check Naver Map before 23:00 so you never miss the final Line 2, 3, or 5 transfer back to your hotel.',
      },
    ],
    faq: [
      {
        q: 'Is Google Maps accurate in Euljiro alleys?',
        a: 'Naver Map and KakaoMap provide far cleaner walking directions and exact building entrances across Seoul.',
      },
      {
        q: 'Do small cafés take cash only?',
        a: 'Almost all Seoul cafés and restaurants accept cards; carrying a small amount of cash is only helpful for traditional street markets.',
      },
    ],
    ctaHeadline: 'Navigate Seoul Neighborhoods Like a Local',
    ctaCopy: 'Explore free neighborhood maps, tax refund calculators, and packing checklists inside SeoulHelper.',
  },
  {
    slug: 'seoul-four-seasons-packing-guide',
    category: 'PLANNING · SEASONS',
    seoTitle: 'What to Pack for Seoul by Season (Spring to Winter) | SeoulHelper',
    seoDescription:
      'Season-by-season Seoul packing checklist covering winter windchill, spring cherry blossoms, summer monsoon humidity, and crisp autumn layering.',
    h1: 'Seoul Four-Season Packing Guide: What to Bring Year-Round',
    lead: 'Seoul experiences true four-season swings—from sub-zero January winds to humid July monsoon rains. Pack smarter layers so you stay comfortable on long walking days.',
    checklistHeading: 'Four Seasonal Rules',
    checklist: [
      {
        title: 'Winter (Dec–Feb): windproof outer layer',
        detail: 'Temperatures regularly dip below freezing. Pack thermal base layers, a down coat, warm gloves, and moisturizing skincare for dry indoor heating.',
      },
      {
        title: 'Spring (Mar–May): light trench & layers',
        detail: 'Sunny afternoons feel mild, but evenings drop quickly. A breathable trench plus knit layer handles swings effortlessly.',
      },
      {
        title: 'Summer (Jun–Aug): linen & compact umbrella',
        detail: 'Expect warmth and intermittent monsoon showers. Choose quick-dry breathable fabrics and non-slip walking sandals or sneakers.',
      },
      {
        title: 'Autumn (Sep–Nov): prime walking weather',
        detail: 'Clear blue skies and crisp temperatures make autumn ideal—bring suede loafers, mid-weight knits, and a light scarf.',
      },
    ],
    faq: [
      {
        q: 'What plug adapter do I need for South Korea?',
        a: 'South Korea uses Type C / Type F two-round-pin outlets at 220V, 60Hz.',
      },
      {
        q: 'Should I buy bulky winter clothes in Seoul instead?',
        a: 'Seongsu, Hannam, and major department stores stock excellent coats—pack essentials and save luggage room if you plan to shop.',
      },
    ],
    ctaHeadline: 'Open the Complete Seoul Trip Prep Toolkit',
    ctaCopy: 'Check airport train timings, tax refund math, and curated 5-star hotel guides free on SeoulHelper.',
  },
  {
    slug: 'seoul-subway-tmoney-airport-tips',
    category: 'TRANSIT · T-MONEY & AREX',
    seoTitle: 'Seoul Subway, T-Money & AREX Airport Train Quick Guide | SeoulHelper',
    seoDescription:
      'Master Seoul transit in five minutes: where to buy and top up T-money cards, AREX Express vs All-Stop trains, and using Naver Map cleanly.',
    h1: 'Seoul Subway, T-Money, and AREX Airport Train Quick Guide',
    lead: 'Seoul’s metro is punctual, clean, and inexpensive once you carry a T-money card and switch from Google Maps to Naver Map.',
    checklistHeading: 'Four First-Hour Transit Tips',
    checklist: [
      {
        title: 'Buy T-money at any convenience store',
        detail: 'Pick up and reload cards with KRW cash at CU, GS25, or 7-Eleven right inside Incheon Airport arrivals.',
      },
      {
        title: 'AREX Express vs. All-Stop',
        detail: 'AREX Express reaches Seoul Station nonstop in ~43 minutes; All-Stop connects directly to Hongik Univ. and Gongdeok.',
      },
      {
        title: 'Use Naver Map for exits',
        detail: 'Subway stations have 10+ exits—always check the exact exit number and car door recommendation before stepping off.',
      },
      {
        title: 'Check bus-subway transfers',
        detail: 'Tap out every time you exit so automatic discounted transfers apply within 30 minutes across buses and metro lines.',
      },
    ],
    faq: [
      {
        q: 'Can I reload a T-money card with a foreign credit card?',
        a: 'Standard kiosk reloads generally require KRW cash, so withdrawing a small amount at an airport ATM saves time.',
      },
      {
        q: 'Are airport limousine buses good with large luggage?',
        a: 'Yes—if your hotel sits near a limousine bus stop in Gangnam, Myeongdong, or Jongno, direct curbside luggage loading is very convenient.',
      },
    ],
    ctaHeadline: 'Plan Every Seoul Transfer Without Guesswork',
    ctaCopy: 'Use SeoulHelper’s free guides, Tax Free calculator, and neighborhood itineraries anytime.',
  },
];

export function getSeoulGuide(slug: string): SeoulGuide | undefined {
  return SEOULHELPER_GUIDES.find((g) => g.slug === slug);
}
