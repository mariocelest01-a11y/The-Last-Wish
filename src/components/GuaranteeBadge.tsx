export function GuaranteeBadge() {
  return (
    <div
      className="relative mx-auto flex h-40 w-40 sm:h-44 sm:w-44 shrink-0 items-center justify-center rounded-full border-2 border-[#9A7B3C] bg-[#FAF7F2] p-2 shadow-[0_12px_32px_-16px_rgba(26,22,18,0.28)]"
      aria-label="30-Day Money-Back Guarantee seal"
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#9A7B3C]/70 px-3 text-center">
        <span className="text-[9px] font-medium tracking-[0.22em] uppercase text-[#7A5E26]">
          Protected
        </span>
        <span className="font-display text-5xl sm:text-[54px] font-semibold leading-none tracking-tight text-[#1E1914] tabular-nums">
          30
        </span>
        <span className="mt-0.5 font-display text-sm font-semibold tracking-[0.2em] uppercase text-[#7A5E26]">
          Days
        </span>
        <span className="mt-1.5 h-px w-10 bg-[#9A7B3C]/55" />
        <span className="mt-1.5 text-[9px] font-medium leading-tight tracking-[0.16em] uppercase text-[#5D5349]">
          Money-Back
          <br />
          Guarantee
        </span>
      </div>
    </div>
  );
}
