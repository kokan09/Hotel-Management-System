export default function Logo({ light = false }) {
  const textColor = light ? '#ffffff' : '#8B2635';
  const hiColor = '#D4AF37';
  const plateColor = light ? 'rgba(255,255,255,0.15)' : 'rgba(139,38,53,0.08)';

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Devgiri Hotel Logo"
    >
      {/* Outer circle */}
      <circle cx="22" cy="22" r="21" stroke={hiColor} strokeWidth="1.5" fill={plateColor} />

      {/* Plate base */}
      <ellipse cx="22" cy="28" rx="12" ry="3.5" fill={hiColor} opacity="0.25" />

      {/* Dome / cloche */}
      <path
        d="M10 27 C10 18 34 18 34 27"
        stroke={textColor}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />

      {/* Plate rim */}
      <line x1="10" y1="27" x2="34" y2="27" stroke={textColor} strokeWidth="2" strokeLinecap="round" />

      {/* Handle on top of dome */}
      <circle cx="22" cy="18" r="2" fill={hiColor} />

      {/* Fork left */}
      <line x1="15" y1="14" x2="15" y2="22" stroke={hiColor} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="13.5" y1="14" x2="13.5" y2="17" stroke={hiColor} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="16.5" y1="14" x2="16.5" y2="17" stroke={hiColor} strokeWidth="1.2" strokeLinecap="round" />

      {/* Knife right */}
      <line x1="29" y1="14" x2="29" y2="22" stroke={hiColor} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29 14 Q31 16 29 18" stroke={hiColor} strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Star accent top */}
      <text x="22" y="11" textAnchor="middle" fontSize="5" fill={hiColor} fontFamily="serif">✦</text>
    </svg>
  );
}
