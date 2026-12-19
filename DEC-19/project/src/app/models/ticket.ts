export type Priority = 'High' | 'Medium' | 'Low';
export type TicketStatus = 'Open' | 'Resolved';

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: Priority;
  status: TicketStatus;
}
