import { VehicleMixItem } from '../types/analytics';
import { Driver } from '../types/driver';
import { Transaction } from '../types/payment';
import { PromoCode } from '../types/promo';
import { Booking } from '../types/ride';
import { SupportTicket } from '../types/support';
import { PlatformUser } from '../types/user';
import { Vehicle } from '../types/vehicle';
import { apiRequest } from './apiClient';

export interface AdminLoginResponse {
  ok: boolean;
  token: string;
  admin: { id: string; name: string; email: string; role: string };
}

export interface AnalyticsOverviewResponse {
  ok: boolean;
  kpis: {
    totalBookings: number;
    activeUsers: number;
    activeDrivers: number;
    totalRevenue: number;
    avgRideTimeMin: number;
    activeRidesCount: number;
  };
  vehicleMix: VehicleMixItem[];
}

export interface ApiRide {
  id: string;
  riderId: string;
  riderName: string;
  driverId: string | null;
  driverName: string | null;
  plateNumber: string | null;
  vehicleType: 'Bike' | 'Auto' | 'Cab';
  pickup: string;
  pickupLat: number;
  pickupLng: number;
  drop: string;
  fare: number;
  etaMin: number;
  paymentMethod: 'UPI' | 'Cash' | 'Wallet' | 'PhonePe' | 'Paytm';
  status: Booking['status'];
  createdAt: string;
}

export const adminApi = {
  login: (email: string, password: string) =>
    apiRequest<AdminLoginResponse>('/api/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  getAnalytics: () =>
    apiRequest<AnalyticsOverviewResponse>('/api/admin/analytics/overview'),

  getBookings: () =>
    apiRequest<{ ok: boolean; bookings: ApiRide[] }>('/api/admin/bookings'),

  assignRide: (payload: {
    riderName: string;
    pickup: string;
    drop: string;
    driverId: string;
  }) =>
    apiRequest<{ ok: boolean; ride: ApiRide }>('/api/admin/dispatch/assign', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getDrivers: () =>
    apiRequest<{ ok: boolean; drivers: Driver[] }>('/api/admin/drivers'),

  createDriver: (payload: {
    name: string;
    phone: string;
    vehicleType: 'Bike' | 'Auto' | 'Cab';
    plateNumber: string;
  }) =>
    apiRequest<{ ok: boolean; driver: Driver }>('/api/admin/drivers', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  reviewDriverKyc: (id: string, decision: 'approved' | 'rejected', reason?: string) =>
    apiRequest<{ ok: boolean; driver: Driver }>(`/api/admin/drivers/${id}/kyc`, {
      method: 'PATCH',
      body: JSON.stringify({ decision, reason }),
    }),

  getDriverKycDocuments: (id: string) =>
    apiRequest<{
      ok: boolean;
      documents: Record<
        string,
        { docType: string; fileName: string; uploadedAt: string; signedUrl: string | null }
      >;
    }>(`/api/admin/drivers/${id}/kyc/documents`),

  getUsers: () =>
    apiRequest<{ ok: boolean; users: PlatformUser[] }>('/api/admin/users'),

  updateUserStatus: (id: string, status: PlatformUser['status']) =>
    apiRequest<{ ok: boolean; user: PlatformUser }>(`/api/admin/users/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  getVehicles: () =>
    apiRequest<{ ok: boolean; vehicles: Vehicle[] }>('/api/admin/vehicles'),

  createVehicle: (payload: {
    brand: string;
    model: string;
    type: 'Bike' | 'Auto' | 'Cab';
    plateNumber: string;
    fuelType: 'EV' | 'CNG' | 'Petrol';
  }) =>
    apiRequest<{ ok: boolean; vehicle: Vehicle }>('/api/admin/vehicles', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getPayments: () =>
    apiRequest<{
      ok: boolean;
      summary: {
        grossRevenue: number;
        totalCommission: number;
        pendingPayouts: number;
        refunds: number;
      };
      transactions: Transaction[];
    }>('/api/admin/payments'),

  refundTransaction: (id: string) =>
    apiRequest<{ ok: boolean; transaction: Transaction }>(
      `/api/admin/payments/${id}/refund`,
      { method: 'POST' }
    ),

  getPromos: () =>
    apiRequest<{ ok: boolean; promos: PromoCode[] }>('/api/admin/promos'),

  createPromo: (payload: Omit<PromoCode, 'id' | 'active'>) =>
    apiRequest<{ ok: boolean; promo: PromoCode }>('/api/admin/promos', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  togglePromo: (id: string) =>
    apiRequest<{ ok: boolean; promo: PromoCode }>(
      `/api/admin/promos/${id}/toggle`,
      { method: 'PATCH' }
    ),

  getTickets: () =>
    apiRequest<{ ok: boolean; tickets: SupportTicket[] }>('/api/admin/support'),

  updateTicketStatus: (id: string, status: SupportTicket['status']) =>
    apiRequest<{ ok: boolean; ticket: SupportTicket }>(
      `/api/admin/support/${id}/status`,
      { method: 'PATCH', body: JSON.stringify({ status }) }
    ),

  getSettings: () =>
    apiRequest<{ ok: boolean; settings: Record<string, unknown> }>(
      '/api/admin/settings'
    ),

  updateSettings: (payload: Record<string, unknown>) =>
    apiRequest<{ ok: boolean; settings: Record<string, unknown> }>(
      '/api/admin/settings',
      { method: 'PUT', body: JSON.stringify(payload) }
    ),
};
