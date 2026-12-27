export interface VehicleMixItem {
  name: string;
  value: number;
  color: string;
}

export interface DailyTrendPoint {
  day: string;
  rides: number;
  revenue: number;
}

export interface PeakHourPoint {
  hour: string;
  demand: number;
}
