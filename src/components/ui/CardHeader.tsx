import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface CardHeaderProps {
  title: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  badge?: ReactNode;
}

export function CardHeader({
  title,
  icon,
  actionLabel,
  onAction,
  badge,
}: CardHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5">
        {icon}
        <h2 className="text-[15px] font-semibold tracking-tight text-white">
          {title}
        </h2>
        {badge}
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1 rounded-lg border border-subtle bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-violet-300 transition-colors hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-200"
        >
          {actionLabel}
          <ArrowRight className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}
