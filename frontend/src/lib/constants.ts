import { TicketPriority, TicketStatus } from './types';

export const TICKET_STATUS_LABEL: Record<TicketStatus, string> = {
  NEW: 'Новая',
  ACCEPTED: 'Принята',
  IN_PROGRESS: 'В работе',
  PENDING: 'На согласовании',
  CLOSED: 'Закрыта',
  REJECTED: 'Отклонена'
};

export const TICKET_PRIORITY_LABEL: Record<TicketPriority, string> = {
  LOW: 'Низкий',
  MEDIUM: 'Средний',
  HIGH: 'Высокий',
  CRITICAL: 'Критический'
};

