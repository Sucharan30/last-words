'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Compass, RotateCcw, ZoomIn, ZoomOut, ShieldCheck, Play } from 'lucide-react';

interface RouteWaypoint {
  id: string;
  order: number;
  name: string;
  region: string;
  period: string;
  coordinates: { x: number; y: number };
  summary: string;
  historicalSignificance: string;
  evidenceType: 'Archaeological and Textual' | 'Traditional Account (Qissa-i Sanjan)';
}

const waypoints: RouteWaypoint[] = [
  {
    id: 'khorasan',
    order: 1,
    name: 'Khorasan and Pars',
    region: 'Persia (Modern Iran)',
    period: '7th to 8th Century CE',
    coordinates: { x: 22, y: 24 },
    summary:
      'Following the fall of the Sasanian Empire, Zoroastrian communities safeguarded sacred manuscripts and consecrated fire in Khorasan before moving southward toward the Persian Gulf.',
    historicalSignificance:
      'Contextualised by early Middle Persian (Pahlavi) texts and regional historical records.',
    evidenceType: 'Archaeological and Textual',
  },
  {
    id: 'hormuz',
    order: 2,
    name: 'Port of Hormuz',
    region: 'Strait of Hormuz, Persian Gulf',
    period: 'Traditional Account: 15-Year Stay',
    coordinates: { x: 35, y: 47 },
    summary:
      'According to the Qissa-i Sanjan, Zoroastrian families gathered at the port of Hormuz for fifteen years before setting sail across the Arabian Sea in wooden vessels.',
    historicalSignificance:
      'Hormuz served as a documented maritime junction linking Iranian ports with western India.',
    evidenceType: 'Traditional Account (Qissa-i Sanjan)',
  },
  {
    id: 'diu',
    order: 3,
    name: 'Isle of Diu',
    region: 'Kathiawar Coast, Gujarat',
    period: 'Traditional Account: 19-Year Stay',
    coordinates: { x: 61, y: 63 },
    summary:
      'Sailing east along Arabian Sea trade lanes, the migrants reached the island of Diu off southern Gujarat, where traditional accounts record a nineteen-year stay before seeking mainland refuge.',
    historicalSignificance:
      'Diu appears in the Qissa-i Sanjan as the community\'s intermediate harbour prior to Sanjan.',
    evidenceType: 'Traditional Account (Qissa-i Sanjan)',
  },
  {
    id: 'sanjan',
    order: 4,
    name: 'Port of Sanjan',
    region: 'Southern Gujarat, India',
    period: 'Debated Dates (c. 716, 785, or 936 CE)',
    coordinates: { x: 72, y: 71 },
    summary:
      'Led by Dastur Neryosang Dhaval in traditional narrative, refugees received sanctuary from local ruler Jadi Rana, agreed to five cultural conditions, and consecrated the Iranshah sacred fire.',
    historicalSignificance:
      '2002 to 2004 excavations at Sanjan uncovered an active 8th-to-14th-century port city, Persian Gulf ceramics, coins, and an early Parsi Dakhma.',
    evidenceType: 'Archaeological and Textual',
  },
  {
    id: 'navsari-mumbai',
    order: 5,
    name: 'Navsari, Surat and Bombay',
    region: 'Gujarat and Maharashtra',
    period: '16th to 20th Century CE',
    coordinates: { x: 74, y: 84 },
    summary:
      'From Sanjan, the community expanded to Navsari (a major priestly centre), Surat, and later Bombay (Mumbai), playing prominent roles in shipbuilding, industry, law, science, and philanthropy.',
    historicalSignificance:
      'Well documented in colonial and modern Indian archival records, trusts, and civic institutions.',
    evidenceType: 'Archaeological and Textual',
  },
];

export default function InteractiveMigrationMap() {
  const [activePoint, setActivePoint] = useState<RouteWaypoint>(waypoints[3]);
  const [zoom, setZoom] = useState<number>(1);
  const [routeDrawn, setRouteDrawn] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Trigger purposeful route drawing once when map enters viewport
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRouteDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRouteDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleReplayRoute = () => {
    setRouteDrawn(false);
    setTimeout(() => {
      setRouteDrawn(true);
    }, 60);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(1))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))));
  const handleResetView = () => {
    setZoom(1);
    setActivePoint(waypoints[3]);
  };

  return (
    <div
      ref={containerRef}
      className="rounded-3xl overflow-hidden bg-heritage-beige border-2 border-heritage-gold/60 shadow-warm-lg text-heritage-charcoal"
    >
      {/* Map Header & Controls */}
      <div className="p-5 sm:p-7 bg-heritage-beige-dark border-b border-heritage-gold/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-heritage-red font-display text-xs uppercase tracking-widest">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Interactive Cartographic Reconstruction</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-heritage-charcoal">
            Historical Migration Route: Persia to Gujarat
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Map Controls">
          <button
            type="button"
            onClick={handleReplayRoute}
            className="px-3 py-1.5 rounded-lg bg-heritage-charcoal text-heritage-gold hover:bg-heritage-overlay font-display text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Replay Route</span>
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            disabled={zoom >= 1.6}
            className="p-2 rounded-lg bg-heritage-beige border border-heritage-gold/50 text-heritage-charcoal hover:bg-heritage-gold/30 disabled:opacity-40 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            disabled={zoom <= 1}
            className="p-2 rounded-lg bg-heritage-beige border border-heritage-gold/50 text-heritage-charcoal hover:bg-heritage-gold/30 disabled:opacity-40 transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset map view"
            className="px-3 py-1.5 rounded-lg bg-heritage-beige border border-heritage-gold/50 text-heritage-charcoal hover:bg-heritage-gold/30 font-display text-xs uppercase tracking-wider flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Antique Parchment SVG Map Canvas */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-heritage-beige relative overflow-hidden flex flex-col justify-between min-h-[380px] sm:min-h-[460px]">
          <div className="w-full overflow-hidden rounded-2xl border border-heritage-gold/50 bg-heritage-beige-dark/45">
            <svg
              viewBox="0 0 100 100"
              role="img"
              aria-label="Antique parchment map illustrating the Parsi migration route from Khorasan and Hormuz across the Arabian Sea to Diu, Sanjan, and Bombay"
              className="w-full h-auto max-h-[420px] transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})`, transformOrigin: '52% 55%' }}
            >
              <defs>
                <pattern id="parchmentGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#C9A227" strokeWidth="0.18" opacity="0.45" />
                </pattern>
              </defs>

              {/* Antique Parchment Ocean Backdrop */}
              <rect width="100" height="100" fill="#F5E9D7" />
              <rect width="100" height="100" fill="url(#parchmentGrid)" />

              {/* Decorative Double Parchment Frame */}
              <rect x="1.5" y="1.5" width="97" height="97" fill="none" stroke="#C9A227" strokeWidth="0.45" />
              <rect x="2.8" y="2.8" width="94.4" height="94.4" fill="none" stroke="#1E1E1E" strokeWidth="0.2" opacity="0.35" />

              {/* Landmass: Ancient Persia */}
              <path
                d="M 4,4 L 46,4 L 43,27 L 37,43 L 26,48 L 10,39 L 4,28 Z"
                fill="#E8D5B5"
                stroke="#1E1E1E"
                strokeOpacity="0.45"
                strokeWidth="0.55"
              />
              <text x="10" y="14" fill="#1E1E1E" opacity="0.75" fontSize="3.1" fontFamily="EB Garamond, Georgia, serif" fontWeight="600">
                PERSIA (IRAN)
              </text>

              {/* Landmass: Western Coast of India */}
              <path
                d="M 55,39 L 76,39 L 84,49 L 80,64 L 76,77 L 78,96 L 63,96 L 66,73 L 58,62 Z"
                fill="#E8D5B5"
                stroke="#1E1E1E"
                strokeOpacity="0.45"
                strokeWidth="0.55"
              />
              <text x="72" y="52" fill="#1E1E1E" opacity="0.75" fontSize="2.8" fontFamily="EB Garamond, Georgia, serif" fontWeight="600">
                GUJARAT &amp;
              </text>
              <text x="72" y="56" fill="#1E1E1E" opacity="0.75" fontSize="2.8" fontFamily="EB Garamond, Georgia, serif" fontWeight="600">
                KONKAN COAST
              </text>

              {/* Water Labels */}
              <text x="30" y="76" fill="#1E1E1E" opacity="0.5" fontSize="3.3" fontFamily="EB Garamond, Georgia, serif" fontStyle="italic">
                Arabian Sea
              </text>
              <text x="13" y="34" fill="#1E1E1E" opacity="0.5" fontSize="2.4" fontFamily="EB Garamond, Georgia, serif" fontStyle="italic">
                Persian Gulf
              </text>

              {/* Route Path (draws on reveal or replay; no idle infinite pulsing) */}
              <path
                d="M 22,24 Q 29,37 35,47 T 61,63 T 72,71 T 74,84"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.5"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={routeDrawn ? 0 : 100}
                style={{ transition: 'stroke-dashoffset 1.4s ease-in-out' }}
              />

              {/* Keyboard-Accessible Waypoint Markers */}
              {waypoints.map((wp) => {
                const isSelected = activePoint.id === wp.id;
                return (
                  <g
                    key={wp.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select waypoint ${wp.order}: ${wp.name}`}
                    aria-pressed={isSelected}
                    onClick={() => setActivePoint(wp)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePoint(wp);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        cx={wp.coordinates.x}
                        cy={wp.coordinates.y}
                        r="4.2"
                        fill="none"
                        stroke="#A62B1F"
                        strokeWidth="0.6"
                      />
                    )}
                    <circle
                      cx={wp.coordinates.x}
                      cy={wp.coordinates.y}
                      r={isSelected ? '2.8' : '2.1'}
                      fill={isSelected ? '#A62B1F' : '#E8731A'}
                      stroke="#1E1E1E"
                      strokeWidth="0.5"
                    />
                    <text
                      x={wp.coordinates.x + 3.4}
                      y={wp.coordinates.y + 1}
                      fill={isSelected ? '#A62B1F' : '#1E1E1E'}
                      fontSize={isSelected ? '2.7' : '2.4'}
                      fontFamily="EB Garamond, Georgia, serif"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {wp.order}. {wp.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Clear Legend */}
          <div className="mt-4 pt-3 border-t border-heritage-beige-dark flex flex-wrap items-center justify-between gap-3 text-xs text-heritage-charcoal/85 font-sans">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-heritage-red border border-heritage-charcoal inline-block" />
                Selected Waypoint
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-heritage-orange border border-heritage-charcoal inline-block" />
                Migration Stop
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-5 h-0.5 bg-heritage-gold inline-block" />
                Maritime Route
              </span>
            </div>
            <span className="font-mono text-[11px] text-heritage-charcoal/70">
              Zoom: {Math.round(zoom * 100)}%
            </span>
          </div>
        </div>

        {/* Selected-Marker Information Panel */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-heritage-beige-dark/55 flex flex-col justify-between space-y-6 border-t lg:border-t-0 lg:border-l border-heritage-gold/40">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-heritage-gold/35 pb-3">
              <span className="font-display text-xs uppercase tracking-wider text-heritage-red">
                Stop {activePoint.order} of {waypoints.length} | {activePoint.period}
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-heritage-charcoal text-heritage-gold">
                {activePoint.evidenceType}
              </span>
            </div>

            <div>
              <span className="font-display text-xs uppercase tracking-widest text-heritage-charcoal/70 block">
                {activePoint.region}
              </span>
              <h4 className="font-serif text-3xl font-medium text-heritage-charcoal mt-0.5">
                {activePoint.name}
              </h4>
            </div>

            <p className="text-sm sm:text-base text-heritage-charcoal/90 leading-relaxed font-sans">
              {activePoint.summary}
            </p>

            <div className="p-4 rounded-xl bg-heritage-beige border border-heritage-gold/45 space-y-1.5 text-xs">
              <strong className="text-heritage-red font-display uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Historical and Archaeological Notes</span>
              </strong>
              <p className="text-heritage-charcoal/85 leading-relaxed font-sans">
                {activePoint.historicalSignificance}
              </p>
            </div>
          </div>

          {/* Waypoint Quick Selector Buttons */}
          <div className="pt-4 border-t border-heritage-gold/35">
            <span className="font-display text-xs uppercase tracking-wider text-heritage-charcoal/75 block mb-2">
              Jump to Waypoint:
            </span>
            <div className="flex flex-wrap gap-2">
              {waypoints.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => setActivePoint(wp)}
                  className={`px-3 py-1.5 rounded-lg font-display text-xs uppercase tracking-wider transition-colors ${
                    activePoint.id === wp.id
                      ? 'bg-heritage-red text-heritage-beige shadow-sm'
                      : 'bg-heritage-beige text-heritage-charcoal border border-heritage-gold/40 hover:bg-heritage-gold/30'
                  }`}
                >
                  {wp.order}. {wp.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
