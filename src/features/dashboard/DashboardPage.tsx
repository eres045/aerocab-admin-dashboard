import { useMemo, useState } from 'react';
import { BOOKINGS_DATA } from '../../data/bookings';
import {
  KPI_METRICS_BY_RANGE,
  REVENUE_OVERVIEW_DATA,
} from '../../data/dashboardStats';
import { LIVE_RIDES } from '../../data/liveRides';
import { NavPageId } from '../../types/navigation';
import { LiveRide } from '../../types/ride';
import { HeroGreeting } from './HeroGreeting';
import { KpiGrid } from './KpiGrid';
import { LiveMapCard } from './LiveMapCard';
import { LiveRidesCard } from './LiveRidesCard';
import { QuickActionsCard } from './QuickActionsCard';
import { RecentBookingsCard } from './RecentBookingsCard';
import { RevenueOverviewCard } from './RevenueOverviewCard';

interface DashboardPageProps {
  searchQuery: string;
  onNavigate: (page: NavPageId) => void;
  onOpenAssignRide: () => void;
  onOpenAddDriver: () => void;
  onOpenAddVehicle: () => void;
}

export function DashboardPage({
  searchQuery,
  onNavigate,
  onOpenAssignRide,
  onOpenAddDriver,
  onOpenAddVehicle,
}: DashboardPageProps) {
  const [selectedRange, setSelectedRange] = useState('Last 24 hours');
  const [selectedRide, setSelectedRide] = useState<LiveRide | null>(
    LIVE_RIDES[0] ?? null
  );

  const metrics = KPI_METRICS_BY_RANGE[selectedRange] ?? KPI_METRICS_BY_RANGE['Last 24 hours'];

  const filteredLiveRides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LIVE_RIDES;
    return LIVE_RIDES.filter(
      (r) =>
        r.riderName.toLowerCase().includes(q) ||
        r.driverName.toLowerCase().includes(q) ||
        r.plateNumber.toLowerCase().includes(q) ||
        r.pickup.toLowerCase().includes(q) ||
        r.drop.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BOOKINGS_DATA;
    return BOOKINGS_DATA.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.pickup.toLowerCase().includes(q) ||
        b.drop.toLowerCase().includes(q) ||
        b.riderName.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div>
      <HeroGreeting
        selectedRange={selectedRange}
        onSelectRange={setSelectedRange}
      />

      <KpiGrid metrics={metrics} />

      <section className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <LiveRidesCard
            rides={filteredLiveRides}
            selectedRideId={selectedRide?.id ?? null}
            onSelectRide={setSelectedRide}
            onViewAll={() => onNavigate('dispatch')}
          />
        </div>
        <div className="xl:col-span-5">
          <LiveMapCard
            rides={LIVE_RIDES}
            selectedRide={selectedRide}
            onSelectRide={setSelectedRide}
            className="h-full"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-6 xl:col-span-4">
          <RecentBookingsCard
            bookings={filteredBookings}
            onViewAll={() => onNavigate('bookings')}
          />
        </div>
        <div className="lg:col-span-6 xl:col-span-5">
          <RevenueOverviewCard
            data={REVENUE_OVERVIEW_DATA}
            onViewDetails={() => onNavigate('analytics')}
          />
        </div>
        <div className="lg:col-span-12 xl:col-span-3">
          <QuickActionsCard
            onNavigate={onNavigate}
            onAssignRide={onOpenAssignRide}
            onAddDriver={onOpenAddDriver}
            onAddVehicle={onOpenAddVehicle}
          />
        </div>
      </section>
    </div>
  );
}
