export interface StylingGuidePoint {
  title: string;
  detail: string;
}

export interface StylingGuideFaq {
  q: string;
  a: string;
}

export interface StylingGuide {
  slug: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  pointsHeading: string;
  points: StylingGuidePoint[];
  faq: StylingGuideFaq[];
  ctaHeadline: string;
  ctaCopy: string;
}

export const STYLINGHELPER_GUIDES: StylingGuide[] = [
  {
    slug: 'quiet-luxury-capsule-wardrobe-2026',
    category: 'CAPSULE WARDROBE · 2026 GUIDE',
    seoTitle: 'Quiet Luxury Capsule Wardrobe (2026): 3 Anchor Pieces That Carry Every Look | StylingHelper',
    seoDescription:
      'Build a wearable quiet luxury capsule wardrobe in 2026 without impulse buys. Focus on 3 anchor pieces—outerwear, bag, and shoes—matched in full head-to-toe lookbooks.',
    h1: 'Quiet Luxury Capsule Wardrobe: Build Around Three Anchor Pieces',
    lead: 'Most capsule wardrobes fail because shoppers buy isolated basics without seeing how proportions and textures work together. Start with complete head-to-toe looks anchored by outerwear, a structured bag, and everyday shoes.',
    pointsHeading: 'Four Principles for a Wearable 2026 Capsule',
    points: [
      {
        title: 'Lead With Tailored Outerwear',
        detail:
          'A structured wool coat, crisp trench, or double-breasted blazer sets the silhouette of the entire outfit. Invest in clean shoulder seams and breathable natural fibers first.',
      },
      {
        title: 'Choose One Architectural Everyday Bag',
        detail:
          'Grain leather or suede in espresso, black, or taupe elevates simple knitwear and denim immediately—without relying on oversized logos.',
      },
      {
        title: 'Ground Every Look With All-Day Footwear',
        detail:
          'Prioritize comfortable loafers, sleek ankle boots, or low-profile sneakers with cushioned soles so your favorite outfits actually leave the closet on busy weekdays.',
      },
      {
        title: 'Verify Real Stock Before Falling in Love',
        detail:
          'Avoid dead Pinterest pins and lookalike swaps. Preview full looks paired with curated US retailer links and check current stock before adding anything to cart.',
      },
    ],
    faq: [
      {
        q: 'How many pieces do I need for a functional quiet luxury capsule?',
        a: 'Start with 3 high-impact anchor categories (outerwear, bag, shoes) and pair them with 8 to 12 clean neutral tops and trousers you already wear weekly.',
      },
      {
        q: 'Does quiet luxury have to be all beige?',
        a: 'No. Deep espresso, slate navy, charcoal, ivory, and muted burgundy deliver the same understated polish while matching your personal color undertone.',
      },
      {
        q: 'Can I browse StylingHelper lookbooks for free?',
        a: 'Yes. Browsing all curated full-outfit lookbooks and opening curated retailer links is 100% free. Optional Pro ($19 every 30 days, cancel anytime) unlocks personal photo try-on.',
      },
    ],
    ctaHeadline: 'Browse Complete Curated Lookbooks Free',
    ctaCopy:
      'See how tailored outerwear, structured bags, and footwear work together head-to-toe before you buy—with curated retail links.',
  },
  {
    slug: 'three-anchor-pieces-outfit-formula',
    category: 'OUTFIT FORMULA · PROPORTIONS',
    seoTitle: 'The 3-Anchor Outfit Formula: Outerwear, Bag & Shoes Explained | StylingHelper',
    seoDescription:
      'Why 80% of an outfit’s visual polish comes from just 3 anchor pieces—outerwear, bag, and shoes—and how to pair them effortlessly.',
    h1: 'The 3-Anchor Outfit Formula: Why Outerwear, Bag & Shoes Do the Heavy Lifting',
    lead: 'When an outfit feels effortless, it is rarely because of seven complicated layers. Almost every polished everyday look is carried by three anchor pieces balanced over clean basics.',
    pointsHeading: 'How to Apply the 3-Anchor Formula',
    points: [
      {
        title: 'Anchor 1: Outerwear Defines Proportion',
        detail:
          'Balance wide-leg trousers with cropped or belted jackets, and pair slim denim with relaxed wool coats to keep your silhouette intentional.',
      },
      {
        title: 'Anchor 2: Bag Ties Color & Texture Together',
        detail:
          'Use leather, suede, or woven texture to echo either your coat hardware or shoe tone so the outfit reads cohesive at a glance.',
      },
      {
        title: 'Anchor 3: Shoes Set the Formality Dial',
        detail:
          'Swapping clean leather sneakers for pointed slingbacks or structured loafers transforms the exact same base outfit from errands to dinner.',
      },
      {
        title: 'Keep Base Layers Simple & Repeatable',
        detail:
          'Fine-gauge knits, crisp cotton tees, and tailored trousers become an effortless canvas once your three anchor pieces are dialed in.',
      },
    ],
    faq: [
      {
        q: 'Why focus on 3 anchor pieces instead of buying full 7-item outfits?',
        a: 'Concentrating budget and attention on outerwear, bag, and shoes eliminates decision fatigue and cuts down on unworn statement tops that have nothing to pair with.',
      },
      {
        q: 'Should my bag and shoes match exactly?',
        a: 'They do not need to be identical—staying within the same warm or cool undertone family (e.g., chocolate suede bag + espresso loafers) looks more modern than rigid matching.',
      },
      {
        q: 'How does StylingHelper use the 3-anchor approach?',
        a: 'Every StylingHelper lookbook pairs visible anchor items with curated retailer links so you can inspect pricing and sizing directly on retailer sites.',
      },
    ],
    ctaHeadline: 'See the 3-Anchor Formula in Action',
    ctaCopy:
      'Explore curated head-to-toe lookbooks on StylingHelper for free and click any anchor piece to check retail availability.',
  },
  {
    slug: 'work-to-dinner-minimalist-outfits',
    category: 'WORKWEAR · MINIMALIST STYLING',
    seoTitle: 'Work-to-Dinner Minimalist Outfits: 4 Effortless Styling Rules | StylingHelper',
    seoDescription:
      'Transition seamlessly from desk to dinner with minimalist outfit formulas built around tailored layers, comfortable footwear, and versatile bags.',
    h1: 'Work-to-Dinner Minimalist Outfits: Effortless Day-to-Night Formulas',
    lead: 'You do not need a second wardrobe in your tote to look polished after 6 PM. A few intentional proportion and texture choices carry one clean outfit straight from morning meetings to dinner.',
    pointsHeading: 'Four Rules for Seamless Desk-to-Dinner Dressing',
    points: [
      {
        title: 'Choose Unstructured Yet Crisp Tailoring',
        detail:
          'A softly tailored blazer or draped wool coat looks sharp in a boardroom and relaxed over a silk or ribbed knit once the workday ends.',
      },
      {
        title: 'Invest in All-Day Cushioned Footwear',
        detail:
          'Low block-heel boots, sculpted loafers, or sleek flats prevent the 5 PM shoe change while keeping your silhouette refined.',
      },
      {
        title: 'Pick a Medium Structured Bag',
        detail:
          'Skip bulky canvas totes on dinner nights—a structured shoulder or top-handle bag holds essentials without weighing down evening proportions.',
      },
      {
        title: 'Anchor Around Monochrome or Two-Tone Neutrals',
        detail:
          'Espresso with ivory, charcoal with black, or navy with camel always transitions cleanly from office daylight to warm restaurant lighting.',
      },
    ],
    faq: [
      {
        q: 'What is the easiest 1-minute upgrade from office to dinner?',
        a: 'Swap a daytime tote for a structured leather shoulder bag, push blazer sleeves slightly up, and add one clean metallic accent matching your undertone.',
      },
      {
        q: 'Are tailored wide-leg trousers practical for commuting?',
        a: 'Yes—choose crease-resistant wool blends or heavyweight crepe hemmed cleanly to your everyday heel or loafer height.',
      },
      {
        q: 'Can I preview work-to-dinner outfits on my own photo?',
        a: 'Yes. Browse all curated looks free on StylingHelper, or upgrade to Pro ($19 every 30 days, auto-renews, cancel anytime) for personal photo try-on.',
      },
    ],
    ctaHeadline: 'Explore Desk-to-Dinner Lookbooks Free',
    ctaCopy:
      'Browse curated minimalist outfits and inspect matching anchor pieces with Shopbop & Nordstrom links on StylingHelper.',
  },
  {
    slug: 'stop-impulse-fashion-buys-guide',
    category: 'SMART SHOPPING · WARDROBE AUDIT',
    seoTitle: 'How to Stop Impulse Fashion Buys: The Full-Outfit-First Method | StylingHelper',
    seoDescription:
      'Cut returns and unworn closet clutter by switching from single-item sale shopping to the full-outfit-first method and the Random Tuesday test.',
    h1: 'How to Stop Impulse Fashion Buys With the Full-Outfit-First Method',
    lead: 'Most wardrobe regret comes from buying isolated items on sale that look great on a white product page—then clash with everything you actually wear on an ordinary Tuesday.',
    pointsHeading: 'Four Habits That Cut Unworn Purchases Immediately',
    points: [
      {
        title: 'Run the "Random Tuesday" Test',
        detail:
          'Before clicking checkout, ask whether you would genuinely wear the piece on an ordinary Tuesday without buying two more items to make it work.',
      },
      {
        title: 'Shop Full Outfits, Not Isolated Pieces',
        detail:
          'Evaluate outerwear, bags, and shoes inside a complete head-to-toe lookbook first so proportion, color temperature, and formality are already proven.',
      },
      {
        title: 'Check Real Defect & Comfort Reviews',
        detail:
          'Watch for recurring fit complaints—heavy hardware, stiff leather, slipping straps, or slick soles—that turn exciting deliveries into closet dust collectors.',
      },
      {
        title: 'Verify Your Color Undertone Before Buying Neutrals',
        detail:
          'Knowing whether warm camel/espresso or cool slate/black brightens your skin prevents expensive neutral mistakes.',
      },
    ],
    faq: [
      {
        q: 'Why do "sensible basics" often end up unworn?',
        a: 'Many shoppers buy trend-driven "elevated basics" recommended online without checking whether the cut, color undertone, and shoe pairing fit their real weekly routine.',
      },
      {
        q: 'How does full-outfit shopping reduce returns?',
        a: 'Seeing the complete silhouette and anchor pairings upfront removes guesswork about how a single garment will sit with your existing shoes and bag.',
      },
      {
        q: 'Can I check my personal color tone before shopping?',
        a: 'Yes—use our sister tool PersonalColorHelper for free virtual draping previews, then browse matching curated outfits on StylingHelper.',
      },
    ],
    ctaHeadline: 'Shop Smarter With Complete Curated Lookbooks',
    ctaCopy:
      'Browse head-to-toe curated outfits with Shopbop & Nordstrom links free on StylingHelper—and preview outfits on your photo with optional Pro ($19/30 days).',
  },
];

export function getStylingGuide(slug: string): StylingGuide | undefined {
  return STYLINGHELPER_GUIDES.find((g) => g.slug === slug);
}
