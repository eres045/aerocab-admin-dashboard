import { useCallback, useEffect, useMemo, useState } from 'react';
import { adminApi, ApiRide } from '../../services/adminApi';
import { getAdminSocket } from '../../services/socketClient';
import { NavPageId } from '../../types/navigation';
import { Booking, KpiMetric, LiveRide } from '../../types/ride';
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

function toBooking(r: ApiRide): Booking {
  return {
    id: r.id,
    timeAgo: new Date(r.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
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

function toLiveRide(r: ApiRide): LiveRide {
  const initials = (name: string) =>
    name
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  return {
    id: r.id,
    riderName: r.riderName,
    riderAvatar: 'from-violet-500 to-indigo-500',
    riderInitials: initials(r.riderName || 'R'),
    pickup: r.pickup,
    drop: r.drop,
    status: r.status,
    plateNumber: r.plateNumber ?? '--',
    driverName: r.driverName ?? 'Unassigned',
    driverInitials: initials(r.driverName || 'D'),
    eta: `${r.etaMin} min`,
    vehicleType: r.vehicleType,
    fare: r.fare,
    lat: r.pickupLat,
    lng: r.pickupLng,
  };
}

export function DashboardPage({
  searchQuery,
  onNavigate,
  onOpenAssignRide,
  onOpenAddDriver,
  onOpenAddVehicle,
}: DashboardPageProps) {
  const [selectedRange, setSelectedRange] = useState('Last 24 hours');
  const [rides, setRides] = useState<ApiRide[]>([]);
  const [kpis, setKpis] = useState<KpiMetric[]>([
    { id: 'total-bookings', title: 'Total Bookings', value: '0', delta: '0.0%', isPositive: true, accent: 'purple', icon: 'bookings', sparkline: [] },
    { id: 'active-users', title: 'Active Users', value: '0', delta: '0.0%', isPositive: true, accent: 'blue', icon: 'users', sparkline: [] },
    { id: 'total-revenue', title: 'Total Revenue', value: '₹0', delta: '0.0%', isPositive: true, accent: 'green', icon: 'revenue', sparkline: [] },
    { id: 'avg-ride-time', title: 'Avg. Ride Time', value: '0 min', delta: '0.0%', isPositive: true, accent: 'amber', icon: 'time', sparkline: [] },
  ]);
  const [selectedRide, setSelectedRide] = useState<LiveRide | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [analyticsRes, bookingsRes] = await Promise.all([
        adminApi.getAnalytics(),
        adminApi.getBookings(),
      ]);
      const k = analyticsRes.kpis;
      setKpis([
        { id: 'total-bookings', title: 'Total Bookings', value: k.totalBookings.toLocaleString('en-IN'), delta: 'live', isPositive: true, accent: 'purple', icon: 'bookings', sparkline: [] },
        { id: 'active-users', title: 'Active Users', value: k.activeUsers.toLocaleString('en-IN'), delta: 'live', isPositive: true, accent: 'blue', icon: 'users', sparkline: [] },
        { id: 'total-revenue', title: 'Total Revenue', value: `₹${k.totalRevenue.toLocaleString('en-IN')}`, delta: 'live', isPositive: true, accent: 'green', icon: 'revenue', sparkline: [] },
        { id: 'avg-ride-time', title: 'Avg. Ride Time', value: `${k.avgRideTimeMin} min`, delta: 'live', isPositive: true, accent: 'amber', icon: 'time', sparkline: [] },
      ]);
      setRides(bookingsRes.bookings);
    } catch {
      // handled gracefully when backend wakes up
    }
  }, []);

  useEffect(() => {
    loadData();
    const socket = getAdminSocket();
    const refresh = () => loadData();
    socket.on('ride:created', refresh);
    socket.on('ride:status', refresh);
    socket.on('driver:location', refresh);
    return () => {
      socket.off('ride:created', refresh);
      socket.off('ride:status', refresh);
      socket.off('driver:location', refresh);
    };
  }, [loadData]);

  const liveRides = useMemo(
    () =>
      rides
        .filter((r) => r.status === 'Pending' || r.status === 'En Route' || r.status === 'On Trip')
        .map(toLiveRide),
    [rides]
  );

  const recentBookings = useMemo(() => rides.map(toBooking), [rides]);

  const filteredLiveRides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return liveRides;
    return liveRides.filter(
      (r) =>
        r.riderName.toLowerCase().includes(q) ||
        r.driverName.toLowerCase().includes(q) ||
        r.plateNumber.toLowerCase().includes(q) ||
        r.pickup.toLowerCase().includes(q) ||
        r.drop.toLowerCase().includes(q)
    );
  }, [liveRides, searchQuery]);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return recentBookings;
    return recentBookings.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.pickup.toLowerCase().includes(q) ||
        b.drop.toLowerCase().includes(q) ||
        b.riderName.toLowerCase().includes(q)
    );
  }, [recentBookings, searchQuery]);

  return (
    <div>
      <HeroGreeting
        selectedRange={selectedRange}
        onSelectRange={setSelectedRange}
      />

      <KpiGrid metrics={kpis} />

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
            rides={liveRides}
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
            data={[]}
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
