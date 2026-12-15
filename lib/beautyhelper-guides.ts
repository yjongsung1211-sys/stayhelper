export interface BeautyGuideSection {
  title: string;
  detail: string;
}

export interface BeautyGuideFaq {
  q: string;
  a: string;
}

export interface BeautyGuide {
  slug: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  filterSeason?: 'Spring Warm' | 'Summer Cool' | 'Autumn Warm' | 'Winter Cool';
  filterCategory?: 'Lip Tint' | 'Blush / Lip' | 'Eye Palette' | 'Cushion';
  sectionsHeading: string;
  sections: BeautyGuideSection[];
  faq: BeautyGuideFaq[];
}

export const BEAUTYHELPER_GUIDES: BeautyGuide[] = [
  {
    slug: 'spring-warm-korean-makeup-shades',
    category: '12-SEASON GUIDE · SPRING WARM',
    seoTitle: 'Best Spring Warm Korean Makeup Shades (2026) | BeautyHelper',
    seoDescription:
      'Discover curated Korean lip tints, peach blushes, and warm cushion shades made for Spring Warm undertones—with swatch colors and verified retailer links.',
    h1: 'Spring Warm Korean Makeup Shades: Peach, Coral & Clear Warm Hues',
    lead: 'Spring Warm complexions glow brightest in clear, warm-leaning shades—think juicy apricot, warm coral, and light honey-peach rather than smoky greys or icy pinks.',
    filterSeason: 'Spring Warm',
    sectionsHeading: 'Four Shade Rules for Spring Warm K-Beauty',
    sections: [
      {
        title: 'Choose Clear Coral & Peach Lip Tints',
        detail:
          'Avoid muted greyish rose tints that flatten warm clarity. Look for translucent apricot, warm strawberry, and sheer coral glosses.',
      },
      {
        title: 'Stick to Warm Apricot & Sunlight Blushes',
        detail:
          'Soft peach-coral and light tangerine cheek tones echo natural warmth without turning muddy under daylight.',
      },
      {
        title: 'Pick Golden-Beige & Soft Honey Eye Palettes',
        detail:
          'Creamy champagne shimmer, light milk-tea browns, and warm caramel mattes frame Spring Warm eyes cleanly without heavy black eyeliner.',
      },
      {
        title: 'Keep Base Undertones Golden-Neutral',
        detail:
          'Test cushion foundations labeled Warm Ivory (#21W / Sand) rather than pink-base cool porcelain tones.',
      },
    ],
    faq: [
      {
        q: 'Which Korean lip tint finishes flatter Spring Warm skin most?',
        a: 'Dewy water-gloss and syrup tints enhance Spring Warm brightness better than heavy chalky matte formulas.',
      },
      {
        q: 'Can Spring Warm undertones wear plum or berry lips?',
        a: 'Try warm strawberry-red or clear coral-cherry instead of cool blue-based plum shades.',
      },
    ],
  },
  {
    slug: 'summer-cool-korean-makeup-shades',
    category: '12-SEASON GUIDE · SUMMER COOL',
    seoTitle: 'Best Summer Cool Korean Makeup Shades (2026) | BeautyHelper',
    seoDescription:
      'Browse curated Korean lip tints, lavender blushes, and rose-taupe palettes matched to Summer Cool undertones—verified swatches & store links.',
    h1: 'Summer Cool Korean Makeup Shades: Soft Rose, Mauve & Cool Milk Tea',
    lead: 'Summer Cool skin shines in soft, cool-toned pinks, muted rosewood, and translucent milky lavender—avoiding orange-based corals and brassy warm bronzers.',
    filterSeason: 'Summer Cool',
    sectionsHeading: 'Four Shade Rules for Summer Cool K-Beauty',
    sections: [
      {
        title: 'Lead With Cool Mauve & Soft Rose Lips',
        detail:
          'Sheer fig-pink, cool berry-rose, and muted lilac stains brighten the complexion immediately without looking harsh.',
      },
      {
        title: 'Use Sheer Strawberry-Milk & Lavender Blush',
        detail:
          'Pastel lavender-pink neutralizes sallowness on cool-fair complexions and acts like an instant soft-focus brightener.',
      },
      {
        title: 'Swap Warm Browns for Rose-Taupe Shadows',
        detail:
          'Cool grey-taupe, dusty petal, and pearlescent silver-pink give delicate definition without heavy warm orange fallout.',
      },
      {
        title: 'Choose Neutral-Pink Cushion Bases (#17–#21C)',
        detail:
          'Cool-ivory cushions blend seamlessly into Summer Cool jawlines without oxidizing yellow.',
      },
    ],
    faq: [
      {
        q: 'Why do popular coral K-Beauty tints look neon on Summer Cool skin?',
        a: 'Warm yellow pigments clash with cool rosy undertones; switching to blue-based dusty rose solves this instantly.',
      },
      {
        q: 'What is the easiest everyday Korean blush for Summer Cool?',
        a: 'Sheer milky pink or pale cool lavender applied high on the cheek works across both Light and Mute Summer tones.',
      },
    ],
  },
  {
    slug: 'autumn-warm-korean-makeup-shades',
    category: '12-SEASON GUIDE · AUTUMN WARM',
    seoTitle: 'Best Autumn Warm Korean Makeup Shades (2026) | BeautyHelper',
    seoDescription:
      'Find rich terracotta lip tints, roasted almond blushes, and warm espresso shadows for Autumn Warm undertones—curated K-Beauty SKUs & links.',
    h1: 'Autumn Warm Korean Makeup Shades: Terracotta, Fig & Warm Espresso',
    lead: 'Autumn Warm complexions look timeless in earthy, muted richness—spiced cinnamon, brick rose, toasted oat, and bronze shimmer rather than icy pastel pinks.',
    filterSeason: 'Autumn Warm',
    sectionsHeading: 'Four Shade Rules for Autumn Warm K-Beauty',
    sections: [
      {
        title: 'Anchor Lips With Terracotta, Brick & Baked Fig',
        detail:
          'Velvet matte blurs and rich roasted-rose tints complement warm golden skin without looking chalky or neon.',
      },
      {
        title: 'Sweep Warm Cinnamon & Soft Beige Blush',
        detail:
          'Nude biscuit, muted caramel-peach, and warm ginger tones sculpt cheeks naturally like real sun-kissed depth.',
      },
      {
        title: 'Build Depth With Cocoa, Hazelnut & Matte Khaki',
        detail:
          'Neutral warm espresso and muted gingerbread palettes create effortless smoky softness without harsh black contrast.',
      },
      {
        title: 'Match Velvet-Matte Cushions in Warm Beige',
        detail:
          'Natural satin-matte cushions in #21N–#23W echo Autumn Warm richness smoothly.',
      },
    ],
    faq: [
      {
        q: 'Which Korean velvet lip finish works best for Autumn Warm?',
        a: 'Soft-blurring matte tints in spiced brick or toasted rose-brown match Autumn Warm depth naturally.',
      },
      {
        q: 'Can Autumn Warm wear blush without bright pink?',
        a: 'Yes—Korean nude almond and roasted apricot blushes blend smoothly like subtle warm contour.',
      },
    ],
  },
  {
    slug: 'winter-cool-korean-makeup-shades',
    category: '12-SEASON GUIDE · WINTER COOL',
    seoTitle: 'Best Winter Cool Korean Makeup Shades (2026) | BeautyHelper',
    seoDescription:
      'Shop crisp cherry-berry lip tints, cool plum blushes, and cool grey-pink K-Beauty palettes tailored for Winter Cool skin undertones.',
    h1: 'Winter Cool Korean Makeup Shades: Crisp Berry, Cherry & Cool Contrast',
    lead: 'Winter Cool features high natural contrast and cool blue undertones—requiring crisp cherry-red, deep plum, cool magenta, and slate grey-brown rather than muddy beige.',
    filterSeason: 'Winter Cool',
    sectionsHeading: 'Four Shade Rules for Winter Cool K-Beauty',
    sections: [
      {
        title: 'Embrace Clear Cherry, Plum & Blue-Red Lips',
        detail:
          'Sheer glossy crimson and deep blackberry stains clarify teeth and skin brightness with zero yellow warmth.',
      },
      {
        title: 'Keep Cheeks Cool & Sheer (Wine or Berry Flush)',
        detail:
          'Lightly tap cool plum or icy rose-berry liquid blush so focus stays balanced with defined brows and lips.',
      },
      {
        title: 'Use Cool Ash, Plum-Brown & Crisp Shimmer Shadows',
        detail:
          'Steer clear of warm terracotta lids; opt for cool ash-brown contour, slate taupe, and translucent diamond glitter.',
      },
      {
        title: 'Pair Semi-Glow Cushions With Crisp Liner',
        detail:
          'Bright cool-fair or neutral-ivory cushions plus sharp dark espresso or black-brown eyeliner frame Winter Cool contrast.',
      },
    ],
    faq: [
      {
        q: 'Why do muted brown-beige Korean palettes look dull on Winter Cool?',
        a: 'Low-contrast warm beige shades muddle Winter Cool clarity; crisp cool ash and clean plum bring definition back.',
      },
      {
        q: 'Is bold lip color okay for daytime Winter Cool looks?',
        a: 'Yes—blotting a cool cherry or deep berry water tint softly in the center keeps high contrast effortless for daily wear.',
      },
    ],
  },
  {
    slug: 'best-korean-lip-tints-by-skin-tone',
    category: 'CATEGORY GUIDE · LIP TINTS',
    seoTitle: 'Best Korean Lip Tints by Skin Tone (2026) | BeautyHelper',
    seoDescription:
      'Compare viral Korean dewy, velvet, and blur lip tints sorted by Warm vs. Cool skin undertones with swatches and retailer links.',
    h1: 'Best Korean Lip Tints by Undertone: Dewy Glow vs. Soft Velvet',
    lead: 'Choosing the right Korean lip tint starts with color temperature first, finish second. Browse all curated lip tints below sorted by verified seasonal undertones.',
    filterCategory: 'Lip Tint',
    sectionsHeading: 'How to Pick Your Next Korean Lip Tint',
    sections: [
      {
        title: 'Check Warm Coral/Terracotta vs. Cool Rose/Berry',
        detail:
          'Spring and Autumn tones harmonize with apricot, coral, and terracotta; Summer and Winter shine in cool mauve, rosewood, and cherry plum.',
      },
      {
        title: 'Dewy Water-Gloss vs. Velvet Blur Formulas',
        detail:
          'Watery gel tints create a plump glassy shine that layers lightly; silicone-blurring velvet tints soften lip lines cleanly.',
      },
      {
        title: 'Watch Oxidation on Bare Lips',
        detail:
          'Many glossy Korean tints deepen slightly after three minutes—tap one light coat first before building saturation.',
      },
      {
        title: 'Compare Seoul Store Sets vs. US Shipping',
        detail:
          'Verify current shade stock across Amazon US, Olive Young US, and Olive Young Global before placing an order.',
      },
    ],
    faq: [
      {
        q: 'Which Korean lip tint lasts longest without drying lips?',
        a: 'Glossy oil-in-water tints stain evenly underneath while maintaining comfortable shine over several hours.',
      },
      {
        q: 'How do I fix a lip tint shade that looks slightly too warm or cool?',
        a: 'Layer a sheer cool berry or soft peach gloss over top to nudge the overall tone back toward your undertone.',
      },
    ],
  },
  {
    slug: 'best-korean-blush-shades-by-undertone',
    category: 'CATEGORY GUIDE · BLUSH & CHEEK',
    seoTitle: 'Best Korean Blush Shades by Undertone (2026) | BeautyHelper',
    seoDescription:
      'Find flattering Korean powder, baked, and serum blushes—from milky lavender and cool rose to peach apricot and toasted fig.',
    h1: 'Best Korean Blush Shades: Milky Lavender, Soft Peach & Baked Rose',
    lead: 'Korean blushes are built for translucent watercolor layering rather than heavy opaque pigment—letting you brighten skin tone effortlessly in two light sweeps.',
    filterCategory: 'Blush / Lip',
    sectionsHeading: 'Four Korean Cheek Application & Shade Principles',
    sections: [
      {
        title: 'Use Milky Pastels to Brighten Fair Skin',
        detail:
          'White-based cool strawberry and pale apricot act like subtle blurring powder on cheeks without harsh edges.',
      },
      {
        title: 'Choose Serum Liquids for Dry Skin Glow',
        detail:
          'Water-cream serum blushes melt cleanly over cushion foundation without lifting coverage underneath.',
      },
      {
        title: 'Match Cheek Shade to Lip Temperature',
        detail:
          'Pairing cool rose cheeks with cool berry lips—or warm apricot cheeks with terracotta lips—keeps the whole face harmonious.',
      },
      {
        title: 'Tap Under-Eye Transition Lightly',
        detail:
          'Soft neutral Korean blush swept lightly across the high apple of the cheek shortens mid-face length naturally.',
      },
    ],
    faq: [
      {
        q: 'Why does Korean blush look softer than Western blush?',
        a: 'Formulas use sheer buildable pigment and blurring mica so color blends like natural flush without streaking.',
      },
      {
        q: 'Powder vs. liquid Korean blush for humid weather?',
        a: 'Layer a tiny dot of liquid blush first and dust translucent matching powder blush lightly on top for 10-hour wear.',
      },
    ],
  },
  {
    slug: 'korean-eyeshadow-palettes-warm-vs-cool',
    category: 'CATEGORY GUIDE · EYE PALETTES',
    seoTitle: 'Korean Eyeshadow Palettes: Warm vs. Cool (2026) | BeautyHelper',
    seoDescription:
      'Compare viral Korean 9-pan and 10-pan eye palettes sorted by warm oat/cinnamon vs. cool rose-taupe & ash undertones.',
    h1: 'Korean Eyeshadow Palettes: How to Avoid Ashen or Muddy Lids',
    lead: 'Multi-pan Korean eye palettes pack matte base shades, crease contours, and transparent wet-look glitters tuned cleanly for either warm golden or cool rosy undertones.',
    filterCategory: 'Eye Palette',
    sectionsHeading: 'Selecting a Korean Eye Palette You Will Finish',
    sections: [
      {
        title: 'Look for Clean Matte Shading Pans First',
        detail:
          'A great Korean palette starts with two buildable skin-matched base shadows that softly contour sockets before any glitter touches the lid.',
      },
      {
        title: 'Check Shimmer Base Color (Champagne vs. Ice Pink)',
        detail:
          'Warm gold shimmer flatters Spring/Autumn eyes; clear opal, silver-pink, and icy pearl keep Summer/Winter eyes bright.',
      },
      {
        title: 'Avoid Palettes Mix-Matching Opposite Undertones',
        detail:
          'Single-temperature palettes (all cool mauve or all toasted caramel) eliminate the unused pans left behind in rainbow palettes.',
      },
      {
        title: 'Use the Deepest Shade as Soft Eyeliner',
        detail:
          'Press the darkest cocoa or cool ash matte along the upper lash line with an angled brush for effortless Seoul definition.',
      },
    ],
    faq: [
      {
        q: 'Are Korean eyeshadow palettes pigmented enough for deeper lids?',
        a: 'Look for buildable Autumn Warm espresso and Winter Cool plum-brown quads, applied over a thin eyeshadow primer for crisp payoff.',
      },
      {
        q: 'What makes Korean glitter toppers look glassy instead of chunky?',
        a: 'Fine clear-base pearl particles scatter light delicately when tapped onto the center eyelid with a fingertip.',
      },
    ],
  },
  {
    slug: 'korean-cushion-foundation-undertone-guide',
    category: 'CATEGORY GUIDE · CUSHION BASE',
    seoTitle: 'Korean Cushion Foundation Undertone Guide (2026) | BeautyHelper',
    seoDescription:
      'Understand Korean #17, #21, #23 warm vs. cool cushion shade codes and finish types (glow vs. matte) before buying online.',
    h1: 'Korean Cushion Foundation Guide: Shade Numbers, Glow vs. Semi-Matte',
    lead: 'Korean cushion codes (#17, #21, #23 with N, C, or W suffixes) work like precision undertone keys once you decode lightness, pink vs. yellow base, and finish longevity.',
    filterCategory: 'Cushion',
    sectionsHeading: 'Four Steps to Pick the Right Korean Cushion Online',
    sections: [
      {
        title: 'Decode the Number + Letter Suffix (#21C vs. #21W)',
        detail:
          'C indicates cool rosy-ivory, N stands for balanced neutral, and W leans golden-warm beige so your jawline stays seam-free.',
      },
      {
        title: 'Match Finish to Humidity & Skin Type',
        detail:
          'Semi-matte fixing cushions grip tightly under summer humidity, while thin serum-mesh glow cushions preserve supple radiance on dry skin.',
      },
      {
        title: 'Press Thinly With Half a Puff',
        detail:
          'Tap excess product onto the inner lid palette first—applying ultra-thin layers prevents caking around laugh lines and nose folds.',
      },
      {
        title: 'Expect Subtle 10-Minute Oxidation on Dewy Formulas',
        detail:
          'High-moisture cushions sometimes settle half a shade deeper; pick true-to-neck brightness rather than going darker.',
      },
    ],
    faq: [
      {
        q: 'Should I match my Korean cushion to my personal color season?',
        a: 'Match skin lightness directly to your neck and jawline first, using warm W or cool C undertones so seasonal lip and blush colors sit harmoniously.',
      },
      {
        q: 'How long does one Korean cushion compact typically last?',
        a: 'Most compacts include a full 15g cushion plus a refill (30g total), covering roughly three to four months of daily makeup.',
      },
    ],
  },
];

export function getBeautyGuide(slug: string): BeautyGuide | undefined {
  return BEAUTYHELPER_GUIDES.find((g) => g.slug === slug);
}
