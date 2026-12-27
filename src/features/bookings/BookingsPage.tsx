import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../context/ToastContext';
import { adminApi, ApiRide } from '../../services/adminApi';
import { Booking } from '../../types/ride';
import { exportToCsv } from '../../utils/exportCsv';
import { BookingDetailDrawer } from './BookingDetailDrawer';
import { BookingFilters } from './BookingFilters';
import { BookingsTable } from './BookingsTable';

interface BookingsPageProps {
  searchQuery: string;
}

function mapRide(r: ApiRide): Booking {
  return {
    id: r.id,
    timeAgo: new Date(r.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    riderName: r.riderName,
    driverName: r.driverName ?? 'Unassigned',
    pickup: r.pickup,
    drop: r.drop,
    fare: r.fare,
    vehicleType: r.vehicleType,
    paymentMethod: r.paymentMethod,
    status: r.status,
    date: r.createdAt.slice(0, 10),
  };
}

export function BookingsPage({ searchQuery }: BookingsPageProps) {
  const [activeStatus, setActiveStatus] = useState('All');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    adminApi
      .getBookings()
      .then((res) => setBookings(res.bookings.map(mapRide)))
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = activeStatus === 'All' || b.status === activeStatus;
      const matchesQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.riderName.toLowerCase().includes(q) ||
        b.driverName.toLowerCase().includes(q) ||
        b.pickup.toLowerCase().includes(q) ||
        b.drop.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [activeStatus, bookings, searchQuery]);

  const handleExport = () => {
    if (filtered.length === 0) {
      showToast('No bookings to export yet', 'info');
      return;
    }
    exportToCsv('aerocab-bookings.csv', filtered);
    showToast('Exported bookings CSV');
  };

  return (
    <div>
      <PageHeader
        title="Bookings"
        subtitle="Live Aero Cab, Auto, and Bike bookings from the backend API."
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
      <BookingFilters
        activeStatus={activeStatus}
        onSelectStatus={setActiveStatus}
      />
      <BookingsTable bookings={filtered} onSelectBooking={setSelectedBooking} />
      <BookingDetailDrawer
        booking={selectedBooking}
        onClose={() => setSelectedBooking(null)}
      />
    </div>
  );
}
