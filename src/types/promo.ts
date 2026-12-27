export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percent' | 'flat';
  value: number;
  maxCap: number;
  expiresAt: string;
  active: boolean;
}
