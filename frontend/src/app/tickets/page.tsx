'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Badge, Button, Card, Table, Typography, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import type { Ticket, TicketPriority, TicketStatus } from '@/lib/types';
import { TICKET_PRIORITY_LABEL } from '@/lib/constants';
import { TicketStatusTag } from '@/components/tickets/TicketStatusTag';
import { TicketsFilters, type TicketsFilterValues } from '@/components/tickets/TicketsFilters';
import { CreateTicketModal, type CreateTicketFormValues } from '@/components/tickets/CreateTicketModal';
import { createTicket, exportTicketsExcel, listTickets } from '@/lib/api/tickets';

function priorityBadge(status: TicketPriority) {
  const map: Record<TicketPriority, { status: any; text: string }> = {
    LOW: { status: 'default', text: TICKET_PRIORITY_LABEL.LOW },
    MEDIUM: { status: 'processing', text: TICKET_PRIORITY_LABEL.MEDIUM },
    HIGH: { status: 'warning', text: TICKET_PRIORITY_LABEL.HIGH },
    CRITICAL: { status: 'error', text: TICKET_PRIORITY_LABEL.CRITICAL }
  };
  return <Badge status={map[status].status} text={map[status].text} />;
}

export default function TicketsPage() {
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<Ticket[]>([]);
  const [filters, setFilters] = useState<TicketsFilterValues>({});
  const [createOpen, setCreateOpen] = useState(false);

  const columns: ColumnsType<Ticket> = useMemo(
    () => [
      { title: 'ID', dataIndex: 'id', key: 'id', width: 140 },
      { title: 'Тема', dataIndex: 'title', key: 'title' },
      { title: 'Категория', dataIndex: 'category', key: 'category', width: 140 },
      {
        title: 'Приоритет',
        dataIndex: 'priority',
        key: 'priority',
        width: 160,
        render: (p: TicketPriority) => priorityBadge(p)
      },
      {
        title: 'Статус',
        dataIndex: 'status',
        key: 'status',
        width: 180,
        render: (s: TicketStatus) => <TicketStatusTag status={s} />
      },
      { title: 'Исполнитель', dataIndex: 'assigneeName', key: 'assigneeName', width: 200 },
      {
        title: 'Дата создания',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: 170,
        render: (v: string) => dayjs(v).format('DD.MM.YYYY HH:mm')
      }
    ],
    []
  );

  const load = async (v: TicketsFilterValues) => {
    setLoading(true);
    try {
      const from = v.dateRange?.[0]?.toISOString?.();
      const to = v.dateRange?.[1]?.toISOString?.();
      const data = await listTickets({
        from,
        to,
        status: v.status,
        priority: v.priority,
        q: v.q
      });
      setRows(data);
    } catch (e: any) {
      message.error(e?.message || 'Ошибка загрузки заявок');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Typography.Title level={3} className="!mb-0">
          Список заявок
        </Typography.Title>
        <Button type="primary" onClick={() => setCreateOpen(true)}>
          Создать заявку
        </Button>
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <TicketsFilters
            loading={loading}
            initialValues={filters}
            onApply={(v) => {
              setFilters(v);
              void load(v);
            }}
            onReset={() => {
              setFilters({});
              void load({});
            }}
            onExport={async () => {
              try {
                const from = filters.dateRange?.[0]?.toISOString?.();
                const to = filters.dateRange?.[1]?.toISOString?.();
                await exportTicketsExcel({ from, to });
              } catch (e: any) {
                message.error(e?.message || 'Не удалось экспортировать');
              }
            }}
          />
        </div>
      </Card>

      <Card className="p-0">
        <Table
          rowKey="id"
          loading={loading}
          columns={columns}
          dataSource={rows}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <CreateTicketModal
        open={createOpen}
        onCancel={() => setCreateOpen(false)}
        onCreate={async (values: CreateTicketFormValues) => {
          // TODO: upload files to MinIO (через backend) и связать с ticket_id
          await createTicket({
            title: values.title,
            description: values.description,
            category: values.category,
            priority: values.priority
          });
          message.success('Заявка құрылды');
          setCreateOpen(false);
          await load(filters);
        }}
      />
    </div>
  );
}
