export function ReceiptDoodle({ className = "w-16 h-16" }: { className?: string; decorative?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true" focusable="false">
      <path d="M24 12 H70 V84 L62 77 L54.5 84 L47 77 L39.5 84 L32 77 L24 84 Z" fill="#F1E9DE" stroke="#1A1A1A" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M33 26 H61 M33 37 H61 M33 48 H50" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="68" cy="64" r="17" fill="#179A94" stroke="#1A1A1A" strokeWidth="2.5" />
      <path d="M60 64.5 L66 70.5 L77 58.5" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
