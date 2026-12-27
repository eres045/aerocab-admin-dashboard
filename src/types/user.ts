export type UserStatus = 'Active' | 'Inactive' | 'Flagged';

export interface PlatformUser {
  id: string;
  name: string;
  initials: string;
  phone: string;
  email: string;
  city: string;
  totalRides: number;
  totalSpent: number;
  rating: number;
  status: UserStatus;
  joinedDate: string;
  avatarColor: string;
}
