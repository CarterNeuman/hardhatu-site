// The BreakGroundU logo mark, used in the header, footer, sign-in prompt,
// printed pages and the social share image. The same drawing lives in
// app/icon.svg for the browser tab and home-screen icon.
// The "Solid Mark, Tile Badge" logo: a rounded navy tile holding a
// shovel breaking a cracked ground line, amber handle, amber knob where
// it meets the blade. Colors are fixed rather than currentColor since
// the mark is its own self-contained badge, unlike the old thin-stroke icon.
export function BrandMark({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden="true">
      <rect x="2" y="2" width="196" height="196" rx="28" fill="#1F3F52" />
      <polygon points="20,130 82,130 70,137 86,144 20,144" fill="#EFEDE6" />
      <polygon points="180,130 118,130 130,137 114,144 180,144" fill="#EFEDE6" />
      <g transform="translate(-6,-6)">
        <g transform="translate(100,100) scale(0.95) rotate(-25) translate(-100,-100)">
          <line x1="100" y1="35" x2="100" y2="118" stroke="#B67F1E" strokeWidth={10} strokeLinecap="round" />
          <path d="M78,105 L122,105 L114,142 A6,6 0 0 1 108,148 L92,148 A6,6 0 0 1 86,142 Z" fill="#EFEDE6" />
          <line x1="100" y1="112" x2="100" y2="140" stroke="#1F3F52" strokeWidth={2} />
          <circle cx="100" cy="100" r="7" fill="#B67F1E" />
        </g>
      </g>
    </svg>
  );
}
