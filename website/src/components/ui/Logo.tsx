export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="64" height="64" rx="14" fill={light ? '#FFFFFF' : '#0B1D36'} />
        <path
          d="M22 38a9 9 0 0 1 0-12.7l5.6-5.6a9 9 0 0 1 12.7 12.7l-2.1 2.1"
          fill="none"
          stroke="#2F6BFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M42 26a9 9 0 0 1 0 12.7l-5.6 5.6a9 9 0 0 1-12.7-12.7l2.1-2.1"
          fill="none"
          stroke={light ? '#0B1D36' : '#FFFFFF'}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display text-lg font-bold tracking-tight ${light ? 'text-white' : 'text-navy-900'}`}>
        SafeLink<span className={light ? 'text-accent-300' : 'text-accent-500'}> Technologies</span>
      </span>
    </span>
  );
}
