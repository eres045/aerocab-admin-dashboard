import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
      </div>
      {action && <div className="flex items-center gap-2.5">{action}</div>}
    </div>
  );
}
