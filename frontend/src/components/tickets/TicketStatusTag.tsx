'use client';

import React from 'react';
import { Tag } from 'antd';
import type { TicketStatus } from '@/lib/types';
import { TICKET_STATUS_LABEL } from '@/lib/constants';
import { getTicketStatusTagColor } from '@/lib/theme/statusColors';

export function TicketStatusTag({ status }: { status: TicketStatus }) {
  return <Tag color={getTicketStatusTagColor(status)}>{TICKET_STATUS_LABEL[status]}</Tag>;
}

