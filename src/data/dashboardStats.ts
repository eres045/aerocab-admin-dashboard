import { KpiMetric, RevenuePoint } from '../types/ride';

const ZERO_KPIS: KpiMetric[] = [
  {
    id: 'total-bookings',
    title: 'Total Bookings',
    value: '0',
    delta: '0.0%',
    isPositive: true,
    accent: 'purple',
    icon: 'bookings',
    sparkline: [],
  },
  {
    id: 'active-users',
    title: 'Active Users',
    value: '0',
    delta: '0.0%',
    isPositive: true,
    accent: 'blue',
    icon: 'users',
    sparkline: [],
  },
  {
    id: 'total-revenue',
    title: 'Total Revenue',
    value: '₹0',
    delta: '0.0%',
    isPositive: true,
    accent: 'green',
    icon: 'revenue',
    sparkline: [],
  },
  {
    id: 'avg-ride-time',
    title: 'Avg. Ride Time',
    value: '0 min',
    delta: '0.0%',
    isPositive: true,
    accent: 'amber',
    icon: 'time',
    sparkline: [],
  },
];

export const KPI_METRICS_BY_RANGE: Record<string, KpiMetric[]> = {
  'Last 24 hours': ZERO_KPIS,
  'Last 7 days': ZERO_KPIS,
  'Last 30 days': ZERO_KPIS,
};

export const REVENUE_OVERVIEW_DATA: RevenuePoint[] = [];

export const TIME_RANGES = ['Last 24 hours', 'Last 7 days', 'Last 30 days'] as const;
