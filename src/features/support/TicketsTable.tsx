import { LifeBuoy } from 'lucide-react';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { SupportTicket } from '../../types/support';

interface TicketsTableProps {
  tickets: SupportTicket[];
  onSelect: (ticket: SupportTicket) => void;
}

export function TicketsTable({ tickets, onSelect }: TicketsTableProps) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-subtle text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3.5">Ticket</th>
              <th className="px-5 py-3.5">Subject</th>
              <th className="px-5 py-3.5">Raised By</th>
              <th className="px-5 py-3.5">Priority</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-14 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <LifeBuoy className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    No support tickets
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Rider disputes, driver issues, and SOS alerts will appear here.
                  </p>
                </td>
              </tr>
            ) : (
              tickets.map((t) => (
                <tr
                  key={t.id}
                  onClick={() => onSelect(t)}
                  className="cursor-pointer transition-colors hover:bg-white/[0.03]"
                >
                  <td className="px-5 py-3.5 font-semibold text-white">
                    {t.id}
                  </td>
                  <td className="px-5 py-3.5 text-slate-200">{t.subject}</td>
                  <td className="px-5 py-3.5 text-xs text-slate-300">
                    {t.raisedBy} ({t.role})
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={t.priority} />
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={t.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
