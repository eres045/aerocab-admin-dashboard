export function BrandLogo() {
  return (
    <div className="flex items-center gap-3 px-2">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-glow-purple">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 13.5C4 9.9 6.9 7 10.5 7H14.5C17.5 7 20 9.5 20 12.5C20 15.5 17.5 18 14.5 18H9.5"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="18" r="2.2" fill="white" />
          <path
            d="M12.5 12L15.5 12"
            stroke="#c4b5fd"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="text-[15px] font-bold tracking-tight text-white">
          AeroCab
        </div>
        <div className="text-[11px] font-medium text-slate-400">
          Admin Panel
        </div>
      </div>
    </div>
  );
}
