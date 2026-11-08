'use client';

import React, { useState } from 'react';
import { MapPin, Compass, Anchor, ArrowRight, Info, ShieldCheck } from 'lucide-react';

interface RouteWaypoint {
  id: string;
  name: string;
  region: string;
  period: string;
  coordinates: { x: number; y: number }; // SVG percentage coordinates
  summary: string;
  historicalSignificance: string;
  evidenceType: 'Archaeological & Textual' | 'Oral & Poetic (Qissa-i Sanjan)';
}

const waypoints: RouteWaypoint[] = [
  {
    id: 'khorasan',
    name: 'Khorasan & Pars',
    region: 'Ancient Persia (Modern Iran)',
    period: 'c. 7th – 8th Cent. CE',
    coordinates: { x: 22, y: 22 },
    summary: 'The historic heartland of Zoroastrian culture. As the Sasanian empire dissolved, faithful Zoroastrians preserved sacred liturgical manuscripts and the consecrated embers of the Fire of Bahram in remote mountainous havens before migrating south.',
    historicalSignificance: 'Confirmed by contemporary Pahlavi literature, stone rock reliefs, and numismatic hoards.',
    evidenceType: 'Archaeological & Textual',
  },
  {
    id: 'hormuz',
    name: 'Port of Hormuz',
    region: 'Strait of Hormuz, Persian Gulf',
    period: 'c. 8th Cent. CE (15-year stay)',
    coordinates: { x: 34, y: 48 },
    summary: 'The refugees gathered at the major maritime crossroads of Hormuz. For 15 years, community elders lived here, observing continuous regional shifts before commissioning traditional wooden dhows equipped for an ocean crossing.',
    historicalSignificance: 'Documented in Persian maritime chronicles and Bahman Kaikobad\'s Qissa-i Sanjan.',
    evidenceType: 'Archaeological & Textual',
  },
  {
    id: 'diu',
    name: 'Isle of Diu',
    region: 'Kathiawar Coast, Gujarat',
    period: 'c. 917 – 936 CE (19-year stay)',
    coordinates: { x: 62, y: 64 },
    summary: 'Navigating across the Arabian Sea along ancient spice-trade routes, the dhows anchored off the island of Diu. The refugees established temporary settlements for nearly nineteen years before reading astronomical omens and seeking permanent sanctuary on the mainland.',
    historicalSignificance: 'Parsi oral history identifies Diu as the crucial landfall off the Gulf of Khambhat.',
    evidenceType: 'Oral & Poetic (Qissa-i Sanjan)',
  },
  {
    id: 'sanjan',
    name: 'Port of Sanjan',
    region: 'Southern Gujarat Coast, India',
    period: 'c. 936 CE (Historic Landing)',
    coordinates: { x: 72, y: 72 },
    summary: 'The historic landing under the leadership of Dastur Neryosang Dhaval. Local ruler Jadi Rana granted sanctuary after the famous dialogue of "Sugar in Milk", founding the first Atash Behram on Indian soil (Iranshah).',
    historicalSignificance: 'Excavations by the Archaeological Survey of India (ASI) at Sanjan have uncovered ancient Dakhmas, Persian glazed ceramics, and glass coins confirming 8th-to-10th-century Parsi settlement.',
    evidenceType: 'Archaeological & Textual',
  },
  {
    id: 'navsari-mumbai',
    name: 'Navsari, Surat & Bombay',
    region: 'Western Indian Seaboard',
    period: '12th – 20th Cent. CE',
    coordinates: { x: 74, y: 84 },
    summary: 'The community expanded into Navsari (the spiritual capital), Surat (global maritime commerce), and Mumbai (industrial, legal, and philanthropic foundation of modern India).',
    historicalSignificance: 'Birthplace of modern Indian industry (Tata), maritime shipbuilding (Wadia), and legislative democracy (Dadabhai Naoroji).',
    evidenceType: 'Archaeological & Textual',
  },
];

export default function InteractiveMigrationMap() {
  const [activePoint, setActivePoint] = useState<RouteWaypoint>(waypoints[3]); // default to Sanjan

  return (
    <div className="rounded-3xl overflow-hidden bg-parsi-indigo-deep border-2 border-parsi-gold/40 shadow-2xl text-parsi-ivory">
      
      {/* Top Map Header */}
      <div className="p-6 sm:p-8 bg-parsi-indigo border-b border-parsi-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-parsi-gold text-xs font-semibold uppercase tracking-widest">
            <Compass className="w-4 h-4 text-parsi-orange" />
            <span>Interactive Cartographic Reconstruction</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            The Maritime Route Across the Arabian Sea
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-parsi-ivory/70">
          <span className="w-2.5 h-2.5 rounded-full bg-parsi-orange animate-ping" />
          <span>Click any waypoint marker to inspect historical data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Left: The Styled SVG Map Canvas */}
        <div className="lg:col-span-7 p-6 sm:p-8 relative bg-gradient-to-b from-[#18162e] to-[#121024] flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
          
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full max-w-lg filter drop-shadow-lg"
          >
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D8AA55" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#C66B35" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#D8AA55" stopOpacity="1" />
              </linearGradient>

              {/* Water Wave Pattern */}
              <pattern id="seaPattern" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 0 5 Q 2.5 3 5 5 T 10 5" fill="none" stroke="#25234A" strokeWidth="0.3" opacity="0.6" />
              </pattern>
            </defs>

            {/* Sea Background with subtle wave grid */}
            <rect width="100" height="100" fill="#15132b" />
            <rect width="100" height="100" fill="url(#seaPattern)" />

            {/* Stylized Landmasses (Persian Coastline & Indian Subcontinent) */}
            {/* Ancient Persia Outline */}
            <path
              d="M 5,5 L 45,5 L 42,28 L 36,44 L 26,48 L 10,40 Z"
              fill="#222044"
              stroke="#D8AA55"
              strokeWidth="0.5"
              strokeDasharray="1,1"
              opacity="0.85"
            />
            <text x="18" y="15" fill="#D8AA55" opacity="0.6" fontSize="3" fontFamily="serif" fontWeight="bold">
              ANCIENT PERSIA (IRAN)
            </text>

            {/* Indian Western Coastline */}
            <path
              d="M 55,40 L 72,40 L 80,50 L 78,65 L 75,76 L 76,95 L 60,95 L 65,72 L 58,62 Z"
              fill="#222044"
              stroke="#D8AA55"
              strokeWidth="0.5"
              strokeDasharray="1,1"
              opacity="0.85"
            />
            <text x="74" y="55" fill="#D8AA55" opacity="0.6" fontSize="3" fontFamily="serif" fontWeight="bold">
              GUJARAT & MAHARASHTRA
            </text>

            {/* Arabian Sea Label */}
            <text x="35" y="75" fill="#EDE5D7" opacity="0.25" fontSize="3.5" fontFamily="serif" fontStyle="italic">
              Arabian Sea (Sindhu Sagar)
            </text>

            {/* Persian Gulf Label */}
            <text x="14" y="34" fill="#EDE5D7" opacity="0.25" fontSize="2.2" fontStyle="italic">
              Persian Gulf
            </text>

            {/* Voyage Trajectory Line */}
            <path
              d="M 22,22 Q 28,38 34,48 T 62,64 T 72,72 T 74,84"
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="1.2"
              strokeDasharray="2,1.5"
              className="animate-pulse"
            />

            {/* Ship Icon along the trajectory */}
            <g transform="translate(48, 56) scale(0.6)">
              <polygon points="0,4 10,4 8,8 2,8" fill="#C66B35" />
              <polygon points="5,0 5,4 8,4" fill="#D8AA55" />
            </g>

            {/* Waypoints */}
            {waypoints.map((wp) => {
              const isSelected = activePoint.id === wp.id;
              return (
                <g
                  key={wp.id}
                  onClick={() => setActivePoint(wp)}
                  className="cursor-pointer group"
                >
                  {/* Pulse ring for active */}
                  {isSelected && (
                    <circle
                      cx={wp.coordinates.x}
                      cy={wp.coordinates.y}
                      r="4.5"
                      fill="none"
                      stroke="#C66B35"
                      strokeWidth="0.5"
                      className="animate-ping"
                    />
                  )}

                  {/* Marker Dot */}
                  <circle
                    cx={wp.coordinates.x}
                    cy={wp.coordinates.y}
                    r={isSelected ? "3" : "2"}
                    fill={isSelected ? "#C66B35" : "#D8AA55"}
                    stroke="#ffffff"
                    strokeWidth="0.6"
                    className="transition-all duration-300 group-hover:scale-125"
                  />

                  {/* Label */}
                  <text
                    x={wp.coordinates.x + 3.5}
                    y={wp.coordinates.y + 1}
                    fill={isSelected ? "#FFFFFF" : "#D8AA55"}
                    fontSize="2.4"
                    fontFamily="serif"
                    fontWeight={isSelected ? "bold" : "normal"}
                  >
                    {wp.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Map Compass Rose Overlay */}
          <div className="absolute bottom-4 left-4 p-2 rounded-xl bg-parsi-indigo/80 border border-parsi-gold/30 text-xs font-mono text-parsi-gold flex items-center gap-2 pointer-events-none">
            <Compass className="w-4 h-4 text-parsi-orange" />
            <span>N 20° – 36° / E 56° – 74°</span>
          </div>
        </div>

        {/* Right: Waypoint Detailed Narrative Pane */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-parsi-indigo flex flex-col justify-between space-y-6 border-t lg:border-t-0 lg:border-l border-parsi-gold/20">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-parsi-indigo-light pb-3">
              <span className="text-xs uppercase tracking-wider text-parsi-orange font-bold">
                {activePoint.period}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                activePoint.evidenceType.includes('Archaeological')
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/50'
                  : 'bg-amber-950 text-amber-300 border border-amber-700/50'
              }`}>
                {activePoint.evidenceType}
              </span>
            </div>

            <div>
              <span className="text-xs text-parsi-gold block uppercase tracking-wider">
                {activePoint.region}
              </span>
              <h4 className="font-serif text-2xl font-bold text-white mt-0.5">
                {activePoint.name}
              </h4>
            </div>

            <p className="text-sm text-parsi-ivory/85 leading-relaxed font-sans">
              {activePoint.summary}
            </p>

            <div className="p-4 rounded-xl bg-parsi-indigo-deep/80 border border-parsi-gold/30 space-y-1.5 text-xs">
              <strong className="text-parsi-gold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-parsi-orange" />
                <span>Historical Context & Archaeological Corroboration:</span>
              </strong>
              <p className="text-parsi-ivory/70 leading-relaxed font-sans">
                {activePoint.historicalSignificance}
              </p>
            </div>
          </div>

          {/* Quick Selection Navigation */}
          <div className="pt-4 border-t border-parsi-indigo-light">
            <span className="text-[11px] text-parsi-gold/70 uppercase tracking-wider block mb-2 font-semibold">
              Select Waypoint:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {waypoints.map((wp) => (
                <button
                  key={wp.id}
                  onClick={() => setActivePoint(wp)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    activePoint.id === wp.id
                      ? 'bg-parsi-orange text-white font-bold shadow-sm'
                      : 'bg-parsi-indigo-deep text-parsi-ivory/70 hover:text-white hover:bg-parsi-indigo-light'
                  }`}
                >
                  {wp.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

