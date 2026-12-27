import { useEffect, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { adminApi } from '../../services/adminApi';
import { getAdminSocket } from '../../services/socketClient';
import { SupportTicket } from '../../types/support';
import { TicketsTable } from './TicketsTable';

export function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [, setSelected] = useState<SupportTicket | null>(null);

  useEffect(() => {
    const load = () => {
      adminApi
        .getTickets()
        .then((res) => setTickets(res.tickets))
        .catch(() => {});
    };
    load();
    const socket = getAdminSocket();
    socket.on('support:ticket', load);
    return () => {
      socket.off('support:ticket', load);
    };
  }, []);

  return (
    <div>
      <PageHeader
        title="Support & SOS"
        subtitle="Real-time rider/driver tickets, trip disputes, and emergency alerts."
      />
      <TicketsTable tickets={tickets} onSelect={setSelected} />
    </div>
  );
}
