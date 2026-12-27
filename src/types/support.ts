export type TicketPriority = 'Low' | 'Medium' | 'High' | 'SOS';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';

export interface SupportTicket {
  id: string;
  subject: string;
  raisedBy: string;
  role: 'Rider' | 'Driver';
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
}
