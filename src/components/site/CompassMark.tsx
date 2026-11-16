type Props = {
  className?: string;
  size?: number;
};

/** Four-point compass rose — The Angles mark. */
export function CompassMark({ className = "", size = 88 }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="44" cy="44" r="42" stroke="currentColor" strokeWidth="1.25" opacity="0.28" />
      <circle cx="44" cy="44" r="28" stroke="currentColor" strokeWidth="0.75" opacity="0.2" />
      <line x1="44" y1="6" x2="44" y2="82" stroke="currentColor" strokeWidth="0.75" opacity="0.22" />
      <line x1="6" y1="44" x2="82" y2="44" stroke="currentColor" strokeWidth="0.75" opacity="0.22" />
      {/* North needle */}
      <path d="M44 10 L50 44 L44 38 L38 44 Z" fill="currentColor" />
      {/* Remaining points, quieter */}
      <path d="M78 44 L44 50 L50 44 L44 38 Z" fill="currentColor" opacity="0.35" />
      <path d="M44 78 L38 44 L44 50 L50 44 Z" fill="currentColor" opacity="0.35" />
      <path d="M10 44 L44 38 L38 44 L44 50 Z" fill="currentColor" opacity="0.35" />
      <circle cx="44" cy="44" r="3.2" fill="currentColor" />
    </svg>
  );
}
