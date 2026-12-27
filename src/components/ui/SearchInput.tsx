import { Search } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  shortcut?: string;
  className?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search bookings, drivers, users...',
  shortcut,
  className = '',
}: SearchInputProps) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-subtle bg-obsidian-800/80 pl-10 pr-12 text-sm text-white placeholder-slate-400 outline-none transition-colors focus:border-violet-500/50 focus:bg-obsidian-750"
      />
      {shortcut && (
        <kbd className="pointer-events-none absolute right-3 hidden rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-slate-400 sm:inline-block">
          {shortcut}
        </kbd>
      )}
    </div>
  );
}
