import { useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { SupportTicket } from '../../types/support';
import { TicketsTable } from './TicketsTable';

export function SupportPage() {
  const [tickets] = useState<SupportTicket[]>([]);
  const [, setSelected] = useState<SupportTicket | null>(null);

  return (
    <div>
      <PageHeader
        title="Support & SOS"
        subtitle="Manage rider/driver tickets, trip disputes, and emergency alerts."
      />
      <TicketsTable tickets={tickets} onSelect={setSelected} />
    </div>
  );
}
