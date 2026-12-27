export type VehicleStatus = 'Active' | 'Maintenance' | 'Idle';

export interface Vehicle {
  id: string;
  model: string;
  brand: string;
  type: 'Cab' | 'Auto' | 'Bike';
  plateNumber: string;
  driverName: string;
  fuelType: 'Petrol' | 'CNG' | 'EV';
  year: number;
  status: VehicleStatus;
  lastService: string;
}
