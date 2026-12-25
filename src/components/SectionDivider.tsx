interface SectionDividerProps {
  dark?: boolean;
  className?: string;
}

export function SectionDivider({ dark = false, className = '' }: SectionDividerProps) {
  const lineColor = dark ? 'bg-[#C9A962]/25' : 'bg-[#CFC5B2]';
  const accentColor = dark ? 'text-[#C9A962]/70' : 'text-[#9A7B3C]';

  return (
    <div
      className={`mx-auto flex max-w-[220px] items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 ${lineColor}`} />
      <svg
        viewBox="0 0 16 16"
        className={`h-3 w-3 shrink-0 ${accentColor}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <polygon points="8,1 15,8 8,15 1,8" />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
      </svg>
      <span className={`h-px flex-1 ${lineColor}`} />
    </div>
  );
}
