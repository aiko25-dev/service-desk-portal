export type RoleName = 'ADMIN' | 'MANAGER' | 'ACCOUNTANT' | 'HR' | 'OPERATOR';

export type TicketStatus = 'NEW' | 'ACCEPTED' | 'IN_PROGRESS' | 'PENDING' | 'CLOSED' | 'REJECTED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type Ticket = {
  id: string;
  title: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assigneeName?: string;
  createdAt: string; // ISO
};

