import dayjs from 'dayjs';
import type { Ticket, TicketPriority, TicketStatus } from '@/lib/types';
import { fetchJson } from './client';

export type TicketsListQuery = {
  from?: string;
  to?: string;
  status?: TicketStatus;
  priority?: TicketPriority;
  q?: string;
};

export async function listTickets(query: TicketsListQuery): Promise<Ticket[]> {
  const params = new URLSearchParams();
  if (query.from) params.set('from', query.from);
  if (query.to) params.set('to', query.to);
  if (query.status) params.set('status', query.status);
  if (query.priority) params.set('priority', query.priority);
  if (query.q) params.set('q', query.q);

  const data = await fetchJson<any[]>(`/api/tickets?${params.toString()}`);

  // Приводим к формату UI
  return data.map((t) => ({
    id: t.id,
    title: t.title,
    category: t.category,
    priority: t.priority,
    status: t.status,
    assigneeName: t.assignee?.name ?? '—',
    createdAt: (t.createdAt instanceof Date ? t.createdAt.toISOString() : t.createdAt) as string
  })) as Ticket[];
}

export async function exportTicketsExcel(query: TicketsListQuery) {
  const params = new URLSearchParams();
  if (query.from) params.set('from', query.from);
  if (query.to) params.set('to', query.to);
  const url = `/api/reports/excel/tickets?${params.toString()}`;

  const res = await fetch(url, { method: 'GET' });
  if (!res.ok) throw new Error(`Ошибка экспорта: HTTP ${res.status}`);
  const blob = await res.blob();

  const a = document.createElement('a');
  const objectUrl = URL.createObjectURL(blob);
  a.href = objectUrl;
  a.download = `tickets_${dayjs().format('YYYYMMDD_HHmm')}.xlsx`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(objectUrl);
}

export async function createTicket(input: {
  title: string;
  description?: string;
  category: string;
  priority: TicketPriority;
}) {
  return fetchJson<any>('/api/tickets', {
    method: 'POST',
    body: JSON.stringify(input)
  });
}
