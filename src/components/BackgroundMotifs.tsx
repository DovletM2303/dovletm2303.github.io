export function HeroContourBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 720"
      fill="none"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {/* Topographic thermal contour rings echoing UAV soaring research */}
      <g stroke="var(--accent)" strokeOpacity="0.24" strokeWidth="1.3">
        <ellipse cx="1110" cy="310" rx="115" ry="72" />
        <ellipse cx="1110" cy="310" rx="195" ry="125" strokeOpacity="0.19" />
        <ellipse cx="1110" cy="310" rx="285" ry="188" strokeOpacity="0.14" strokeDasharray="6 8" />
        <ellipse cx="1110" cy="310" rx="390" ry="260" strokeOpacity="0.09" />
      </g>

      {/* Soft sweeping elevation curves across hero */}
      <g stroke="var(--ink)" strokeOpacity="0.085" strokeWidth="1.1">
        <path d="M-40 540 C 260 440, 480 610, 780 480 C 1060 360, 1240 430, 1500 320" />
        <path d="M-40 595 C 280 490, 520 650, 820 530 C 1100 415, 1260 485, 1500 385" />
        <path d="M-40 650 C 310 555, 560 700, 870 590 C 1140 490, 1290 545, 1500 455" />
      </g>

      {/* Subtle acoustic concentric arcs at lower left */}
      <g stroke="var(--ink)" strokeOpacity="0.075" strokeWidth="1">
        <circle cx="140" cy="610" r="110" />
        <circle cx="140" cy="610" r="190" strokeDasharray="4 8" />
        <circle cx="140" cy="610" r="270" />
      </g>
    </svg>
  );
}

export function ResearchContourBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 560"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g stroke="var(--accent)" strokeOpacity="0.15" strokeWidth="1.25">
        <path d="M-60 120 C 220 40, 460 210, 760 120 C 1040 35, 1240 165, 1500 90" />
        <path d="M-60 170 C 240 90, 480 260, 780 170 C 1060 85, 1250 215, 1500 140" strokeOpacity="0.11" />
      </g>
      <g stroke="var(--ink)" strokeOpacity="0.075" strokeWidth="1">
        <path d="M-60 440 C 260 360, 520 510, 840 420 C 1120 340, 1280 460, 1500 390" />
        <path d="M-60 490 C 280 410, 540 555, 860 470 C 1140 395, 1300 505, 1500 440" />
      </g>
      <g stroke="var(--accent)" strokeOpacity="0.13" strokeWidth="1.1">
        <circle cx="1290" cy="430" r="95" />
        <circle cx="1290" cy="430" r="165" strokeDasharray="5 7" />
        <circle cx="1290" cy="430" r="245" />
      </g>
    </svg>
  );
}
