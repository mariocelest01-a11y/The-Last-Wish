interface ProductMockupProps {
  type: 'recordings' | 'guide' | 'pineal' | 'scripts';
}

export function ProductMockup({ type }: ProductMockupProps) {
  if (type === 'recordings') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#231E19] to-[#161310] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-[#C9A962]/20"
        />
        <div className="relative flex h-44 w-44 flex-col items-center justify-between border border-[#C9A962]/55 bg-[#1C1814] p-5 text-center shadow-[0_20px_45px_-12px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:-translate-y-1">
          <div className="text-[10px] tracking-[0.26em] uppercase text-[#C9A962]">
            Audio Collection
          </div>
          <div className="flex flex-col items-center gap-2">
            <svg
              viewBox="0 0 64 24"
              className="h-5 w-16 text-[#C9A962]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <circle cx="32" cy="12" r="9" opacity="0.55" />
              <circle cx="32" cy="12" r="3" />
              <line x1="4" y1="12" x2="18" y2="12" opacity="0.45" />
              <line x1="46" y1="12" x2="60" y2="12" opacity="0.45" />
            </svg>
            <span className="font-display text-lg font-semibold leading-tight tracking-[0.06em] text-[#FAF7F2]">
              THE LAST
              <br />
              WISH
            </span>
          </div>
          <div className="text-[9px] tracking-[0.2em] uppercase text-[#C8BFA9]/80 tabular-nums">
            7-Min Evening Routine
          </div>
          {/* Subtle disc edge emerging from folio */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 top-1/2 -z-10 h-32 w-32 -translate-y-1/2 rounded-full border border-[#C9A962]/30 bg-[radial-gradient(circle_at_center,#C9A962_0%,#C9A962_10%,#2B241C_11%,#191512_65%,#3D3224_100%)]"
          />
        </div>
      </div>
    );
  }

  if (type === 'guide') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#29221C] to-[#191511] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-[#C9A962]/20"
        />
        <div className="relative flex h-48 w-36 flex-col justify-between overflow-hidden border border-[#C9A962]/35 bg-[#F4EFE4] p-4 pl-5 text-center shadow-[12px_18px_36px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-[#7A5E26] via-[#9A7B3C] to-[#D6C296]/30"
          />
          <div className="border-b border-[#C9A962]/40 pb-2 text-[9px] font-medium tracking-[0.22em] uppercase text-[#7A5E26]">
            Bonus I
          </div>
          <div className="flex flex-col items-center gap-2 py-1">
            <span className="font-display text-[17px] font-semibold leading-tight tracking-[0.04em] text-[#1E1914]">
              THE LAST
              <br />
              WISH
              <br />
              GUIDE
            </span>
            <div className="h-px w-8 bg-[#9A7B3C]/60" />
            <span className="text-[9px] italic leading-snug text-[#5D5349]">
              Companion Routine
            </span>
          </div>
          <div className="text-[8px] tracking-[0.2em] uppercase text-[#7A5E26]/80">
            Digital Edition
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pineal') {
    return (
      <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#23201B] to-[#151310] p-6">
        <div
          aria-hidden="true"
          className="absolute inset-4 border border-[#C9A962]/20"
        />
        <div className="relative flex h-48 w-36 flex-col justify-between overflow-hidden border border-[#C9A962]/35 bg-[#2A241E] p-4 pl-5 text-center shadow-[12px_18px_36px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-[#8E7035] via-[#C9A962]/75 to-transparent"
          />
          <div className="border-b border-[#C9A962]/30 pb-2 text-[9px] tracking-[0.22em] uppercase text-[#DEC996]">
            Bonus II
          </div>
          <div className="flex flex-col items-center gap-2">
            <svg
              viewBox="0 0 36 36"
              className="h-7 w-7 text-[#C9A962]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              aria-hidden="true"
            >
              <path d="M18 4 C11 10 9 18 18 32 C27 18 25 10 18 4 Z" />
              <circle cx="18" cy="17" r="3" />
            </svg>
            <span className="font-display text-[13px] font-semibold leading-tight tracking-[0.06em] text-[#FAF7F2]">
              PINEAL GLAND
              <br />
              DECALCIFICATION
              <br />
              PLAN
            </span>
          </div>
          <div className="text-[8px] tracking-[0.18em] uppercase text-[#C8BFA9]/75">
            Educational Guide
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#282018] to-[#17130F] p-6">
      <div
        aria-hidden="true"
        className="absolute inset-4 border border-[#C9A962]/20"
      />
      <div className="relative flex h-48 w-36 flex-col justify-between overflow-hidden border border-[#C9A962]/40 bg-[#EFE8DA] p-4 pl-5 text-center shadow-[12px_18px_36px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:-translate-y-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-[#7A5E26] via-[#9A7B3C] to-[#C8B794]/30"
        />
        <div className="border-b border-[#9A7B3C]/35 pb-2 text-[9px] font-medium tracking-[0.22em] uppercase text-[#7A5E26]">
          Bonus III
        </div>
        <div className="flex flex-col items-center gap-2 py-1">
          <svg
            viewBox="0 0 40 16"
            className="h-3.5 w-10 text-[#9A7B3C]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            aria-hidden="true"
          >
            <line x1="2" y1="8" x2="14" y2="8" />
            <polygon points="20,3 25,8 20,13 15,8" />
            <line x1="26" y1="8" x2="38" y2="8" />
          </svg>
          <span className="font-display text-[17px] font-semibold leading-tight tracking-[0.05em] text-[#1E1914]">
            THE
            <br />
            WEALTH
            <br />
            SCRIPTS
          </span>
          <span className="text-[9px] italic leading-snug text-[#5D5349]">
            Reflection Prompts
          </span>
        </div>
        <div className="text-[8px] tracking-[0.2em] uppercase text-[#7A5E26]/80">
          Digital Booklet
        </div>
      </div>
    </div>
  );
}
