export type TransactionStatus = 'Paid' | 'Pending' | 'Refunded';

export interface Transaction {
  id: string;
  bookingId: string;
  riderName: string;
  driverName: string;
  amount: number;
  commission: number;
  method: 'UPI' | 'Cash' | 'Wallet' | 'PhonePe' | 'Paytm';
  status: TransactionStatus;
  timestamp: string;
}
