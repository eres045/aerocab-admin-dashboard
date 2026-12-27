import { Calendar, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { TIME_RANGES } from '../../data/dashboardStats';

interface HeroGreetingProps {
  selectedRange: string;
  onSelectRange: (range: string) => void;
}

export function HeroGreeting({
  selectedRange,
  onSelectRange,
}: HeroGreetingProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-sm font-medium text-slate-400">
          Welcome back, Admin <span className="ml-0.5">👋</span>
        </p>
        <h1 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-white sm:text-[32px] lg:text-[36px]">
          Your ride platform
          <br />
          is running <span className="text-gradient-purple">smoothly</span> today.
        </h1>
      </div>

      <div className="relative self-start sm:self-end">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-obsidian-800/90 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/15 hover:bg-obsidian-750"
        >
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          <span>{selectedRange}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        </button>

        {open && (
          <div className="absolute right-0 top-full z-20 mt-2 w-44 rounded-xl border border-white/10 bg-obsidian-800 p-1 shadow-2xl">
            {TIME_RANGES.map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => {
                  onSelectRange(range);
                  setOpen(false);
                }}
                className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  range === selectedRange
                    ? 'bg-violet-500/20 text-violet-300'
                    : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
