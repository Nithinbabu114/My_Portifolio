interface SectionDividerProps {
  kanji?: string;
}

export function SectionDivider({ kanji = '葉' }: SectionDividerProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-10" aria-hidden="true">
      <div className="flex items-center gap-4 py-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-white/10" />
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#101218] text-xs text-[#E86A28]/80 font-display">
          {kanji}
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/10 to-white/10" />
      </div>
    </div>
  );
}
