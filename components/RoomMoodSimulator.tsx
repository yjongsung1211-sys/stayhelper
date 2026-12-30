'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ROOMHELPER_GUIDES } from '@/lib/roomhelper-guides';
import ResultCardShareBar, { type ResultCardSpec } from '@/components/ResultCardShareBar';
import HelperSuiteMesh from '@/components/HelperSuiteMesh';

type RoomType = 'living' | 'bedroom' | 'dining' | 'office';
type StyleArchetype = 'Quiet Luxury' | 'Warm Minimalist' | 'Japandi Calm' | 'Seoul Modernist';

interface WallTone {
  id: string;
  name: string;
  hex: string;
  shade: string;
  undertone: string;
}

interface WoodPairing {
  id: string;
  label: string;
  wood: string;
  fabric: string;
  floor: string;
  metal: string;
  accent: string;
}

const ROOM_TYPES: {
  id: RoomType;
  label: string;
  targetLux: number;
  anchor1: string;
  anchor2: string;
  anchor3: string;
  clearances: string[];
  rugFormula: (sqm: number) => string;
}[] = [
  {
    id: 'living',
    label: 'Living Room',
    targetLux: 150,
    anchor1: 'Main Sofa / Seating',
    anchor2: 'Coffee Table',
    anchor3: 'Signature Floor / Arc Lamp',
    clearances: ['75–90 cm walkway clearance', '40–45 cm sofa-to-table gap', '8–12 cm wall breathing margin'],
    rugFormula: (sqm) => (sqm < 20 ? '160×230 cm (5×8 ft)' : sqm < 34 ? '200×300 cm (8×10 ft)' : '240×340 cm (9×12 ft)'),
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    targetLux: 120,
    anchor1: 'Platform Bed & Headboard',
    anchor2: 'Nightstands / Side Console',
    anchor3: 'Warm Pendant / Bedside Lamps',
    clearances: ['60–75 cm clearance around bed sides', '55–65 cm nightstand height match', 'Blackout + sheer dual drapery'],
    rugFormula: (sqm) => (sqm < 18 ? '160×230 cm (5×8 ft)' : '200×300 cm (8×10 ft)'),
  },
  {
    id: 'dining',
    label: 'Dining Room',
    targetLux: 200,
    anchor1: 'Sculptural Dining Chairs Set',
    anchor2: 'Solid Dining Table',
    anchor3: 'Linear Statement Pendant',
    clearances: ['90–105 cm chair pull-back zone', '75–85 cm pendant above tabletop', '60 cm seating width per guest'],
    rugFormula: (sqm) => (sqm < 20 ? '200×300 cm (8×10 ft)' : '240×340 cm (9×12 ft)'),
  },
  {
    id: 'office',
    label: 'Home Office',
    targetLux: 300,
    anchor1: 'Ergonomic Lounge / Task Chair',
    anchor2: 'Architectural Work Desk',
    anchor3: 'Directional Desk / Floor Lamp',
    clearances: ['90 cm desk-to-wall movement space', 'Side-lit window avoids screen glare', '3000K–4000K low-eye-strain task beam'],
    rugFormula: (sqm) => (sqm < 16 ? '140×200 cm (4.5×6.5 ft)' : '160×230 cm (5×8 ft)'),
  },
];

const WALL_TONES: WallTone[] = [
  { id: 'gallery-white', name: 'Gallery White', hex: '#FAF9F6', shade: '#ECEAE3', undertone: 'Neutral Soft' },
  { id: 'warm-linen', name: 'Warm Linen', hex: '#EFEAE2', shade: '#E0D9CE', undertone: 'Warm Ivory' },
  { id: 'limestone-grey', name: 'Limestone Grey', hex: '#E5E4E0', shade: '#D3D2CD', undertone: 'Cool Mineral' },
  { id: 'soft-travertine', name: 'Soft Travertine', hex: '#E8DFD1', shade: '#D6CAB8', undertone: 'Warm Sand' },
  { id: 'muted-sage', name: 'Muted Sage', hex: '#DCE1D8', shade: '#C8CFC3', undertone: 'Calm Earth' },
  { id: 'architectural-clay', name: 'Architectural Clay', hex: '#D7C9BC', shade: '#C2B1A2', undertone: 'Muted Warm' },
];

const WOOD_PAIRINGS: WoodPairing[] = [
  {
    id: 'white-oak-boucle',
    label: 'White Oak + Bouclé',
    wood: '#C8AD8A',
    fabric: '#F2EFE9',
    floor: '#DFC9AA',
    metal: '#475569',
    accent: '#9C8A74',
  },
  {
    id: 'walnut-linen',
    label: 'American Walnut + Linen',
    wood: '#6B4E3D',
    fabric: '#E6DDD0',
    floor: '#8E6B53',
    metal: '#292524',
    accent: '#B09A80',
  },
  {
    id: 'travertine-steel',
    label: 'Travertine + Brushed Steel',
    wood: '#D9CBB6',
    fabric: '#EAE7E2',
    floor: '#CFC6B8',
    metal: '#64748B',
    accent: '#8D8477',
  },
  {
    id: 'smoked-oak-cognac',
    label: 'Smoked Oak + Cognac Leather',
    wood: '#4E3E34',
    fabric: '#9A6340',
    floor: '#695344',
    metal: '#1E293B',
    accent: '#CBB8A3',
  },
];

const KELVIN_PRESETS = [
  { k: 2700, label: '2700K', desc: 'Cozy Evening' },
  { k: 3000, label: '3000K', desc: 'Warm Minimal' },
  { k: 4000, label: '4000K', desc: 'Gallery Neutral' },
  { k: 5500, label: '5500K', desc: 'Studio Daylight' },
];

const STYLES: StyleArchetype[] = ['Quiet Luxury', 'Warm Minimalist', 'Japandi Calm', 'Seoul Modernist'];

function kelvinToTint(k: number): { hex: string; rgba: string; moodLabel: string } {
  const t = Math.max(0, Math.min(1, (k - 2700) / (6500 - 2700)));
  // Smooth warm amber -> soft neutral -> crisp cool daylight
  const r = Math.round(255 - t * 48);
  const g = Math.round(202 + t * 30);
  const b = Math.round(125 + t * 130);
  const hex = `#${[r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
  const rgba = `rgba(${r}, ${g}, ${b}, 0.34)`;
  const moodLabel =
    k <= 2850
      ? 'Candlelit Evening Sanctuary'
      : k <= 3400
        ? 'Warm Architectural Minimal'
        : k <= 4500
          ? 'Balanced Gallery Daylight'
          : 'Crisp Focused Studio';
  return { hex, rgba, moodLabel };
}

function formatUsd(val: number): string {
  return `$${Math.round(val).toLocaleString('en-US')}`;
}

export default function RoomMoodSimulator() {
  const [roomType, setRoomType] = useState<RoomType>('living');
  const [roomArea, setRoomArea] = useState<number>(28);
  const [wallId, setWallId] = useState<string>('warm-linen');
  const [woodId, setWoodId] = useState<string>('white-oak-boucle');
  const [kelvin, setKelvin] = useState<number>(3000);
  const [style, setStyle] = useState<StyleArchetype>('Warm Minimalist');
  const [budget, setBudget] = useState<number>(5500);
  const [ambientOn, setAmbientOn] = useState<boolean>(true);
  const [taskOn, setTaskOn] = useState<boolean>(true);
  const [accentOn, setAccentOn] = useState<boolean>(true);
  const [showDimensions, setShowDimensions] = useState<boolean>(true);

  const roomMeta = useMemo(
    () => ROOM_TYPES.find((r) => r.id === roomType) || ROOM_TYPES[0],
    [roomType]
  );
  const wall = useMemo(() => WALL_TONES.find((w) => w.id === wallId) || WALL_TONES[1], [wallId]);
  const wood = useMemo(() => WOOD_PAIRINGS.find((w) => w.id === woodId) || WOOD_PAIRINGS[0], [woodId]);
  const light = useMemo(() => kelvinToTint(kelvin), [kelvin]);

  const metrics = useMemo(() => {
    const sqft = Math.round(roomArea * 10.7639);
    const totalLumens = Math.round((roomArea * roomMeta.targetLux) / 50) * 50;
    const ambientLumens = ambientOn ? Math.round(totalLumens * 0.5) : 0;
    const taskLumens = taskOn ? Math.round(totalLumens * 0.3) : 0;
    const accentLumens = accentOn ? Math.round(totalLumens * 0.2) : 0;
    const activeLayers = [ambientOn, taskOn, accentOn].filter(Boolean).length;

    const harmonyScore = (() => {
      let score = 84;
      if (roomType === 'bedroom' && kelvin <= 3000) score += 10;
      else if (roomType === 'office' && kelvin >= 3500 && kelvin <= 5000) score += 10;
      else if (roomType === 'living' && kelvin >= 2700 && kelvin <= 3400) score += 10;
      else if (roomType === 'dining' && kelvin >= 2700 && kelvin <= 3200) score += 10;
      if (activeLayers === 3) score += 4;
      if (wall.id === 'limestone-grey' && kelvin > 4800) score -= 4;
      return Math.min(98, Math.max(72, score));
    })();

    return {
      sqft,
      totalLumens,
      ambientLumens,
      taskLumens,
      accentLumens,
      activeLayers,
      rugSize: roomMeta.rugFormula(roomArea),
      harmonyScore,
      alloc1: budget * 0.45,
      alloc2: budget * 0.25,
      alloc3: budget * 0.15,
      alloc4: budget * 0.15,
    };
  }, [roomArea, roomMeta, ambientOn, taskOn, accentOn, roomType, kelvin, wall.id, budget]);

  const cardSpec: ResultCardSpec = useMemo(
    () => ({
      brand: 'ROOMHELPER',
      badge: `${roomMeta.label} · ${kelvin}K`,
      title: `${style} · ${wall.name}`,
      subtitle: `${wood.label} paired with ${light.moodLabel.toLowerCase()} across ${roomArea} m² (${metrics.sqft} sq ft).`,
      swatches: [wall.hex, wood.wood, wood.fabric, wood.metal, light.hex],
      metrics: [
        { label: 'Lighting Spec', value: `${kelvin}K · ${metrics.totalLumens} lm` },
        { label: 'Recommended Rug', value: metrics.rugSize.split(' (')[0] },
        { label: 'Harmony Score', value: `${metrics.harmonyScore} / 100` },
        { label: '3-Anchor Budget', value: formatUsd(budget) },
      ],
      footerUrl: 'https://personalcolorhelper.com/roomhelper/mood-simulator',
      shareText: `My ${roomMeta.label} mood blueprint on RoomHelper: ${wall.name} + ${wood.label} at ${kelvin}K (${metrics.harmonyScore}/100 harmony). Try it free:`,
      filename: `roomhelper-${roomType}-${kelvin}k-moodboard.png`,
    }),
    [roomMeta, kelvin, style, wall, wood, light, roomArea, metrics, budget, roomType]
  );

  const layerOpacity = (ambientOn ? 0.52 : 0) + (taskOn ? 0.26 : 0) + (accentOn ? 0.2 : 0);

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Link href="/roomhelper" className="text-sm font-bold tracking-tight text-[#0F172A] hover:opacity-75">
              ROOMHELPER
            </Link>
            <span className="rounded-full border border-slate-200 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              Free Lighting &amp; Mood Simulator
            </span>
          </div>
          <Link
            href="/aesthetic-dna"
            className="rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            Aesthetic DNA Quiz &rarr;
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">
        {/* Hero */}
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Interactive Architectural Studio · Zero Login · ₩0 Cost
          </p>
          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] md:text-5xl md:leading-[1.1]">
            Room Lighting, Wall Tone &amp; 3-Anchor Mood Simulator
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
            Test architectural wall neutrals, natural wood pairings, and 2700K–6500K lighting layers in real time.
            Get exact lumen targets, rug sizing, and a calm 3-anchor furniture budget—then export a clean PNG moodboard card.
          </p>
        </section>

        {/* Main Studio Grid */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Live SVG Room Elevation */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F8FAFC] p-3 md:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: light.hex }}
                  />
                  <span className="text-xs font-semibold text-[#0F172A]">
                    {roomMeta.label} · {kelvin}K · {style}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDimensions((prev) => !prev)}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#0F172A] cursor-pointer"
                >
                  {showDimensions ? 'Hide Clearances' : 'Show Clearances'}
                </button>
              </div>

              <svg
                viewBox="0 0 800 470"
                className="w-full rounded-2xl border border-slate-200 bg-white"
                role="img"
                aria-label={`${roomMeta.label} mood preview with ${wall.name} walls, ${wood.label}, and ${kelvin}K lighting`}
              >
                <defs>
                  <linearGradient id="ambientWash" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={light.hex} stopOpacity={ambientOn ? 0.36 : 0.04} />
                    <stop offset="100%" stopColor={light.hex} stopOpacity={0} />
                  </linearGradient>
                  <radialGradient id="lampGlow" cx="50%" cy="40%" r="55%">
                    <stop offset="0%" stopColor={light.hex} stopOpacity={taskOn ? 0.58 : 0.0} />
                    <stop offset="100%" stopColor={light.hex} stopOpacity={0} />
                  </radialGradient>
                  <radialGradient id="accentGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={light.hex} stopOpacity={accentOn ? 0.45 : 0.0} />
                    <stop offset="100%" stopColor={light.hex} stopOpacity={0} />
                  </radialGradient>
                  <linearGradient id="floorShade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#000000" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Back Wall */}
                <rect x="0" y="0" width="800" height="330" fill={wall.hex} />
                {/* Side Walls (perspective depth) */}
                <polygon points="0,0 110,48 110,322 0,415" fill={wall.shade} />
                <polygon points="800,0 690,48 690,322 800,415" fill={wall.shade} />
                {/* Ceiling */}
                <polygon points="0,0 800,0 690,48 110,48" fill="#FFFFFF" fillOpacity="0.88" />

                {/* Floor */}
                <polygon points="110,322 690,322 800,470 0,470" fill={wood.floor} />
                <polygon points="110,322 690,322 800,470 0,470" fill="url(#floorShade)" />
                {/* Subtle floor plank lines */}
                {[180, 270, 360, 450, 540, 630].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1={322}
                    x2={x + (x - 400) * 0.42}
                    y2={470}
                    stroke="#0F172A"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                  />
                ))}

                {/* Ambient ceiling cove light wash */}
                <polygon points="110,48 690,48 690,322 110,322" fill="url(#ambientWash)" />

                {/* Baseboard */}
                <rect x="110" y="314" width="580" height="8" fill="#FFFFFF" fillOpacity="0.55" />

                {/* Left architectural window */}
                <polygon points="26,102 88,120 88,266 26,286" fill="#F8FAFC" stroke="#FFFFFF" strokeWidth="4" />
                <line x1="57" y1="111" x2="57" y2="276" stroke="#FFFFFF" strokeWidth="3" />
                {/* Subtle window daylight cast */}
                <polygon
                  points="88,120 265,332 110,382 88,266"
                  fill={light.hex}
                  fillOpacity={0.11}
                />

                {/* Accent Wall Artwork */}
                {roomType !== 'office' && (
                  <g>
                    <rect x="332" y="102" width="136" height="106" fill="#FFFFFF" stroke={wood.metal} strokeWidth="2.5" />
                    <rect x="346" y="116" width="108" height="78" fill={wall.shade} />
                    <circle cx="400" cy="155" r="24" fill={wood.accent} fillOpacity="0.45" />
                    <line x1="364" y1="176" x2="436" y2="176" stroke={wood.metal} strokeOpacity="0.4" strokeWidth="1.5" />
                    {accentOn && <ellipse cx="400" cy="145" rx="95" ry="70" fill="url(#accentGlow)" />}
                  </g>
                )}

                {/* Rug under anchor zone */}
                <polygon
                  points="185,342 615,342 678,434 122,434"
                  fill="#F5F3EE"
                  stroke={wood.accent}
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Room-Specific Furniture Composition */}
                {roomType === 'living' && (
                  <g>
                    {/* Arc Floor Lamp (Anchor 3) */}
                    <ellipse cx="215" cy="195" rx="95" ry="95" fill="url(#lampGlow)" />
                    <path
                      d="M 162 346 L 162 150 Q 162 115 215 118 Q 252 121 258 158"
                      fill="none"
                      stroke={wood.metal}
                      strokeWidth="3.2"
                    />
                    <rect x="148" y="344" width="28" height="7" rx="3" fill={wood.metal} />
                    <path d="M 238 160 Q 258 144 278 160 Z" fill={taskOn ? light.hex : '#CBD5E1'} stroke={wood.metal} strokeWidth="1.5" />

                    {/* Main Sofa (Anchor 1) */}
                    <rect x="242" y="254" width="316" height="58" rx="14" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="228" y="274" width="28" height="58" rx="8" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="544" y="274" width="28" height="58" rx="8" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="252" y="294" width="146" height="38" rx="8" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.2" />
                    <rect x="402" y="294" width="146" height="38" rx="8" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.2" />
                    <rect x="256" y="332" width="10" height="16" fill={wood.wood} />
                    <rect x="534" y="332" width="10" height="16" fill={wood.wood} />

                    {/* Coffee Table (Anchor 2) */}
                    <ellipse cx="400" cy="382" rx="108" ry="22" fill={wood.wood} stroke="#0F172A" strokeOpacity="0.14" strokeWidth="1.5" />
                    <rect x="336" y="388" width="16" height="30" rx="4" fill={wood.wood} />
                    <rect x="448" y="388" width="16" height="30" rx="4" fill={wood.wood} />
                    {/* Ceramic vase */}
                    <ellipse cx="420" cy="374" rx="10" ry="6" fill="#FFFFFF" stroke="#CBD5E1" />
                  </g>
                )}

                {roomType === 'bedroom' && (
                  <g>
                    {/* Pendant lights (Anchor 3) */}
                    <line x1="255" y1="48" x2="255" y2="205" stroke={wood.metal} strokeWidth="2" />
                    <circle cx="255" cy="212" r="14" fill={taskOn ? light.hex : '#E2E8F0'} stroke={wood.metal} strokeWidth="1.2" />
                    <line x1="545" y1="48" x2="545" y2="205" stroke={wood.metal} strokeWidth="2" />
                    <circle cx="545" cy="212" r="14" fill={taskOn ? light.hex : '#E2E8F0'} stroke={wood.metal} strokeWidth="1.2" />
                    <ellipse cx="255" cy="220" rx="70" ry="60" fill="url(#lampGlow)" />
                    <ellipse cx="545" cy="220" rx="70" ry="60" fill="url(#lampGlow)" />

                    {/* Nightstands (Anchor 2) */}
                    <rect x="218" y="294" width="66" height="44" rx="6" fill={wood.wood} stroke="#0F172A" strokeOpacity="0.12" />
                    <rect x="516" y="294" width="66" height="44" rx="6" fill={wood.wood} stroke="#0F172A" strokeOpacity="0.12" />

                    {/* Platform Bed (Anchor 1) */}
                    <rect x="292" y="232" width="216" height="72" rx="10" fill={wood.wood} />
                    <rect x="308" y="268" width="84" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                    <rect x="408" y="268" width="84" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
                    <polygon points="292,300 508,300 536,396 264,396" fill={wood.fabric} stroke="#CBD5E1" />
                    <polygon points="264,396 536,396 536,416 264,416" fill={wood.wood} />
                  </g>
                )}

                {roomType === 'dining' && (
                  <g>
                    {/* Linear Pendant (Anchor 3) */}
                    <line x1="330" y1="48" x2="330" y2="176" stroke={wood.metal} strokeWidth="1.5" />
                    <line x1="470" y1="48" x2="470" y2="176" stroke={wood.metal} strokeWidth="1.5" />
                    <rect x="285" y="176" width="230" height="10" rx="5" fill={wood.metal} />
                    <rect x="290" y="185" width="220" height="5" rx="2" fill={taskOn ? light.hex : '#CBD5E1'} />
                    <ellipse cx="400" cy="245" rx="180" ry="70" fill="url(#lampGlow)" />

                    {/* Dining Chairs (Anchor 1) */}
                    {[278, 354, 446, 522].map((cx) => (
                      <g key={cx}>
                        <rect x={cx - 22} y={266} width="44" height="34" rx="8" fill={wood.fabric} stroke="#CBD5E1" />
                        <rect x={cx - 20} y={300} width="5" height="62" fill={wood.metal} />
                        <rect x={cx + 15} y={300} width="5" height="62" fill={wood.metal} />
                      </g>
                    ))}

                    {/* Dining Table (Anchor 2) */}
                    <polygon points="256,314 544,314 574,344 226,344" fill={wood.wood} stroke="#0F172A" strokeOpacity="0.14" />
                    <rect x="226" y="344" width="348" height="10" rx="2" fill={wood.wood} />
                    <rect x="282" y="354" width="24" height="64" rx="4" fill={wood.wood} />
                    <rect x="494" y="354" width="24" height="64" rx="4" fill={wood.wood} />
                  </g>
                )}

                {roomType === 'office' && (
                  <g>
                    {/* Wall Shelves */}
                    <rect x="210" y="128" width="160" height="8" rx="2" fill={wood.wood} />
                    <rect x="430" y="128" width="160" height="8" rx="2" fill={wood.wood} />
                    <rect x="235" y="100" width="14" height="28" fill={wood.accent} />
                    <rect x="253" y="106" width="11" height="22" fill="#FFFFFF" stroke="#CBD5E1" />
                    <rect x="456" y="98" width="36" height="30" rx="4" fill={wood.fabric} stroke="#CBD5E1" />

                    {/* Architectural Work Desk (Anchor 2) */}
                    <rect x="224" y="288" width="352" height="12" rx="3" fill={wood.wood} />
                    <rect x="242" y="300" width="12" height="72" fill={wood.metal} />
                    <rect x="546" y="300" width="12" height="72" fill={wood.metal} />

                    {/* Monitor */}
                    <rect x="366" y="232" width="76" height="44" rx="4" fill="#1E293B" />
                    <rect x="398" y="276" width="12" height="12" fill="#64748B" />

                    {/* Desk Lamp (Anchor 3) */}
                    <ellipse cx="282" cy="240" rx="78" ry="62" fill="url(#lampGlow)" />
                    <line x1="262" y1="288" x2="274" y2="238" stroke={wood.metal} strokeWidth="2.8" />
                    <path d="M 262 238 Q 280 220 298 238 Z" fill={taskOn ? light.hex : '#CBD5E1'} stroke={wood.metal} />

                    {/* Lounge / Task Chair (Anchor 1) */}
                    <rect x="364" y="314" width="76" height="58" rx="14" fill={wood.fabric} stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="398" y="372" width="8" height="28" fill={wood.metal} />
                    <line x1="376" y1="400" x2="428" y2="400" stroke={wood.metal} strokeWidth="3.5" />
                  </g>
                )}

                {/* Overall subtle brightness dimming overlay */}
                <rect
                  x="0"
                  y="0"
                  width="800"
                  height="470"
                  fill="#0F172A"
                  fillOpacity={Math.max(0, 0.36 - layerOpacity * 0.36)}
                  pointerEvents="none"
                />

                {/* Dimension & Clearance Overlay */}
                {showDimensions && (
                  <g>
                    <line x1="122" y1="448" x2="678" y2="448" stroke="#0F172A" strokeWidth="1.4" strokeDasharray="5 4" />
                    <rect x="306" y="436" width="188" height="24" rx="12" fill="#0F172A" />
                    <text x="400" y="452" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                      Rug {metrics.rugSize.split(' (')[0]} · {roomArea} m²
                    </text>

                    <rect x="526" y="64" width="150" height="28" rx="14" fill="#FFFFFF" fillOpacity="0.92" stroke="#CBD5E1" />
                    <text x="601" y="82" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                      {kelvin}K · {metrics.totalLumens} lm
                    </text>
                  </g>
                )}
              </svg>

              {/* Layer Dimmer Toggles */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex flex-wrap gap-2">
                  {[
                    { key: 'ambient', label: `Ambient (${metrics.ambientLumens} lm)`, on: ambientOn, toggle: () => setAmbientOn((v) => !v) },
                    { key: 'task', label: `Task (${metrics.taskLumens} lm)`, on: taskOn, toggle: () => setTaskOn((v) => !v) },
                    { key: 'accent', label: `Accent (${metrics.accentLumens} lm)`, on: accentOn, toggle: () => setAccentOn((v) => !v) },
                  ].map((layer) => (
                    <button
                      key={layer.key}
                      type="button"
                      onClick={layer.toggle}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        layer.on
                          ? 'bg-[#0F172A] text-white'
                          : 'border border-slate-300 bg-white text-slate-500 line-through'
                      }`}
                    >
                      {layer.label}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-slate-500">{light.moodLabel}</span>
              </div>
            </div>

            {/* Viral PNG Card Export & Share */}
            <ResultCardShareBar spec={cardSpec} />
          </div>

          {/* Right: Controls & Blueprint Output */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6">
              {/* Room Type */}
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Room Type
                </label>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {ROOM_TYPES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoomType(r.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                        roomType === r.id
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F172A]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Room Area */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Room Area
                  </label>
                  <span className="text-xs font-bold text-[#0F172A]">
                    {roomArea} m² ({metrics.sqft} sq ft)
                  </span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={55}
                  value={roomArea}
                  onChange={(e) => setRoomArea(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F172A]"
                />
              </div>

              {/* Lighting Color Temperature */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Lighting Temperature (Kelvin)
                  </label>
                  <span className="text-xs font-bold text-[#0F172A]">{kelvin}K</span>
                </div>
                <input
                  type="range"
                  min={2700}
                  max={6500}
                  step={100}
                  value={kelvin}
                  onChange={(e) => setKelvin(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F172A]"
                />
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {KELVIN_PRESETS.map((p) => (
                    <button
                      key={p.k}
                      type="button"
                      onClick={() => setKelvin(p.k)}
                      className={`rounded-lg border px-2 py-1.5 text-center transition cursor-pointer ${
                        kelvin === p.k
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#0F172A]'
                      }`}
                    >
                      <span className="block text-[11px] font-bold">{p.label}</span>
                      <span className="block text-[9px] opacity-75">{p.desc.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Wall Tone Swatches */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Wall Tone
                  </label>
                  <span className="text-[11px] font-medium text-slate-600">
                    {wall.name} · {wall.undertone}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {WALL_TONES.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWallId(w.id)}
                      className={`flex items-center gap-2 rounded-xl border p-2 text-left transition cursor-pointer ${
                        wallId === w.id
                          ? 'border-[#0F172A] bg-white ring-1 ring-[#0F172A]'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                      }`}
                    >
                      <span
                        className="h-5 w-5 shrink-0 rounded-full border border-slate-300"
                        style={{ backgroundColor: w.hex }}
                      />
                      <span className="truncate text-[10px] font-semibold text-[#0F172A]">
                        {w.name.split(' ')[1] || w.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Wood & Material Pairing */}
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Wood &amp; Material Pairing
                </label>
                <div className="mt-2 space-y-1.5">
                  {WOOD_PAIRINGS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setWoodId(p.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                        woodId === p.id
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#0F172A]'
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className="flex items-center gap-1">
                        {[p.wood, p.fabric, p.metal].map((hex) => (
                          <span
                            key={hex}
                            className="h-3.5 w-3.5 rounded-full border border-white/60"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Style & Budget */}
              <div>
                <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Style Archetype
                </label>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {STYLES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStyle(s)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                        style === s
                          ? 'bg-[#0F172A] text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0F172A]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    3-Anchor Furniture Budget
                  </label>
                  <span className="text-xs font-bold text-[#0F172A]">{formatUsd(budget)}</span>
                </div>
                <input
                  type="range"
                  min={1500}
                  max={15000}
                  step={250}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F172A]"
                />
              </div>
            </div>

            {/* Computed Blueprint Summary */}
            <div className="rounded-3xl border border-[#0F172A] bg-[#0F172A] p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Architectural Spec Summary
                  </p>
                  <h2 className="mt-1 text-xl font-bold">{metrics.harmonyScore}/100 Harmony</h2>
                </div>
                <span className="rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold text-slate-200">
                  {metrics.activeLayers}/3 Layers On
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">Anchor 1 (45%)</p>
                  <p className="mt-0.5 text-sm font-bold">{formatUsd(metrics.alloc1)}</p>
                  <p className="text-[10px] text-slate-300">{roomMeta.anchor1}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">Anchor 2 (25%)</p>
                  <p className="mt-0.5 text-sm font-bold">{formatUsd(metrics.alloc2)}</p>
                  <p className="text-[10px] text-slate-300">{roomMeta.anchor2}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">Anchor 3 (15%)</p>
                  <p className="mt-0.5 text-sm font-bold">{formatUsd(metrics.alloc3)}</p>
                  <p className="text-[10px] text-slate-300">{roomMeta.anchor3}</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-300">Rug &amp; Textiles (15%)</p>
                  <p className="mt-0.5 text-sm font-bold">{formatUsd(metrics.alloc4)}</p>
                  <p className="text-[10px] text-slate-300">{metrics.rugSize}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-1.5 border-t border-white/15 pt-4 text-xs text-slate-200">
                {roomMeta.clearances.map((c) => (
                  <li key={c}>&bull; {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Related RoomHelper Guides */}
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-lg font-bold tracking-tight text-[#0F172A]">
            Deep-Dive Interior &amp; Lighting Guides
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ROOMHELPER_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/roomhelper/${guide.slug}`}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition hover:border-[#0F172A] hover:bg-white"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {guide.category}
                </p>
                <p className="mt-1 text-sm font-bold text-[#0F172A]">{guide.h1} &rarr;</p>
              </Link>
            ))}
          </div>
        </section>

        <HelperSuiteMesh current="room" />
      </main>
    </div>
  );
}
