import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface ProjectFrameProps {
  slug: string;
  compact?: boolean;
  interactive?: boolean;
}

function ApertureMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#18181b" stroke="#bc827a" strokeOpacity="0.45" strokeWidth="1.5" />
      <g transform="translate(32 32)">
        {[0, 60, 120, 180, 240, 300].map((angle, idx) => (
          <path
            key={angle}
            d="M 0 -24 L 16 -10 L 6 1 L -8 -7 Z"
            fill={idx % 2 === 0 ? '#fff4f0' : '#bc827a'}
            fillOpacity={idx % 2 === 0 ? 0.92 : 0.85}
            transform={`rotate(${angle})`}
          />
        ))}
        <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#c23131" />
        <text
          x="0"
          y="3.5"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="700"
          fontSize="7.5"
          fill="#fff4f0"
        >
          DM
        </text>
      </g>
    </svg>
  );
}

function PdfMark() {
  return (
    <svg viewBox="0 0 64 64" className="h-6 w-6 shrink-0" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
      <path d="M16 14 H39 L48 23 V42 A3 3 0 0 1 45 45 H19 A3 3 0 0 1 16 42 Z" fill="#F8FAFC" />
      <path d="M39 14 V23 H48 Z" fill="#4F46E5" />
      <text
        x="32"
        y="34"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="12"
      >
        <tspan fill="#0F172A">D</tspan>
        <tspan fill="#4F46E5">M</tspan>
      </text>
      <rect x="19" y="47" width="26" height="9" rx="4.5" fill="#4F46E5" />
      <text
        x="32"
        y="53.5"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="5.8"
        fill="#FFFFFF"
      >
        PDF
      </text>
    </svg>
  );
}

const IMAGE_CATEGORIES = [
  { name: 'Develop', label: 'Exposure', value: '+0.4 EV', progress: '68%' },
  { name: 'Frame', label: 'Aspect', value: '4:5', progress: '80%' },
  { name: 'Convert', label: 'WebP', value: '88%', progress: '88%' },
  { name: 'Create', label: 'Layers', value: '3 pages', progress: '54%' },
  { name: 'Protect', label: 'Watermark', value: '42% opacity', progress: '42%' },
  { name: 'Inspect', label: 'OCR', value: 'EN + TR', progress: '100%' },
];

function DmImageEditorFrame({ compact, interactive }: { compact: boolean; interactive: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [splitPos, setSplitPos] = useState(52);
  const [activeCategory, setActiveCategory] = useState(0);

  const bg = isDark ? '#151211' : '#fff4f0';
  const surface = isDark ? '#1e1a18' : '#f3eed9';
  const card = isDark ? '#26211f' : '#ffffff';
  const border = isDark ? 'rgba(255,244,240,0.11)' : 'rgba(43,26,23,0.11)';
  const ink = isDark ? '#fff4f0' : '#2b1a17';
  const muted = isDark ? 'rgba(255,244,240,0.62)' : 'rgba(43,26,23,0.6)';

  const tools = [
    'Photo Editor',
    'Passport / ID',
    'Palette Extractor',
    'OCR (EN + TR)',
    'Object Eraser',
    'GIF Maker',
  ];

  const currentCat = IMAGE_CATEGORIES[activeCategory];

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9.5]'}`}
      style={{ backgroundColor: bg, borderColor: border, color: ink }}
    >
      {/* Top chrome */}
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{ backgroundColor: surface, borderColor: border }}
      >
        <div className="flex items-center gap-2.5">
          <ApertureMark />
          <span className="text-xs font-semibold tracking-tight sm:text-sm">DM Image Editor</span>
        </div>
        <div className="hidden items-center gap-1.5 sm:flex">
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-medium"
            style={{ backgroundColor: card, border: `1px solid ${border}`, color: muted }}
          >
            EN / TR
          </span>
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: '#c23131', color: '#fff4f0' }}
          >
            Export .png
          </span>
        </div>
      </div>

      {/* Main studio body */}
      <div className="grid h-[calc(100%-45px)] grid-cols-12">
        {/* Left rail */}
        <div
          className="col-span-4 flex flex-col justify-between border-r p-2.5 sm:col-span-3 sm:p-3"
          style={{ backgroundColor: surface, borderColor: border }}
        >
          <div className="space-y-1">
            {IMAGE_CATEGORIES.map((cat, idx) => {
              const isSelected = idx === activeCategory;
              if (!interactive) {
                return (
                  <div
                    key={cat.name}
                    className="flex items-center justify-between rounded-md px-2 py-1 text-[10px] font-medium sm:text-[11px]"
                    style={{
                      backgroundColor: isSelected ? 'rgba(194, 49, 49, 0.16)' : 'transparent',
                      color: isSelected ? '#c23131' : muted,
                    }}
                  >
                    <span>{cat.name}</span>
                    {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#c23131]" />}
                  </div>
                );
              }
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCategory(idx)}
                  aria-pressed={isSelected}
                  className="flex w-full cursor-pointer items-center justify-between rounded-md px-2 py-1 text-left text-[10px] font-medium transition-colors sm:text-[11px]"
                  style={{
                    backgroundColor: isSelected ? 'rgba(194, 49, 49, 0.18)' : 'transparent',
                    color: isSelected ? (isDark ? '#ff8b80' : '#b22929') : muted,
                  }}
                >
                  <span>{cat.name}</span>
                  {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#c23131]" />}
                </button>
              );
            })}
          </div>

          {!compact && (
            <div className="hidden space-y-1 border-t pt-2 sm:block" style={{ borderColor: border }}>
              <div className="flex justify-between text-[9px] font-medium" style={{ color: muted }}>
                <span>{currentCat.label}</span>
                <span>{currentCat.value}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: border }}>
                <div
                  className="h-full rounded-full bg-[#c23131] transition-[width] duration-200"
                  style={{ width: currentCat.progress }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Canvas + tool grid */}
        <div className="col-span-8 flex flex-col gap-2.5 p-2.5 sm:col-span-9 sm:gap-3 sm:p-4">
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border p-2.5 sm:p-3"
            style={{ backgroundColor: card, borderColor: border }}
          >
            {/* Interactive split before/after darkroom landscape */}
            <div
              className="relative h-full w-full overflow-hidden rounded-md border select-none"
              style={{ borderColor: border }}
            >
              {/* After (warm graded) */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(155deg, #2b1815 0%, #7d4034 38%, #c9816d 70%, #f5ead4 100%)',
                }}
              />
              <svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                <circle cx="258" cy="48" r="24" fill="#fff3e0" fillOpacity="0.92" />
                <path d="M0 140 L72 86 L132 118 L205 68 L280 124 L360 92 L360 180 L0 180 Z" fill="#4a241e" fillOpacity="0.72" />
                <path d="M0 156 L94 114 L178 142 L254 98 L360 146 L360 180 L0 180 Z" fill="#1e1210" fillOpacity="0.88" />
              </svg>

              {/* Before (muted monochrome clipped to splitPos) */}
              <div
                className="absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(155deg, #2d2c2b 0%, #64615e 40%, #a5a09a 72%, #d8d5cf 100%)',
                  }}
                />
                <svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
                  <circle cx="258" cy="48" r="24" fill="#eceae6" fillOpacity="0.8" />
                  <path d="M0 140 L72 86 L132 118 L205 68 L280 124 L360 92 L360 180 L0 180 Z" fill="#44423f" fillOpacity="0.72" />
                  <path d="M0 156 L94 114 L178 142 L254 98 L360 146 L360 180 L0 180 Z" fill="#1f1e1d" fillOpacity="0.85" />
                </svg>
              </div>

              {/* Divider & handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-[#fff4f0] shadow"
                style={{ left: `${splitPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#fff4f0]/60 bg-[#c23131] text-[10px] font-bold text-[#fff4f0] shadow-md">
                  ↔
                </div>
              </div>

              {interactive && (
                <input
                  type="range"
                  min={12}
                  max={88}
                  value={splitPos}
                  onChange={(e) => setSplitPos(Number(e.target.value))}
                  aria-label="Drag to compare before and after darkroom filter"
                  className="compare-range absolute inset-0 z-10 h-full w-full"
                />
              )}

              {/* Subtle corner labels */}
              <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-black/45 px-1.5 py-0.5 text-[9px] font-medium text-white/90">
                Original
              </span>
              <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-[#c23131]/85 px-1.5 py-0.5 text-[9px] font-medium text-white">
                Graded
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {(compact ? tools.slice(0, 3) : tools).map((tool, i) => (
              <div
                key={tool}
                className="truncate rounded-md border px-2 py-1.5 text-[9px] font-medium sm:text-[10px]"
                style={{
                  backgroundColor: i === 0 ? 'rgba(194,49,49,0.12)' : card,
                  borderColor: i === 0 ? '#c23131' : border,
                  color: i === 0 ? ink : muted,
                }}
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PdfPagePreview({ page }: { page: number }) {
  if (page === 2) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="h-2.5 w-28 rounded-xs bg-[#0F172A]" />
          <span className="text-[9px] font-semibold text-[#4F46E5]">2 / 3</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1.5">
            <div className="h-16 rounded-xs border border-indigo-200 bg-indigo-50 p-2">
              <div className="h-2 w-12 rounded-xs bg-[#4F46E5]" />
              <div className="mt-2 h-8 rounded-xs bg-indigo-200/80" />
            </div>
            <div className="h-1.5 w-full rounded-xs bg-slate-200" />
            <div className="h-1.5 w-4/5 rounded-xs bg-slate-200" />
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-full rounded-xs bg-slate-300" />
            <div className="h-1.5 w-11/12 rounded-xs bg-slate-200" />
            <div className="h-1.5 w-full rounded-xs bg-slate-200" />
            <div className="h-1.5 w-3/4 rounded-xs bg-slate-200" />
            <div className="mt-2 rounded-xs border border-slate-200 bg-slate-50 p-2">
              <div className="h-1.5 w-14 rounded-xs bg-slate-600" />
              <div className="mt-1.5 h-1.5 w-full rounded-xs bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 3) {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <div className="h-2.5 w-20 rounded-xs bg-[#0F172A]" />
          <span className="text-[9px] font-semibold text-[#4F46E5]">3 / 3</span>
        </div>
        <div className="overflow-hidden rounded-xs border border-slate-200">
          <div className="grid grid-cols-3 bg-slate-100 px-2 py-1 text-[8px] font-semibold text-slate-600">
            <span>Module</span>
            <span>Runtime</span>
            <span>Status</span>
          </div>
          {[
            ['Renderer', 'Electron', 'Ready'],
            ['Sidecar', 'FastAPI', 'Local'],
            ['Packager', 'NSIS', 'v1.0.2'],
          ].map(([m, r, s]) => (
            <div
              key={m}
              className="grid grid-cols-3 border-t border-slate-200 px-2 py-1 text-[8px] text-slate-700"
            >
              <span className="font-medium">{m}</span>
              <span>{r}</span>
              <span className="font-semibold text-[#4F46E5]">{s}</span>
            </div>
          ))}
        </div>
        <div className="flex items-end justify-between pt-2">
          <div className="h-1.5 w-20 rounded-xs bg-slate-300" />
          <div className="h-5 w-16 rounded-xs border-b-2 border-[#4F46E5]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="h-2.5 w-24 rounded-xs bg-[#0F172A]" />
        <div className="h-2 w-10 rounded-xs bg-[#4F46E5]" />
      </div>
      <div className="h-2 w-full rounded-xs bg-slate-200" />
      <div className="h-2 w-11/12 rounded-xs bg-slate-200" />
      <div className="h-2 w-4/5 rounded-xs bg-slate-200" />
      <div className="mt-3 grid grid-cols-2 gap-2 pt-2">
        <div className="rounded-xs border border-indigo-200 bg-indigo-50/70 p-2">
          <div className="h-1.5 w-12 rounded-xs bg-[#4F46E5]" />
          <div className="mt-1.5 h-1.5 w-full rounded-xs bg-indigo-200" />
        </div>
        <div className="rounded-xs border border-slate-200 bg-slate-50 p-2">
          <div className="h-1.5 w-10 rounded-xs bg-slate-500" />
          <div className="mt-1.5 h-1.5 w-full rounded-xs bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

function DmPdfEditorFrame({ compact, interactive }: { compact: boolean; interactive: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activePage, setActivePage] = useState(1);

  const chrome = isDark ? '#0F172A' : '#E2E8F0';
  const sidebar = isDark ? '#111827' : '#F8FAFC';
  const workspace = isDark ? '#1E293B' : '#CBD5E1';
  const paper = isDark ? '#F8FAFC' : '#FFFFFF';
  const ink = isDark ? '#F8FAFC' : '#0F172A';
  const muted = isDark ? 'rgba(248,250,252,0.62)' : '#475569';
  const border = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.12)';

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9.5]'}`}
      style={{ backgroundColor: workspace, borderColor: border, color: ink }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{ backgroundColor: chrome, borderColor: border }}
      >
        <div className="flex items-center gap-2.5">
          <PdfMark />
          <span className="text-xs font-semibold tracking-tight sm:text-sm">DM PDF Editor</span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-medium"
            style={{ backgroundColor: sidebar, border: `1px solid ${border}`, color: muted }}
          >
            FastAPI Engine · Local
          </span>
          <span className="rounded-md bg-[#4F46E5] px-2 py-0.5 text-[10px] font-semibold text-white">
            Save PDF
          </span>
        </div>
      </div>

      {/* Desktop workspace */}
      <div className="grid h-[calc(100%-45px)] grid-cols-12">
        {/* Thumbnail sidebar */}
        <div
          className="col-span-3 flex flex-col gap-2 border-r p-2.5 sm:p-3"
          style={{ backgroundColor: sidebar, borderColor: border }}
        >
          {[1, 2, 3].map((page) => {
            const isSelected = page === activePage;
            const sharedClass = 'flex w-full items-center gap-2 rounded-md border p-1.5 text-left transition-colors';
            const sharedStyle = {
              borderColor: isSelected ? '#4F46E5' : border,
              backgroundColor: isSelected ? 'rgba(79,70,229,0.12)' : 'transparent',
            };
            const inner = (
              <>
                <div className="h-7 w-5 shrink-0 rounded-[2px] bg-white shadow-xs ring-1 ring-slate-300" />
                <span className="truncate text-[10px] font-medium" style={{ color: isSelected ? ink : muted }}>
                  Page {page}
                </span>
              </>
            );
            if (!interactive) {
              return (
                <div key={page} className={sharedClass} style={sharedStyle}>
                  {inner}
                </div>
              );
            }
            return (
              <button
                key={page}
                type="button"
                onClick={() => setActivePage(page)}
                aria-pressed={isSelected}
                className={`${sharedClass} cursor-pointer hover:bg-indigo-500/10`}
                style={sharedStyle}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Document viewport */}
        <div className="col-span-9 flex items-center justify-center p-4 sm:p-6">
          <div
            className="flex h-full w-full max-w-[360px] flex-col justify-between rounded-sm border p-4 shadow-md sm:p-5"
            style={{ backgroundColor: paper, borderColor: 'rgba(15,23,42,0.14)', color: '#0F172A' }}
          >
            <PdfPagePreview page={activePage} />
            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[9px] font-medium text-slate-500">
              <span>Electron · React</span>
              <span>Python Sidecar</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TubitakUavFrame({ compact }: { compact: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bg = isDark ? '#181512' : '#efe9de';
  const grid = isDark ? 'rgba(245,239,230,0.08)' : 'rgba(25,23,20,0.09)';
  const ink = isDark ? '#f5efe6' : '#191714';
  const muted = isDark ? 'rgba(245,239,230,0.6)' : 'rgba(25,23,20,0.58)';
  const accent = isDark ? '#e46d43' : '#b8472a';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{
        backgroundColor: bg,
        borderColor: isDark ? 'rgba(245,239,230,0.11)' : 'rgba(25,23,20,0.11)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <defs>
          <radialGradient id="thermalGlow" cx="52%" cy="54%" r="38%">
            <stop offset="0%" stopColor={accent} stopOpacity={isDark ? '0.4' : '0.28'} />
            <stop offset="55%" stopColor={accent} stopOpacity={isDark ? '0.14' : '0.1'} />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="360" stroke={grid} strokeWidth="1" />
        ))}
        {[72, 144, 216, 288].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} stroke={grid} strokeWidth="1" />
        ))}

        <circle cx="335" cy="196" r="150" fill="url(#thermalGlow)" />
        <ellipse cx="335" cy="196" rx="112" ry="64" fill="none" stroke={accent} strokeOpacity="0.34" strokeDasharray="5 6" />
        <ellipse cx="335" cy="196" rx="70" ry="40" fill="none" stroke={accent} strokeOpacity="0.56" strokeDasharray="4 4" />
        <circle cx="335" cy="196" r="6" fill={accent} />

        <path
          d="M 55 280 C 120 272, 155 230, 215 245 C 250 254, 275 170, 335 162 C 395 154, 430 228, 392 238 C 352 248, 282 220, 294 176 C 306 132, 378 134, 404 166 C 430 198, 480 124, 575 94"
          fill="none"
          stroke={muted}
          strokeWidth="1.5"
          strokeDasharray="3 5"
          opacity="0.72"
        />

        <path
          d="M 55 278 C 138 268, 200 228, 260 212 C 310 200, 376 226, 390 192 C 402 162, 326 144, 292 178 C 258 212, 332 236, 380 204 C 424 174, 382 128, 330 132 C 280 136, 268 182, 304 198 C 352 218, 444 138, 576 88"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g transform="translate(384 196) rotate(-42)">
          <path d="M0 -11 L14 8 L3 4 L0 11 L-3 4 L-14 8 Z" fill={ink} />
        </g>

        <g fontFamily="JetBrains Mono, monospace" fontSize="11">
          <rect x="24" y="24" width="166" height="58" rx="8" fill={isDark ? '#211d19' : '#fffdf9'} stroke={grid} />
          <line x1="38" y1="45" x2="60" y2="45" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <text x="68" y="49" fill={ink}>EKF + PPO path</text>
          <line x1="38" y1="65" x2="60" y2="65" stroke={muted} strokeWidth="1.5" strokeDasharray="3 4" />
          <text x="68" y="69" fill={muted}>Raw reading</text>
        </g>

        <text
          x="616"
          y="336"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={muted}
        >
          ArduPilot SITL · Gazebo 3D
        </text>
      </svg>
    </div>
  );
}

function TrueEchoFrame({ compact }: { compact: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bg = isDark ? '#181512' : '#efe9de';
  const grid = isDark ? 'rgba(245,239,230,0.08)' : 'rgba(25,23,20,0.09)';
  const ink = isDark ? '#f5efe6' : '#191714';
  const muted = isDark ? 'rgba(245,239,230,0.52)' : 'rgba(25,23,20,0.52)';
  const accent = isDark ? '#e46d43' : '#b8472a';

  const bars = [
    18, 26, 22, 14, 30, 48, 24, 16, 20, 38, 72, 92, 60, 28, 18, 22, 34, 24, 16, 20, 56, 84, 98, 66,
    30, 20, 24, 18, 36, 46, 22, 16, 26, 18, 14, 22,
  ];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{
        backgroundColor: bg,
        borderColor: isDark ? 'rgba(245,239,230,0.11)' : 'rgba(25,23,20,0.11)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <defs>
          <radialGradient id="echoGlow" cx="64%" cy="50%" r="28%">
            <stop offset="0%" stopColor={accent} stopOpacity={isDark ? '0.26' : '0.18'} />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="408" cy="180" r="150" fill="url(#echoGlow)" />
        {[90, 180, 270].map((y) => (
          <line key={y} x1="36" y1={y} x2="604" y2={y} stroke={grid} strokeWidth="1" />
        ))}

        <circle cx="408" cy="180" r="96" fill="none" stroke={accent} strokeOpacity="0.18" strokeWidth="1.5" />
        <circle cx="408" cy="180" r="64" fill="none" stroke={accent} strokeOpacity="0.32" strokeWidth="1.5" />
        <circle cx="408" cy="180" r="34" fill="none" stroke={accent} strokeOpacity="0.5" strokeWidth="1.5" />

        {bars.map((height, idx) => {
          const x = 52 + idx * 15;
          const highlighted = (idx >= 9 && idx <= 13) || (idx >= 20 && idx <= 24);
          return (
            <rect
              key={idx}
              x={x}
              y={180 - height}
              width="7"
              height={height * 2}
              rx="3.5"
              fill={highlighted ? accent : muted}
              opacity={highlighted ? 0.94 : 0.42}
            />
          );
        })}

        <line x1="36" y1="180" x2="604" y2="180" stroke={ink} strokeOpacity="0.24" strokeWidth="1" />

        <g fontFamily="JetBrains Mono, monospace" fontSize="11">
          <rect x="24" y="24" width="194" height="36" rx="8" fill={isDark ? '#211d19' : '#fffdf9'} stroke={grid} />
          <circle cx="42" cy="42" r="4" fill={accent} />
          <text x="54" y="46" fill={ink}>Candidate signal burst</text>
        </g>

        <text
          x="616"
          y="336"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fill={muted}
        >
          true-echo-selcuk.github.io/main
        </text>
      </svg>
    </div>
  );
}

export function ProjectFrame({ slug, compact = false, interactive = false }: ProjectFrameProps) {
  switch (slug) {
    case 'dm-image-editor':
      return <DmImageEditorFrame compact={compact} interactive={interactive} />;
    case 'dm-pdf-editor':
      return <DmPdfEditorFrame compact={compact} interactive={interactive} />;
    case 'tubitak-uav-thermal-soaring':
      return <TubitakUavFrame compact={compact} />;
    case 'true-echo':
      return <TrueEchoFrame compact={compact} />;
    default:
      return null;
  }
}
