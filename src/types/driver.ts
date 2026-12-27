export type DriverStatus = 'Online' | 'On Trip' | 'Offline' | 'Pending KYC';

export interface Driver {
  id: string;
  name: string;
  initials: string;
  phone: string;
  email: string;
  status: DriverStatus;
  vehicleType: 'Cab' | 'Auto' | 'Bike';
  plateNumber: string;
  rating: number;
  totalTrips: number;
  earningsToday: number;
  city: string;
  avatarColor: string;
}
