interface FaesLogoProps {
  compact?: boolean;
}

export function FaesLogo({ compact = false }: FaesLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? '28' : '32'}
        height={compact ? '28' : '32'}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="url(#faes_logo_grad)" />
        <ellipse
          cx="18"
          cy="18"
          rx="11"
          ry="4.6"
          transform="rotate(-32 18 18)"
          stroke="white"
          strokeWidth="1.9"
          strokeOpacity="0.95"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="11"
          ry="4.6"
          transform="rotate(32 18 18)"
          stroke="white"
          strokeWidth="1.9"
          strokeOpacity="0.82"
        />
        <circle cx="18" cy="18" r="2.6" fill="white" />
        <circle cx="26.5" cy="12.8" r="1.45" fill="#DDD6FE" />
        <defs>
          <linearGradient
            id="faes_logo_grad"
            x1="0"
            y1="0"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1D4ED8" />
            <stop offset="1" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-[15px] sm:text-base font-bold tracking-tight text-slate-900">
        FAES SCIENCE PROJECT
      </span>
    </span>
  );
}
