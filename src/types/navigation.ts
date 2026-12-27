export type NavPageId =
  | 'dashboard'
  | 'dispatch'
  | 'bookings'
  | 'drivers'
  | 'users'
  | 'vehicles'
  | 'payments'
  | 'analytics'
  | 'settings';

export interface NavItem {
  id: NavPageId;
  label: string;
  icon: string;
}
