import { DailyTrendPoint, PeakHourPoint, VehicleMixItem } from '../types/analytics';

export const VEHICLE_MIX_DATA: VehicleMixItem[] = [
  { name: 'Aero Cab', value: 58, color: '#7c5cff' },
  { name: 'Aero Auto', value: 27, color: '#3b82f6' },
  { name: 'Aero Bike', value: 15, color: '#10b981' },
];

export const WEEKLY_RIDES_TREND: DailyTrendPoint[] = [
  { day: 'Mon', rides: 10840, revenue: 580000 },
  { day: 'Tue', rides: 11420, revenue: 615000 },
  { day: 'Wed', rides: 12150, revenue: 648000 },
  { day: 'Thu', rides: 11890, revenue: 632000 },
  { day: 'Fri', rides: 13640, revenue: 742000 },
  { day: 'Sat', rides: 14280, revenue: 812000 },
  { day: 'Sun', rides: 12480, revenue: 680420 },
];

export const PEAK_HOURS_DATA: PeakHourPoint[] = [
  { hour: '6AM', demand: 320 },
  { hour: '8AM', demand: 940 },
  { hour: '10AM', demand: 780 },
  { hour: '12PM', demand: 640 },
  { hour: '2PM', demand: 590 },
  { hour: '4PM', demand: 760 },
  { hour: '6PM', demand: 1120 },
  { hour: '8PM', demand: 1240 },
  { hour: '10PM', demand: 810 },
];
