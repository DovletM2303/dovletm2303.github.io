import { useTheme } from '../context/ThemeContext';

interface ProjectFrameProps {
  slug: string;
  compact?: boolean;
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

function DmImageEditorFrame({ compact }: { compact: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bg = isDark ? '#111113' : '#fff4f0';
  const surface = isDark ? '#18181b' : '#f3eed9';
  const card = isDark ? '#202024' : '#ffffff';
  const border = isDark ? 'rgba(255,244,240,0.1)' : 'rgba(43,26,23,0.1)';
  const ink = isDark ? '#fff4f0' : '#2b1a17';
  const muted = isDark ? 'rgba(255,244,240,0.58)' : 'rgba(43,26,23,0.58)';

  const categories = ['Develop', 'Frame', 'Convert', 'Create', 'Protect', 'Inspect'];
  const tools = [
    'Photo Editor',
    'Passport / ID',
    'Palette Extractor',
    'OCR (EN + TR)',
    'Object Eraser',
    'GIF Maker',
  ];

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{ backgroundColor: bg, borderColor: border, color: ink }}
      aria-hidden="true"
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
          className="col-span-4 flex flex-col justify-between border-r p-3 sm:col-span-3"
          style={{ backgroundColor: surface, borderColor: border }}
        >
          <div className="space-y-1.5">
            {categories.map((cat, idx) => (
              <div
                key={cat}
                className="flex items-center justify-between rounded-md px-2 py-1 text-[10px] font-medium sm:text-[11px]"
                style={{
                  backgroundColor: idx === 0 ? 'rgba(194, 49, 49, 0.14)' : 'transparent',
                  color: idx === 0 ? '#c23131' : muted,
                }}
              >
                <span>{cat}</span>
                {idx === 0 && <span className="h-1.5 w-1.5 rounded-full bg-[#c23131]" />}
              </div>
            ))}
          </div>
          <div className="hidden space-y-1 border-t pt-2 sm:block" style={{ borderColor: border }}>
            <div className="flex justify-between text-[9px]" style={{ color: muted }}>
              <span>Exposure</span>
              <span>+0.4</span>
            </div>
            <div className="h-1 w-full rounded-full" style={{ backgroundColor: border }}>
              <div className="h-1 w-2/3 rounded-full bg-[#c23131]" />
            </div>
          </div>
        </div>

        {/* Canvas + tool grid */}
        <div className="col-span-8 flex flex-col gap-3 p-3 sm:col-span-9 sm:p-4">
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border p-3"
            style={{ backgroundColor: card, borderColor: border }}
          >
            {/* Simulated split before/after photograph */}
            <div className="relative h-full w-full max-w-[360px] overflow-hidden rounded-md border" style={{ borderColor: border }}>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, #2b1a17 0%, #6b433c 44%, #bc827a 78%, #f3eed9 100%)',
                }}
              />
              <div
                className="absolute inset-y-0 left-0 w-1/2"
                style={{
                  background:
                    'linear-gradient(135deg, #3c3a39 0%, #7c7772 50%, #c8c3bc 100%)',
                }}
              />
              <div className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#fff4f0]" />
              <div className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#c23131] text-[9px] font-bold text-[#fff4f0] shadow">
                ↔
              </div>
              <svg viewBox="0 0 240 120" className="relative h-full w-full opacity-35">
                <circle cx="176" cy="34" r="16" fill="#fff4f0" />
                <path d="M0 98 L62 56 L118 82 L176 42 L240 94 L240 120 L0 120 Z" fill="#18181b" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {tools.map((tool, i) => (
              <div
                key={tool}
                className="truncate rounded-md border px-2 py-1.5 text-[9px] font-medium sm:text-[10px]"
                style={{
                  backgroundColor: i === 0 ? 'rgba(194,49,49,0.1)' : card,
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

function DmPdfEditorFrame({ compact }: { compact: boolean }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const chrome = isDark ? '#0F172A' : '#E2E8F0';
  const sidebar = isDark ? '#111827' : '#F8FAFC';
  const workspace = isDark ? '#1E293B' : '#CBD5E1';
  const paper = isDark ? '#F8FAFC' : '#FFFFFF';
  const ink = isDark ? '#F8FAFC' : '#0F172A';
  const muted = isDark ? 'rgba(248,250,252,0.62)' : '#475569';
  const border = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.12)';

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{ backgroundColor: workspace, borderColor: border, color: ink }}
      aria-hidden="true"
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
          className="col-span-3 flex flex-col gap-2 border-r p-3"
          style={{ backgroundColor: sidebar, borderColor: border }}
        >
          {[1, 2, 3].map((page) => (
            <div
              key={page}
              className="flex items-center gap-2 rounded-md border p-1.5"
              style={{
                borderColor: page === 1 ? '#4F46E5' : border,
                backgroundColor: page === 1 ? 'rgba(79,70,229,0.1)' : 'transparent',
              }}
            >
              <div className="h-7 w-5 shrink-0 rounded-[2px] bg-white shadow-xs ring-1 ring-slate-300" />
              <span className="text-[10px] font-medium" style={{ color: page === 1 ? ink : muted }}>
                Page {page}
              </span>
            </div>
          ))}
        </div>

        {/* Document viewport */}
        <div className="col-span-9 flex items-center justify-center p-4 sm:p-6">
          <div
            className="flex h-full w-full max-w-[330px] flex-col justify-between rounded-sm border p-4 shadow-md sm:p-5"
            style={{ backgroundColor: paper, borderColor: 'rgba(15,23,42,0.14)', color: '#0F172A' }}
          >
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

  const bg = isDark ? '#141518' : '#efeae1';
  const grid = isDark ? 'rgba(244,241,236,0.08)' : 'rgba(26,25,23,0.09)';
  const ink = isDark ? '#f4f1ec' : '#1a1917';
  const muted = isDark ? 'rgba(244,241,236,0.58)' : 'rgba(26,25,23,0.58)';
  const accent = isDark ? '#d96846' : '#b84a2e';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{
        backgroundColor: bg,
        borderColor: isDark ? 'rgba(244,241,236,0.1)' : 'rgba(26,25,23,0.1)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <defs>
          <radialGradient id="thermalGlow" cx="52%" cy="54%" r="36%">
            <stop offset="0%" stopColor={accent} stopOpacity={isDark ? '0.34' : '0.25'} />
            <stop offset="55%" stopColor={accent} stopOpacity={isDark ? '0.12' : '0.09'} />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle grid */}
        {[80, 160, 240, 320, 400, 480, 560].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="360" stroke={grid} strokeWidth="1" />
        ))}
        {[72, 144, 216, 288].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} stroke={grid} strokeWidth="1" />
        ))}

        {/* Thermal updraft core */}
        <circle cx="335" cy="196" r="145" fill="url(#thermalGlow)" />
        <ellipse cx="335" cy="196" rx="108" ry="62" fill="none" stroke={accent} strokeOpacity="0.32" strokeDasharray="5 6" />
        <ellipse cx="335" cy="196" rx="68" ry="38" fill="none" stroke={accent} strokeOpacity="0.52" strokeDasharray="4 4" />
        <circle cx="335" cy="196" r="6" fill={accent} />

        {/* Noisy raw reading path */}
        <path
          d="M 55 280 C 120 272, 155 230, 215 245 C 250 254, 275 170, 335 162 C 395 154, 430 228, 392 238 C 352 248, 282 220, 294 176 C 306 132, 378 134, 404 166 C 430 198, 480 124, 575 94"
          fill="none"
          stroke={muted}
          strokeWidth="1.5"
          strokeDasharray="3 5"
          opacity="0.7"
        />

        {/* EKF-smoothed + PPO soaring trajectory */}
        <path
          d="M 55 278 C 138 268, 200 228, 260 212 C 310 200, 376 226, 390 192 C 402 162, 326 144, 292 178 C 258 212, 332 236, 380 204 C 424 174, 382 128, 330 132 C 280 136, 268 182, 304 198 C 352 218, 444 138, 576 88"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* UAV glyph on path */}
        <g transform="translate(384 196) rotate(-42)">
          <path d="M0 -11 L14 8 L3 4 L0 11 L-3 4 L-14 8 Z" fill={ink} />
        </g>

        {/* Legend labels */}
        <g fontFamily="JetBrains Mono, monospace" fontSize="11">
          <rect x="24" y="24" width="166" height="58" rx="8" fill={isDark ? '#18181b' : '#fffdf9'} stroke={grid} />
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

  const bg = isDark ? '#141518' : '#efeae1';
  const grid = isDark ? 'rgba(244,241,236,0.08)' : 'rgba(26,25,23,0.09)';
  const ink = isDark ? '#f4f1ec' : '#1a1917';
  const muted = isDark ? 'rgba(244,241,236,0.52)' : 'rgba(26,25,23,0.52)';
  const accent = isDark ? '#d96846' : '#b84a2e';

  const bars = [
    18, 26, 22, 14, 30, 48, 24, 16, 20, 38, 72, 92, 60, 28, 18, 22, 34, 24, 16, 20, 56, 84, 98, 66,
    30, 20, 24, 18, 36, 46, 22, 16, 26, 18, 14, 22,
  ];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
      style={{
        backgroundColor: bg,
        borderColor: isDark ? 'rgba(244,241,236,0.1)' : 'rgba(26,25,23,0.1)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 640 360" className="h-full w-full">
        {/* Horizontal reference lines */}
        {[90, 180, 270].map((y) => (
          <line key={y} x1="36" y1={y} x2="604" y2={y} stroke={grid} strokeWidth="1" />
        ))}

        {/* Concentric echo pulse rings centered around detected burst */}
        <circle cx="408" cy="180" r="96" fill="none" stroke={accent} strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx="408" cy="180" r="64" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1.5" />
        <circle cx="408" cy="180" r="34" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />

        {/* Acoustic bars */}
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
              opacity={highlighted ? 0.92 : 0.42}
            />
          );
        })}

        {/* Baseline */}
        <line x1="36" y1="180" x2="604" y2="180" stroke={ink} strokeOpacity="0.22" strokeWidth="1" />

        <g fontFamily="JetBrains Mono, monospace" fontSize="11">
          <rect x="24" y="24" width="194" height="36" rx="8" fill={isDark ? '#18181b' : '#fffdf9'} stroke={grid} />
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

export function ProjectFrame({ slug, compact = false }: ProjectFrameProps) {
  switch (slug) {
    case 'dm-image-editor':
      return <DmImageEditorFrame compact={compact} />;
    case 'dm-pdf-editor':
      return <DmPdfEditorFrame compact={compact} />;
    case 'tubitak-uav-thermal-soaring':
      return <TubitakUavFrame compact={compact} />;
    case 'true-echo':
      return <TrueEchoFrame compact={compact} />;
    default:
      return null;
  }
}
