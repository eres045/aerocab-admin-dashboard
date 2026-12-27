import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../context/ToastContext';
import { adminApi } from '../../services/adminApi';
import { Transaction } from '../../types/payment';
import { exportToCsv } from '../../utils/exportCsv';
import { PaymentSummaryRow } from './PaymentSummaryRow';
import { TransactionsTable } from './TransactionsTable';

export function PaymentsPage() {
  const { showToast } = useToast();
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    adminApi
      .getPayments()
      .then((res) => setTransactions(res.transactions))
      .catch(() => {});
  }, []);

  const handleExport = () => {
    if (transactions.length === 0) {
      showToast('No transactions to export yet', 'info');
      return;
    }
    exportToCsv('aerocab-transactions.csv', transactions);
    showToast('Exported transactions CSV');
  };

  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Live ride settlements, UPI/Cash collections, commissions, and payouts."
        action={
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-subtle bg-obsidian-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-500/40 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
        }
      />
      <PaymentSummaryRow />
      <TransactionsTable transactions={transactions} />
    </div>
  );
}
