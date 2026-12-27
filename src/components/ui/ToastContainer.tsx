import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const STYLES = {
  success: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-400',
  info: 'border-violet-500/30 bg-violet-500/12 text-violet-300',
  error: 'border-rose-500/30 bg-rose-500/12 text-rose-400',
};

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: XCircle,
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type];
        return (
          <div
            key={toast.id}
            className="flex min-w-[260px] max-w-sm items-center gap-3 rounded-xl border border-subtle bg-obsidian-800 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${STYLES[toast.type]}`}>
              <Icon className="h-4 w-4" />
            </span>
            <p className="flex-1 text-xs font-medium text-white">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/[0.06] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
