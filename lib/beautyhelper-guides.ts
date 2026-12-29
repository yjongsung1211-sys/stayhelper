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
  {
    slug: 'korean-sunscreen-guide-by-skin-type',
    category: 'K-BEAUTY SKINCARE · SPF GUIDE',
    seoTitle: 'Korean Sunscreen Guide by Skin Type (2026): Lightweight No-Cast Picks | BeautyHelper',
    seoDescription:
      'Match Korean SPF textures cleanly to oily, dry, sensitive, or combination skin—chemical vs. mineral filters, zero white cast, and makeup layering.',
    h1: 'Korean Sunscreen Guide by Skin Type: Find Your Zero-Cast Daily SPF',
    lead: 'Korean sunscreens lead globally for serum-like textures that wear invisibly under makeup—matching the right finish to your skin barrier makes daily SPF effortless.',
    sectionsHeading: 'Four Skin-Type Matching Rules',
    sections: [
      { title: 'Oily & Humid-Climate Skin', detail: 'Choose fluid gel-water sunscreens labeled matte-fresh or sebum-balancing without heavy occlusive oils.' },
      { title: 'Dry & Dehydrated Skin', detail: 'Look for hyaluronic, rice-extract, or ceramide serum creams that double cleanly as morning moisturizer.' },
      { title: 'Sensitive & Redness-Prone Skin', detail: 'Opt for fragrance-free tone-up mineral filters or centella-calming hybrid formulas tested on sensitive skin.' },
      { title: 'Seamless Cushion Layering', detail: 'Let SPF settle for 2–3 minutes before pressing cushion makeup thinly to avoid pilling along the jawline.' },
    ],
    faq: [
      { q: 'How much sunscreen should I apply to my face?', a: 'Roughly two full finger-lengths covers the face and neck comfortably for stated SPF protection.' },
      { q: 'Where should I compare Seoul vs. US sunscreen prices?', a: 'Check BeautyHelper price comparisons before packing extra heavy tubes in checked luggage.' },
    ],
  },
  {
    slug: 'korean-glass-skin-minimal-routine',
    category: 'K-BEAUTY SKINCARE · MINIMALIST',
    seoTitle: 'Minimalist Korean Glass Skin Routine (4 Steps, No 10-Step Clutter) | BeautyHelper',
    seoDescription:
      'Achieve calm hydrated glass skin with just four evidence-minded daily steps: gentle cleanse, hydrating toner/essence, barrier moisturizer, and SPF.',
    h1: 'Minimalist Korean Glass Skin: Four Clean Steps Instead of Ten',
    lead: 'Healthy luminous skin rarely requires ten conflicting serums. Consistent hydration, barrier lipid support, and daily UV defense drive 90% of visible glow.',
    sectionsHeading: 'The Four-Step Daily Blueprint',
    sections: [
      { title: 'Step 1: Low-pH Gentle Cleanser', detail: 'Cleanse gently without tight squeaky stripping so your natural acid mantle stays balanced morning and night.' },
      { title: 'Step 2: Layered Humectant Toner', detail: 'Pat one or two thin layers of lightweight panthenol, glycerin, or birch-sap toner onto damp skin.' },
      { title: 'Step 3: Ceramide Barrier Cream', detail: 'Seal hydration in with a breathable cream matched to indoor AC or dry winter heating.' },
      { title: 'Step 4: Consistent Morning SPF', detail: 'Daily broad-spectrum sunscreen preserves clarity and prevents uneven tone better than any brightening serum.' },
    ],
    faq: [
      { q: 'Can sensitive skin combine retinoids and exfoliating acids nightly?', a: 'Avoid stacking strong actives on the same night—alternate recovery barrier evenings to protect calm luminosity.' },
      { q: 'How long until hydration looks visibly smoother?', a: 'Plump surface bounce improves within days, while calm even tone typically compounds over 4 to 8 weeks.' },
    ],
  },
  {
    slug: 'warm-vs-cool-korean-contour-shades',
    category: 'MAKEUP TECHNIQUE · UNDERTONES',
    seoTitle: 'Warm vs. Cool Korean Contour Shades: Stop Muddy Orange Shadows | BeautyHelper',
    seoDescription:
      'Learn why Korean grey-taupe contours look dramatically more natural on cool skin while soft cocoa-beige flatters warm undertones.',
    h1: 'Warm vs. Cool Korean Contour: How to Pick Natural Bone-Structure Shadows',
    lead: 'Real facial shadows carry muted grey-brown coolness—picking a bronzer-warm contour creates orange stripes under daylight.',
    filterCategory: 'Eye Palette',
    sectionsHeading: 'Four Natural Contour Rules',
    sections: [
      { title: 'Cool Undertones (Summer & Winter)', detail: 'Reach for sheer ash-taupe, cool greige, or dusty cocoa powders that mimic natural shadow without yellow cast.' },
      { title: 'Warm Undertones (Spring & Autumn)', detail: 'Select soft toasted oat, muted walnut, or neutral khaki-brown rather than reddish bronzers.' },
      { title: 'Use Half the Product You Think', detail: 'Tap off excess powder and build feather-light shadow beneath the cheekbone hollow and jawline edge.' },
      { title: 'Match Nose Contour With Eye Shadow Base', detail: 'Blending soft matte eye contour smoothly through the brow start keeps side lighting cohesive in photos.' },
    ],
    faq: [
      { q: 'Is contour the same as bronzer?', a: 'No—contour sculpts muted natural shadow, whereas bronzer adds warm sun-kissed tone across high points.' },
      { q: 'How do I check my undertone free before buying?', a: 'Run free virtual color draping on PersonalColorHelper to confirm warm vs. cool neutrality in daylight.' },
    ],
  },
  {
    slug: 'olive-young-travel-mini-essentials',
    category: 'TRAVEL BEAUTY · CARRY-ON EDIT',
    seoTitle: 'Olive Young Travel Mini Essentials (2026): Under 100ml Flight Picks | BeautyHelper',
    seoDescription:
      'Pack smart carry-on K-beauty favorites under 100ml: balm cleansers, mist toners, soothing patches, and compact lip/cheek tints.',
    h1: 'Smart K-Beauty Carry-On Edit: High-Impact Minis Under 100ml',
    lead: 'Skip bulky glass bottles on flights—compact Korean travel sizes preserve cabin hydration and fit effortlessly through airport security.',
    sectionsHeading: 'Four Cabin-Ready Categories',
    sections: [
      { title: 'Solid Cleansing Balms or Stick Cleansers', detail: 'Spill-proof solid formats clear sunscreen cleanly without counting heavily against your clear liquids pouch.' },
      { title: 'Hydrocolloid Patches & Spot Pads', detail: 'Weightless overnight blemish patches rescue travel breakouts cleanly without packing extra serums.' },
      { title: 'Compact Lip-and-Cheek Tints', detail: 'One neutral rose or peach tint tailored to your season simplifies hotel touch-ups in seconds.' },
      { title: 'Keep Refills Under 100ml', detail: 'Double-check printed bottle ml markings—even half-empty 150ml toner bottles are stopped at security.' },
    ],
    faq: [
      { q: 'Should I buy travel sheet-mask packs in Seoul?', a: 'Sheet masks count sparingly toward weight—buy singles to test first, then pack only proven favorites home.' },
      { q: 'Do travel minis qualify for instant Tax Refund?', a: 'Yes, when your single qualifying receipt reaches the participating store minimum with your physical passport.' },
    ],
  },
  {
    slug: 'olive-young-sensitive-skin-routine-2026',
    category: 'SENSITIVE SKIN · 2026 ROUTINE',
    seoTitle: 'Best Korean Sensitive-Skin Routine (2026): Calm Barrier Picks | BeautyHelper',
    seoDescription:
      'Build a gentle Korean skincare routine for reactive or redness-prone skin—focusing on low-irritation cleansers, centella hydration, and mineral-friendly sun protection.',
    h1: 'Korean Sensitive-Skin Routine: Calm, Minimal Barrier Essentials',
    lead: 'When skin reacts easily, adding ten trendy actives usually backfires. A quiet three-step K-beauty barrier routine calms redness while keeping daily texture light and breathable.',
    sectionsHeading: 'Four Principles for Sensitive K-Beauty Layering',
    sections: [
      { title: 'Low-pH Gentle Morning Rinse', detail: 'Skip harsh foaming sulfates—use lukewarm water or a silky milk cleanser that leaves skin bouncy rather than squeaky.' },
      { title: 'Single-Hero Soothing Serum', detail: 'Favor panthenol, centella asiatica, or heartleaf extracts over stacking high-strength exfoliating acids together.' },
      { title: 'Light Ceramide Seal', detail: 'Lock hydration in with a fragrance-free gel-cream calibrated to your season—light in humidity, richer in dry winter air.' },
      { title: 'Patch-Test Before Travel Packs', detail: 'Never introduce a brand-new active the week before a flight; test one product for seven days first.' },
    ],
    faq: [
      { q: 'How many steps does sensitive skin truly need?', a: 'Three to four consistent steps—gentle cleanse, soothing serum, light moisturizer, and daily sunscreen—outperform crowded shelves.' },
      { q: 'Can I build my tailored shade and routine free?', a: 'Yes—launch BeautyHelper’s free Routine Builder to match products by undertone and finish preference.' },
    ],
  },
  {
    slug: 'korean-lip-stain-long-lasting-guide',
    category: 'LIP TINTS · LONGEVITY GUIDE',
    seoTitle: 'How to Make Korean Lip Tints Last All Day (2026 Guide) | BeautyHelper',
    seoDescription:
      'Compare watery stains, glossy tints, and velvet blurs—plus application layering tips that keep Korean lip color fresh through coffee and dinner.',
    h1: 'Korean Lip Stain Longevity Guide: Crisp Color Without Dryness',
    lead: 'Different Korean lip formulas stain differently. Mastering formula choice and thin-layer blotting doubles wear time while keeping lips soft and comfortable.',
    filterCategory: 'Lip Tint',
    sectionsHeading: 'Four Tips for Longer-Lasting Lip Tints',
    sections: [
      { title: 'Prep With Blot-Off Balm First', detail: 'Apply balm five minutes before color, then press excess oil off with tissue so tint pigments grip evenly.' },
      { title: 'Layer Thinly Instead of One Thick Coat', detail: 'Dot color in the center, tap outward, wait thirty seconds, and add a second sheer layer for even staining.' },
      { title: 'Match Finish to Your Day', detail: 'Water stains survive meals longest; glossy tints add youthful shine that layers cleanly over an earlier base stain.' },
      { title: 'Carry One Undertone-Matched Refresher', detail: 'Stick within your personal undertone family so reapplication deepens smoothly without turning patchy or muddy.' },
    ],
    faq: [
      { q: 'Which K-beauty lip finish fades most naturally?', a: 'Soft matte blur and sheer watery tints leave an even stain rather than a harsh outer ring.' },
      { q: 'Where can I compare lip tints by undertone?', a: 'Use BeautyHelper’s free Routine Builder and undertone guides to view curated verified links.' },
    ],
  },
  {
    slug: 'korean-dewy-vs-matte-cushion-guide',
    category: 'CUSHIONS · FINISH COMPARISON',
    seoTitle: 'Korean Dewy vs. Matte Cushion Guide (2026): Which Suits You? | BeautyHelper',
    seoDescription:
      'Compare glowy glass-skin cushions against semi-matte longwear cushions—evaluating climate, skin type, oxidation, and undertone accuracy.',
    h1: 'Korean Dewy vs. Matte Cushions: Pick Your Ideal Base Finish',
    lead: 'Humidity, indoor heating, and skin texture decide whether a glow or velvet cushion looks effortless at hour eight. Compare finishes carefully before committing to a refill.',
    filterCategory: 'Cushion',
    sectionsHeading: 'Four Finish Rules Before Picking a Cushion',
    sections: [
      { title: 'Semi-Matte for Humid Travel Days', detail: 'High summer humidity melts heavy oil-rich glow bases quickly; semi-matte mesh cushions keep T-zones refined.' },
      { title: 'Radiant Glow for Dry Cabins & Winter', detail: 'Heated offices and winter wind flatten matte powder—sheer glow cushions reflect soft light without caking.' },
      { title: 'Tap Excess Off on the Inner Lid', detail: 'Always press the loaded puff against the inner compact palette first so micro-layers sit invisible on skin.' },
      { title: 'Check 15-Minute Oxidation Before Buying', detail: 'Test shades along your jawline and wait fifteen minutes in natural daylight to spot peach or grey shifts.' },
    ],
    faq: [
      { q: 'Can combination skin wear a glow cushion?', a: 'Yes—dust sheer translucent powder lightly over the nose and forehead while leaving cheekbones luminous.' },
      { q: 'How do I pair cushion undertone with blush?', a: 'Start with BeautyHelper’s free Routine Builder to keep base, blush, and lip undertones harmonious.' },
    ],
  },
  {
    slug: 'kbeauty-minimalist-5-minute-morning-routine',
    category: 'QUICK ROUTINE · 5-MINUTE LOOK',
    seoTitle: '5-Minute Minimalist K-Beauty Morning Routine (2026) | BeautyHelper',
    seoDescription:
      'Look rested and polished in five minutes using four curated Korean staples—tone-up sunscreen, sheer cushion tap, soft blush, and tinted balm.',
    h1: '5-Minute Minimalist K-Beauty Routine: Effortless Everyday Polish',
    lead: 'Great morning makeup rarely needs brushes or contouring palettes. Four well-matched Korean staples unify tone, lift expression, and survive full workdays.',
    sectionsHeading: 'Minute-by-Minute Routine Sequence',
    sections: [
      { title: 'Minute 1 · Hydrating Mist & Sunscreen', detail: 'Apply a generous two-finger layer of lightweight K-beauty SPF that doubles smoothly as a gripping makeup primer.' },
      { title: 'Minute 2 · Targeted Cushion Concealing', detail: 'Tap cushion solely across redness around the nose, chin, and inner cheeks rather than masking healthy skin.' },
      { title: 'Minute 3 · One-Color Blush & Lid Wash', detail: 'Tap a whisper of cream blush across high cheeks and sweep the residue over eyelids for instant harmony.' },
      { title: 'Minutes 4–5 · Clear Brow Gel & Sheer Lip Tint', detail: 'Brush brows gently upward and press on one undertone-matched tint to finish fresh and camera-ready.' },
    ],
    faq: [
      { q: 'Does matching undertones really save time?', a: 'Yes—when blush, lip, and base share the same undertone temperature, every blend looks intentional immediately.' },
      { q: 'Where can I generate a 4-item capsule list?', a: 'Try BeautyHelper’s free zero-login Routine Builder to pick curated verified links.' },
    ],
  },
];

export function getBeautyGuide(slug: string): BeautyGuide | undefined {
  return BEAUTYHELPER_GUIDES.find((g) => g.slug === slug);
}
