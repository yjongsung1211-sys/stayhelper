import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function assertClean(relPath, patterns) {
  const txt = read(relPath);
  for (const [label, re] of patterns) {
    if (re.test(txt)) {
      errors.push(`[${relPath}] Forbidden pattern detected: ${label}`);
    }
  }
}

// 1. BeautyHelper DB integrity
const bhRaw = read('data/beautyhelper_products.json');
assertClean('data/beautyhelper_products.json', [
  ['legacy "prices" key', /"prices"\s*:/],
  ['legacy "usd" key', /"usd"\s*:/],
  ['unverified yesstyle.com link', /yesstyle\.com/i],
  ['Olive Young /if/rd redirect', /\/if\/rd\b/i],
  ['legacy Olive Young Global /display/search URL', /global\.oliveyoung\.com\/display\/search/i],
]);

const bhItems = JSON.parse(bhRaw);
const seenSkus = new Set();
let verifiedProductCount = 0;
let verifiedSearchCount = 0;

for (const item of bhItems) {
  const key = `${item.brand}|${item.name}|${item.shade}`.toLowerCase();
  if (seenSkus.has(key)) {
    errors.push(`[data/beautyhelper_products.json] Duplicate SKU: ${item.id} (${key})`);
  }
  seenSkus.add(key);

  for (const link of item.links || []) {
    if (link.visible) {
      if (link.status !== 'verified_product' && link.status !== 'verified_search') {
        errors.push(`[BeautyHelper ${item.id}] Visible link has invalid status: ${link.status}`);
      }
      if (typeof link.url !== 'string' || !link.url.startsWith('https://')) {
        errors.push(`[BeautyHelper ${item.id}] Visible link has invalid URL: ${link.url}`);
      }
      if (link.status === 'verified_product') {
        verifiedProductCount += 1;
        if (!link.verifiedAt || !link.verifiedSpec) {
          errors.push(`[BeautyHelper ${item.id}] Missing verifiedAt/verifiedSpec on ${link.retailer}`);
        }
      } else {
        verifiedSearchCount += 1;
      }
    }
  }
}

// 2. BeautyHelper & Cross-Link Copy
const beautyCopyPatterns = [
  ['live prices', /live\s+prices/i],
  ['lowest price', /lowest\s+(?:us\s+|verified\s+)?price/i],
  ['Check K-Beauty US Prices', /Check K-Beauty US Prices/i],
  ['최저가', /최저가/],
];
for (const file of [
  'app/beautyhelper/layout.tsx',
  'app/beautyhelper/page.tsx',
  'app/beautyhelper/olive-young-best-sellers-2026/page.tsx',
  'app/layout.tsx',
  'app/loopshadow/page.tsx',
  'app/seoulhelper/page.tsx',
  'data/seoulhelper_curated.json',
]) {
  assertClean(file, beautyCopyPatterns);
}

// 3. StylingHelper integrity
const stylingPatterns = [
  ['3,521+', /3,521\+/],
  ['100% in-stock', /100%\s+in[- ]stock/i],
  ['shopbop soft-404', /shopbop\.com\/di\/womens/i],
  ['SSENSE 404 URL', /12984102\.htm/],
  ['placeholder buyUrl #', /"buyUrl":\s*"#"/],
  ['?lang=en tracking query', /\?lang=en\b/],
];
for (const file of [
  'app/stylinghelper/page.tsx',
  'app/stylinghelper/layout.tsx',
  'app/stylinghelper/[guide]/page.tsx',
  'lib/stylinghelper-guides.ts',
  'components/stylinghelper/LuxurySpecCard.tsx',
  'app/layout.tsx',
]) {
  assertClean(file, stylingPatterns);
}

const specCard = read('components/stylinghelper/LuxurySpecCard.tsx');
if (specCard.includes('formatMoney({ amount: pin.price')) {
  errors.push('[components/stylinghelper/LuxurySpecCard.tsx] Hardcoded pin.price rendering detected');
}
if (!specCard.includes('Search on ')) {
  errors.push('[components/stylinghelper/LuxurySpecCard.tsx] Missing "Search on " CTA distinction');
}

// 4. StayHelper dead 404 checks
assertClean('app/stayhelper/page.tsx', [
  ['dead Silo URL', /theroyalportfolio\.com\/the-silo\/"/],
  ['dead Tierra URL', /tierrahotels\.com\/patagonia\/"/],
]);

// 5. SeoulHelper honest labels & indicative FX
const seoulJson = read('data/seoulhelper_curated.json');
const seoulPage = read('app/seoulhelper/page.tsx');
if (!seoulJson.includes('Search on Klook')) {
  errors.push('[data/seoulhelper_curated.json] Missing "Search on Klook" provider label');
}
if (!seoulPage.includes('Reference FX') || !seoulPage.includes('참고 환율')) {
  errors.push('[app/seoulhelper/page.tsx] Missing indicative FX disclaimer');
}

// 6. Automation safety checks
const syncPy = read('scripts/auto_beautyhelper_price_sync.py');
if (syncPy.includes('subprocess.run(["git"')) {
  errors.push('[scripts/auto_beautyhelper_price_sync.py] Auto git push/commit code detected');
}
const reelsPy = read('scripts/auto_reels_morning_pack.py');
if (/yesstyle\.com|low_usd|gap_pct/i.test(reelsPy)) {
  errors.push('[scripts/auto_reels_morning_pack.py] Legacy unverified YesStyle/low_usd/gap_pct reference detected');
}

if (errors.length > 0) {
  console.error('Showroom integrity check FAILED:');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(
  `Showroom integrity PASSED: BeautyHelper ${bhItems.length} SKUs ` +
    `(${verifiedProductCount} verified_product, ${verifiedSearchCount} verified_search), ` +
    'StylingHelper/StayHelper/SeoulHelper/Automation clean (0 violations).'
);
