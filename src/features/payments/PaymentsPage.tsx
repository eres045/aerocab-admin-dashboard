import { PageHeader } from '../../components/ui/PageHeader';
import { TRANSACTIONS_DATA } from '../../data/payments';
import { PaymentSummaryRow } from './PaymentSummaryRow';
import { TransactionsTable } from './TransactionsTable';

export function PaymentsPage() {
  return (
    <div>
      <PageHeader
        title="Payments"
        subtitle="Track ride settlements, UPI/Cash collections, commissions, and payouts."
      />
      <PaymentSummaryRow />
      <TransactionsTable transactions={TRANSACTIONS_DATA} />
    </div>
  );
}
