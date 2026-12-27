import { StatusBadge } from '../../components/ui/StatusBadge';
import { Transaction } from '../../types/payment';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] text-left text-sm">
          <thead>
            <tr className="border-b border-subtle text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3.5">Transaction</th>
              <th className="px-5 py-3.5">Booking</th>
              <th className="px-5 py-3.5">Rider / Driver</th>
              <th className="px-5 py-3.5">Method</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Commission</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-400">
                  No transactions yet. Settlements and payouts will appear here once live.
                </td>
              </tr>
            ) : (
            transactions.map((t) => (
              <tr key={t.id} className="transition-colors hover:bg-white/[0.03]">
                <td className="px-5 py-3.5">
                  <div className="font-semibold text-white">{t.id}</div>
                  <div className="text-[11px] text-slate-500">{t.timestamp}</div>
                </td>
                <td className="px-5 py-3.5 text-violet-300">{t.bookingId}</td>
                <td className="px-5 py-3.5 text-xs">
                  <div className="text-slate-200">{t.riderName}</div>
                  <div className="text-slate-400">→ {t.driverName}</div>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-300">{t.method}</td>
                <td className="px-5 py-3.5 font-semibold text-white">
                  ₹{t.amount}
                </td>
                <td className="px-5 py-3.5 font-medium text-emerald-400">
                  ₹{t.commission}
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
