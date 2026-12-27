export function PaymentSummaryRow() {
  const cards = [
    { label: 'Gross Revenue (Today)', value: '₹6,80,420', accent: 'text-emerald-400' },
    { label: 'Platform Commission (15%)', value: '₹1,02,063', accent: 'text-violet-300' },
    { label: 'Pending Driver Payouts', value: '₹48,200', accent: 'text-amber-400' },
    { label: 'Refunds Issued', value: '₹1,450', accent: 'text-rose-400' },
  ];

  return (
    <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => (
        <div key={c.label} className="glass-card p-4">
          <div className="text-xs font-medium text-slate-400">{c.label}</div>
          <div className={`mt-1.5 text-2xl font-bold ${c.accent}`}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}
