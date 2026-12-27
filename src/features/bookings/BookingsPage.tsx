import { useMemo, useState } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { BOOKINGS_DATA } from '../../data/bookings';
import { BookingFilters } from './BookingFilters';
import { BookingsTable } from './BookingsTable';

interface BookingsPageProps {
  searchQuery: string;
}

export function BookingsPage({ searchQuery }: BookingsPageProps) {
  const [activeStatus, setActiveStatus] = useState('All');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKINGS_DATA.filter((b) => {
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
  }, [activeStatus, searchQuery]);

  return (
    <div>
      <PageHeader
        title="Bookings"
        subtitle="Track all Aero Cab, Auto, and Bike bookings across the platform."
      />
      <BookingFilters
        activeStatus={activeStatus}
        onSelectStatus={setActiveStatus}
      />
      <BookingsTable bookings={filtered} />
    </div>
  );
}
