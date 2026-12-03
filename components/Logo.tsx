export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <path d="M33 30h16a8 8 0 0 1 8 8v13l-9-6h-9a8 8 0 0 1-8-8v-0a8 8 0 0 1 2-7z" fill="#f4a9cf" />
      <path d="M13 30v3a15 15 0 0 0 30 0v-3" fill="none" stroke="#2b2fb8" strokeWidth="5" strokeLinecap="round" />
      <rect x="21" y="5" width="14" height="30" rx="7" fill="#2b2fb8" />
      <path d="M21 14h14M21 21h14" stroke="#f7f6f2" strokeWidth="2.6" />
      <path d="M28 48v10" stroke="#2b2fb8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark />
      <span className={`text-[28px] font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>ClearNarrator</span>
    </span>
  );
}
