export type RideStatus = 'On Trip' | 'En Route' | 'Pending' | 'Completed' | 'Cancelled';

export interface LiveRide {
  id: string;
  riderName: string;
  riderAvatar: string;
  riderInitials: string;
  pickup: string;
  drop: string;
  status: RideStatus;
  plateNumber: string;
  driverName: string;
  driverInitials: string;
  eta: string;
  vehicleType: 'Cab' | 'Auto' | 'Bike';
  fare: number;
  mapX: number;
  mapY: number;
}

export interface Booking {
  id: string;
  timeAgo: string;
  riderName: string;
  driverName: string;
  pickup: string;
  drop: string;
  fare: number;
  vehicleType: 'Cab' | 'Auto' | 'Bike';
  paymentMethod: 'UPI' | 'Cash' | 'Wallet' | 'PhonePe' | 'Paytm';
  status: RideStatus;
  date: string;
}

export interface KpiMetric {
  id: string;
  title: string;
  value: string;
  delta: string;
  isPositive: boolean;
  accent: 'purple' | 'blue' | 'green' | 'amber';
  icon: 'bookings' | 'users' | 'revenue' | 'time';
  sparkline: number[];
}

export interface RevenuePoint {
  time: string;
  value: number;
  rides: number;
}
