export function BuildingDoodle({ className = "w-16 h-16" }: { className?: string; decorative?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x="20" y="16" width="40" height="70" rx="3" fill="#FF8A3D" stroke="#1A1A1A" strokeWidth="2.5" />
      <rect x="60" y="42" width="24" height="44" rx="3" fill="#C3D9F3" stroke="#1A1A1A" strokeWidth="2.5" />
      <g fill="#FFFDF9" stroke="#1A1A1A" strokeWidth="2">
        <rect x="28" y="25" width="9" height="10" />
        <rect x="43" y="25" width="9" height="10" />
        <rect x="28" y="42" width="9" height="10" />
        <rect x="43" y="42" width="9" height="10" />
        <rect x="67" y="51" width="10" height="9" />
      </g>
      <rect x="33" y="64" width="14" height="22" fill="#1A1A1A" />
      <path d="M12 86 H90" stroke="#F1E9DE" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
