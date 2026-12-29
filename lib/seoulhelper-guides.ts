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
  {
    slug: 'itaewon-haebangchon-cafe-walk',
    category: 'HAEBANGCHON · HILLSIDE VIEWS',
    seoTitle: 'Itaewon & Haebangchon Hillside Café & Sunset Walk Guide | SeoulHelper',
    seoDescription:
      'Explore Namsan foothills through Haebangchon and Gyeongnidan-gil: rooftop coffee views, indie vinyl bars, bakery lanes, and easy transit exits.',
    h1: 'Itaewon & Haebangchon Hillside Café and Sunset Walk Guide',
    lead: 'Perched just below Namsan Mountain, Haebangchon pairs relaxed creative energy with sweeping skyline views far removed from Seoul’s glass business towers.',
    checklistHeading: 'Four Hillside Route Highlights',
    checklist: [
      { title: 'Start at Noksapyeong Station (Exit 2)', detail: 'Walk uphill toward Sinheung Market or hop on the small green village bus (Yongsan 02) to skip the steepest climb.' },
      { title: 'Midday coffee overlooking Namsan', detail: 'Upper-floor espresso bars open clearest sightlines between 13:00 and 16:00 before dusk crowds arrive.' },
      { title: 'Browse indie bookshops & vinyl cafés', detail: 'Side alleys hide thoughtful print studios, ceramic shops, and mellow listening rooms.' },
      { title: 'Finish at sunset terrace dinner', detail: 'Check weekday hours in advance, as several small hillside bakeries close on Mondays or Tuesdays.' },
    ],
    faq: [
      { q: 'Is Haebangchon walkable with a stroller or heavy bags?', a: 'The lanes are steep with stairs—store luggage at your hotel or subway locker and wear cushioned sneakers.' },
      { q: 'How long does the loop take?', a: 'Plan three relaxed hours including coffee, browsing, and sunset dinner.' },
    ],
    ctaHeadline: 'Build Your Complete Seoul Walking Route',
    ctaCopy: 'Use SeoulHelper’s free 3-day and 5-day itinerary generator with Tax Refund math.',
  },
  {
    slug: 'gangnam-coex-garosugil-guide',
    category: 'GANGNAM · DESIGN & ARCHITECTURE',
    seoTitle: 'Gangnam, Garosu-gil & COEX One-Day Architecture & Shopping Guide | SeoulHelper',
    seoDescription:
      'Plan a clean south-of-the-river day covering Garosu-gil boutiques, Dosan Park cafés, Bongeunsa Temple, and Starfield COEX Library.',
    h1: 'Gangnam, Garosu-gil & COEX: Clean Modern Seoul Day Guide',
    lead: 'Combine tree-lined flagship streets, quiet courtyard coffee, a tranquil Buddhist temple, and Seoul’s iconic two-story library in one effortless Line 2/3 loop.',
    checklistHeading: 'Four Stops South of the River',
    checklist: [
      { title: 'Morning walk at Garosu-gil & Serosu-gil', detail: 'Start at Sinsa Station (Exit 8) and duck into quieter side streets for independent Korean fashion and bakeries.' },
      { title: 'Midday stop near Dosan Park', detail: 'Relax at minimalist design cafés and concept perfumeries shaded by park trees.' },
      { title: 'Bongeunsa Temple stillness', detail: 'Step directly across from COEX to enjoy cedar incense and peaceful stone courtyards.' },
      { title: 'Starfield COEX Library & indoor dining', detail: 'Arrive near 16:00 when soft sunlight illuminates the tall bookshelves—ideal on rainy or hot days.' },
    ],
    faq: [
      { q: 'Is COEX good for rainy days in Seoul?', a: 'Yes—subway stations, dining, galleries, and Starfield Library link entirely indoors.' },
      { q: 'Which subway exit serves Starfield Library?', a: 'Use Samseong Station (Line 2) Exits 5 or 6, or Bongeunsa Station (Line 9) Exit 7.' },
    ],
    ctaHeadline: 'Map Your Gangnam & Seoul Budget Free',
    ctaCopy: 'Calculate transit, dining, and instant VAT refunds inside SeoulHelper.',
  },
  {
    slug: 'hongdae-yeonnam-design-shopping',
    category: 'YEONNAM · INDIE DESIGN & PARKS',
    seoTitle: 'Hongdae & Yeonnam-dong Indie Design, Café & Park Guide | SeoulHelper',
    seoDescription:
      'Skip the loudest main strips and explore Yeonnam-dong’s calm Gyeongui Line Forest Park, indie stationery shops, and easy AREX airport access.',
    h1: 'Hongdae & Yeonnam-dong Indie Design and Forest Park Guide',
    lead: 'Just behind bustling Hongik Univ. Station, Yeonnam-dong slows down into brick cafés, small-batch stationery shops, and a tree-lined urban park trail.',
    checklistHeading: 'Four Relaxed Yeonnam Highlights',
    checklist: [
      { title: 'Exit 3 to Gyeongui Line Forest Park', detail: 'Follow the calm grassy rail-trail north to find bakeries, sunlit terraces, and local weekend strolls.' },
      { title: 'Stationery, stickers & gift boutiques', detail: 'Yeonnam excels at compact carry-on souvenirs, art postcards, and minimalist desk objects.' },
      { title: 'Late-morning brunch beat', detail: 'Most popular brunch cafés open between 10:30 and 11:30—arrive early to avoid tablet waitlists.' },
      { title: 'Direct AREX Airport departure', detail: 'Store suitcases in station lockers before your last shopping loop, then ride AREX straight to Incheon.' },
    ],
    faq: [
      { q: 'Is Yeonnam-dong suitable for older travelers or couples?', a: 'Yes—it feels much quieter and more design-forward than central Hongdae nightlife streets.' },
      { q: 'How long is the AREX train from Hongik Univ. to Incheon?', a: 'Roughly 45 to 50 minutes on the All-Stop line with zero transfers.' },
    ],
    ctaHeadline: 'Customize a 3-Day or 5-Day Seoul Plan',
    ctaCopy: 'Generate a balanced neighborhood itinerary free on SeoulHelper.',
  },
  {
    slug: 'gwangjang-tongin-traditional-markets',
    category: 'MARKETS · CLASSIC SEOUL EATS',
    seoTitle: 'Gwangjang & Tongin Traditional Market Food Guide (First-Timers) | SeoulHelper',
    seoDescription:
      'Taste classic Seoul street food confidently: mung bean pancakes, knife-cut noodles, Tongin coin lunchboxes, cash tips, and best arrival hours.',
    h1: 'Gwangjang & Tongin Traditional Markets: First-Timer Food Guide',
    lead: 'Traditional markets offer Seoul’s most memorable flavors when you arrive before peak dinner queues and know which classic stalls to try.',
    checklistHeading: 'Four Smart Market Tips',
    checklist: [
      { title: 'Go early (11:00–13:30) for calm seating', detail: 'Mid-morning delivers fresher batches, shorter lines, and clean counter seats.' },
      { title: 'Bring small KRW bills & coins', detail: 'While major vendors accept cards, small stalls and Tongin Market token counters prefer cash.' },
      { title: 'Must-try classics at Gwangjang', detail: 'Share crispy mung bean pancakes (bindaetteok), rolled drug kimbap (mayak gimbap), and hand-cut noodles (kalguksu).' },
      { title: 'Try Tongin’s brass-coin dosirak', detail: 'Pair a west-village palace morning with small customizable market portions near Gyeongbokgung.' },
    ],
    faq: [
      { q: 'Can you visit Gwangjang Market solo?', a: 'Yes—most noodle and pancake stalls feature casual shared bench seating welcoming solo diners.' },
      { q: 'What subway station is closest to Gwangjang Market?', a: 'Use Jongno 5-ga Station (Line 1) Exit 8 or Euljiro 4-ga Station (Line 2/5) Exit 4.' },
    ],
    ctaHeadline: 'Pair Markets With Walking Loops Free',
    ctaCopy: 'Combine heritage walks, markets, and transit stops using SeoulHelper’s itinerary builder.',
  },
  {
    slug: 'namsan-han-river-sunset-spots',
    category: 'SUNSET · SCENIC VIEWS',
    seoTitle: 'Best Sunset & Blue-Hour Views in Seoul: Han River & Namsan (2026) | SeoulHelper',
    seoDescription:
      'Time golden hour cleanly at Banpo Bridge, Ttukseom Park, Namsan North Loop, and Nodeul Island—with transit directions and weather tips.',
    h1: 'Seoul Sunset & Blue-Hour Guide: Han River Parks & Namsan Loops',
    lead: 'Seoul’s skyline comes alive in the thirty minutes after sunset when river reflections meet soft mountain silhouettes.',
    checklistHeading: 'Four Free Scenic Viewpoints',
    checklist: [
      { title: 'Nodeul Island lawn', detail: 'A wide, calm island platform facing both Yeouido towers and the river bridge span—reach it easily from Yongsan or Nodeul Station.' },
      { title: 'Ttukseom Hangang Park', detail: 'Pairs smoothly with an afternoon in Seongsu-dong—walk straight south from Seoul Forest at golden hour.' },
      { title: 'Banpo Moonlight Rainbow Bridge', detail: 'Seasonal evening fountain shows run roughly April through October; verify wind closures on site.' },
      { title: 'Namsan North Perimeter Trail', detail: 'Gentle paved woodland path beneath N Seoul Tower with uncrowded balcony frames over downtown.' },
    ],
    faq: [
      { q: 'What time is best to arrive for blue hour?', a: 'Arrive 35 minutes before posted sunset time so you catch warm sky color transitioning into bridge lights.' },
      { q: 'Is a picnic mat allowed at Han River parks?', a: 'Yes—convenience stores right beside major parks sell mats, hot water stations, and light snacks.' },
    ],
    ctaHeadline: 'Plan Seoul Golden-Hour Loops Free',
    ctaCopy: 'Open SeoulHelper for transit-verified neighborhoods, packing guides, and free route tools.',
  },
  {
    slug: 'seoul-korean-skincare-tax-free-checklist',
    category: 'SHOPPING · TAX FREE CHECKLIST',
    seoTitle: 'Seoul K-Beauty Tax-Free Shopping Checklist (2026): Thresholds & Carry-On Rules | SeoulHelper',
    seoDescription:
      'Avoid missed refunds and airport confiscation: passport timing, instant Tax Refund minimums, 100ml carry-on liquid limits, and global price checks.',
    h1: 'Seoul K-Beauty Tax-Free Shopping Checklist (2026)',
    lead: 'Three simple habits before you tap your card save real money and prevent stress at Incheon Airport security.',
    checklistHeading: 'Four Rules Before Checkout',
    checklist: [
      { title: 'Always carry your physical passport', detail: 'Photos of your passport generally do not qualify for instant tax deduction at Korean retail registers.' },
      { title: 'Know the instant deduction minimum', detail: 'Ask for “Immediate Tax Refund” at participating stores when eligible single-receipt totals meet current thresholds.' },
      { title: 'Watch the 100ml liquid carry-on cap', detail: 'Toners, cleansing oils, and large sunscreen tubes over 100ml must go inside checked baggage—do not lose them at security.' },
      { title: 'Compare Korean vs. US global prices first', detail: 'Some staples are noticeably cheaper in Seoul, while frequent online discounts make heavy refills smarter to order at home.' },
    ],
    faq: [
      { q: 'Can I open tax-free skincare products before leaving Korea?', a: 'Follow receipt instructions strictly—instant-refund items are commonly checked only in rare high-value cases, while sealed airport-refund bags must stay closed until inspection.' },
      { q: 'Where can I compare K-beauty prices before shopping?', a: 'Use BeautyHelper for live shade guidance and global retailer price comparisons before filling your luggage.' },
    ],
    ctaHeadline: 'Check Instant Refund Math Free',
    ctaCopy: 'Use SeoulHelper’s interactive calculator and BeautyHelper price comparisons with zero login.',
  },
  {
    slug: 'myeongdong-namsan-smart-route-2026',
    category: 'MYEONGDONG · SMART ROUTE',
    seoTitle: 'Myeongdong to Namsan Smart Walking Route (2026): Calm Stops & Tax Refund | SeoulHelper',
    seoDescription:
      'Skip the tourist rush with this structured Myeongdong-to-Namsan route covering quiet coffee stops, instant tax-refund skincare shopping, and sunset views.',
    h1: 'Myeongdong to Namsan Smart Route: Beat Crowds & Save Time',
    lead: 'Myeongdong gets chaotic after sunset, but morning pacing reveals calm architecture, fast passport tax refunds, and an effortless climb toward Namsan’s skyline.',
    checklistHeading: 'Four Smart Stops From Morning to Dusk',
    checklist: [
      { title: '10:00 · Myeongdong Cathedral Courtyard', detail: 'Start on the upper stone terrace before retail crowds build—quiet brick architecture and clear morning light.' },
      { title: '11:00 · Consolidate Tax-Free Skincare', detail: 'Bring your physical passport and bundle purchases on one receipt to trigger instant refund brackets cleanly.' },
      { title: '14:00 · Calm Bakery & Espresso Break', detail: 'Step one block south toward Euljiro or Hoehyeon side alleys for spacious seating and slower service.' },
      { title: '16:45 · Namsan Cable Car & Sunset Deck', detail: 'Time your ascent 45 minutes before dusk to watch city lights switch on across both northern peaks and the Han River.' },
    ],
    faq: [
      { q: 'What is the best time to shop skincare in Myeongdong?', a: 'Weekday mornings between 10:30 and 12:30 offer full shelf stock and shorter tax-refund queues.' },
      { q: 'Can I plan this route alongside other districts?', a: 'Yes—open SeoulHelper’s free Itinerary Builder to combine Myeongdong, Bukchon, and Hannam smoothly.' },
    ],
    ctaHeadline: 'Build Your Custom Seoul Route Free',
    ctaCopy: 'Assemble neighborhood stops, transit timing, and daily budget inside SeoulHelper’s zero-login Itinerary Builder.',
  },
  {
    slug: 'seoul-rainy-day-luxury-indoor-guide',
    category: 'WEATHER PLAN · INDOOR SEOUL',
    seoTitle: 'Seoul Rainy Day Luxury Indoor Guide (2026): Museums, Tea & Connected Malls | SeoulHelper',
    seoDescription:
      'Turn a rainy Seoul forecast into your calmest day with underground subway-linked galleries, refined teahouses, spas, and curated shopping.',
    h1: 'Seoul Rainy Day Luxury Indoor Guide: Dry, Calm & Architectural',
    lead: 'Seoul’s subway system connects directly into museum corridors, flagship bookstores, and luxury retail basements—meaning rain never needs to interrupt your itinerary.',
    checklistHeading: 'Four Zero-Umbrella Indoor Experiences',
    checklist: [
      { title: 'Direct-Access Contemporary Art', detail: 'Schedule modern art museums and design galleries on wet mornings when natural courtyard light turns soft and moody.' },
      { title: 'Starfield Library & Coex Concourse', detail: 'Walk kilometers underground between specialty cafés, lifestyle shops, and architectural reading halls.' },
      { title: 'Korean Heritage Tea Rooms', detail: 'Spend 90 unhurried minutes over warm omija or aged green tea watching rain fall past timber windows.' },
      { title: 'Private Jjimjilbang & Scalp Spa', detail: 'Book a quiet daytime scalp treatment or private sauna suite to turn damp weather into pure restoration.' },
    ],
    faq: [
      { q: 'Do I need taxi apps when it rains in Seoul?', a: 'Taxis surge during downpours—rely on subway lines with direct mall exits and pack a compact folding umbrella.' },
      { q: 'How can I swap outdoor days quickly?', a: 'Use SeoulHelper’s free Itinerary Builder to reorder districts and keep walking time minimal.' },
    ],
    ctaHeadline: 'Build a Weather-Proof Seoul Plan',
    ctaCopy: 'Drag together indoor museums, tea stops, and transit buffers free on SeoulHelper.',
  },
  {
    slug: 'seoul-family-stroller-friendly-route',
    category: 'FAMILY TRAVEL · STEP-FREE SEOUL',
    seoTitle: 'Seoul Family & Stroller-Friendly Route (2026): Elevators, Parks & Easy Stops | SeoulHelper',
    seoDescription:
      'Navigate Seoul comfortably with strollers or multi-generational travelers using elevator-mapped districts, wide riverfront paths, and spacious cafés.',
    h1: 'Seoul Family & Stroller-Friendly Route: Wide Paths & Elevator Access',
    lead: 'Hillside neighborhoods look charming on maps, but smooth step-free planning transforms family days in Seoul. Anchor each half-day around parks, flat boulevards, and nursing-room access.',
    checklistHeading: 'Four Easy Step-Free Planning Rules',
    checklist: [
      { title: 'Favor Flat Riverfront & Forest Parks', detail: 'Seoul Forest, Olympic Park, and Yeouido Han River paths provide wide paved loops with shaded benches and restrooms.' },
      { title: 'Map Subway Elevator Exits First', detail: 'Confirm elevator exit numbers inside Naver Map before heading down—switching sides underground can add ten extra minutes.' },
      { title: 'Choose Department Store Nursing Rooms', detail: 'Major department stores maintain spotless family lounges, heated wipes, and spacious stroller parking near food halls.' },
      { title: 'Keep Daily Transfers Under Three', detail: 'One neighborhood in the morning plus one nearby dining anchor in the afternoon keeps energy high for every age.' },
    ],
    faq: [
      { q: 'Are Seoul buses stroller-friendly?', a: 'Low-floor buses exist, but subways and mid-size taxis are generally smoother when rolling a full-size stroller.' },
      { q: 'Can I preview a low-walk pace before flying?', a: 'Yes—test half-day loops inside SeoulHelper’s free Itinerary Builder.' },
    ],
    ctaHeadline: 'Plan a Low-Stress Family Seoul Day',
    ctaCopy: 'Compare district pacing, transit times, and estimated daily budgets free on SeoulHelper.',
  },
  {
    slug: 'seoul-3-day-first-timer-quiet-itinerary',
    category: '3-DAY ITINERARY · FIRST VISIT',
    seoTitle: 'Seoul 3-Day Quiet Luxury Itinerary for First-Timers (2026) | SeoulHelper',
    seoDescription:
      'A balanced 3-day Seoul blueprint pairing royal palaces, Seongsu design studios, Hannam boutiques, and tax-free skincare without frantic rushing.',
    h1: 'Seoul 3-Day Quiet Luxury Itinerary: Balanced First-Timer Blueprint',
    lead: 'Three thoughtful days beat ten rushed checklists. This sequence groups neighboring districts on foot so you experience heritage, craft, dining, and calm skyline light.',
    checklistHeading: 'Day-by-Day Neighborhood Pairing',
    checklist: [
      { title: 'Day 1 · Royal Palaces & Bukchon Morning', detail: 'Start early at Gyeongbokgung, cross Samcheong-dong art galleries, and linger over hanok tea before dusk.' },
      { title: 'Day 2 · Seongsu Craft & Han River Sunset', detail: 'Explore converted brick factories, Korean fragrance ateliers, and coffee roasters before sunset by Seoul Forest.' },
      { title: 'Day 3 · Hannam Hills & Tax-Free Essentials', detail: 'Pair morning museum architecture and boutiques in Hannam with consolidated instant tax-refund skincare shopping.' },
      { title: 'Transit & Budget Buffer', detail: 'Load a T-money transit card at arrival and budget 30 minutes of cushion between dinner reservations and subway lines.' },
    ],
    faq: [
      { q: 'Is three days enough for a first visit to Seoul?', a: 'Yes for core highlights—group sites geographically so you spend hours enjoying cafés instead of underground transfers.' },
      { q: 'Where can I customize this 3-day schedule?', a: 'Open SeoulHelper’s free Itinerary Builder to tailor stops, pace, and budget estimate in seconds.' },
    ],
    ctaHeadline: 'Customize This 3-Day Seoul Blueprint',
    ctaCopy: 'Adjust neighborhoods, travel style, and sample KRW budget free with zero login on SeoulHelper.',
  },
];

export function getSeoulGuide(slug: string): SeoulGuide | undefined {
  return SEOULHELPER_GUIDES.find((g) => g.slug === slug);
}
