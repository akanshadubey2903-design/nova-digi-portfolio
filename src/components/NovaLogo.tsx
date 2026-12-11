interface NovaLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
}

export function NovaLogo({ variant = 'light', showWordmark = true }: NovaLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="h-8 w-8 shrink-0"
        fill="none"
      >
        <defs>
          <linearGradient
            id={`nova-nd-bg-${variant}`}
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isDarkSurface ? '#7C3AED' : '#172554'} />
            <stop offset="100%" stopColor={isDarkSurface ? '#5B21B6' : '#311B76'} />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="9" fill={`url(#nova-nd-bg-${variant})`} />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="8.25"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
        />
        {/* Monogram N */}
        <path
          d="M8.5 24.5V11.5L16 24.5V11.5"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Monogram D */}
        <path
          d="M19.8 11.5H23.2C26.2 11.5 28.2 14.2 28.2 18C28.2 21.8 26.2 24.5 23.2 24.5H19.8V11.5Z"
          stroke={isDarkSurface ? '#FFFFFF' : '#C4B5FD'}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            isDarkSurface ? 'text-white' : 'text-[#172554]'
          }`}
        >
          Nova Digital
        </span>
      )}
    </span>
  );
}
