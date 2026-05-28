import type { BadgeProps, TagProps } from 'antd';
import type { TicketStatus } from '@/lib/types';

// Цвета статусов (по ТЗ)
// - Новая: серый
// - Принята: синий
// - В работе: желтый
// - На согласовании: фиолетовый
// - Закрыта: зеленый
// - Отклонена: красный

export function getTicketStatusTagColor(status: TicketStatus): TagProps['color'] {
  switch (status) {
    case 'NEW':
      return 'default';
    case 'ACCEPTED':
      return 'blue';
    case 'IN_PROGRESS':
      return 'gold';
    case 'PENDING':
      return 'purple';
    case 'CLOSED':
      return 'green';
    case 'REJECTED':
      return 'red';
    default:
      return 'default';
  }
}

export function getTicketStatusTokenColor(status: TicketStatus): string {
  // Можно использовать для кастомных элементов (графики, счетчики и т.д.)
  switch (status) {
    case 'NEW':
      return '#8c8c8c';
    case 'ACCEPTED':
      return '#1677ff';
    case 'IN_PROGRESS':
      return '#faad14';
    case 'PENDING':
      return '#722ed1';
    case 'CLOSED':
      return '#52c41a';
    case 'REJECTED':
      return '#ff4d4f';
    default:
      return '#8c8c8c';
  }
}

export function getTicketStatusBadgeStatus(status: TicketStatus): BadgeProps['status'] {
  // Badge.status поддерживает ограниченный набор preset-цветов
  switch (status) {
    case 'NEW':
      return 'default';
    case 'ACCEPTED':
      return 'processing';
    case 'IN_PROGRESS':
      return 'warning';
    case 'PENDING':
      return 'processing';
    case 'CLOSED':
      return 'success';
    case 'REJECTED':
      return 'error';
    default:
      return 'default';
  }
}

