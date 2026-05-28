'use client';

import React from 'react';
import { Button, DatePicker, Form, Input, Select, Space } from 'antd';
import type { TicketPriority, TicketStatus } from '@/lib/types';
import { TICKET_PRIORITY_LABEL, TICKET_STATUS_LABEL } from '@/lib/constants';

export type TicketsFilterValues = {
  dateRange?: [any, any]; // dayjs objects from AntD
  status?: TicketStatus;
  priority?: TicketPriority;
  q?: string;
};

export function TicketsFilters({
  loading,
  initialValues,
  onApply,
  onReset,
  onExport
}: {
  loading?: boolean;
  initialValues?: TicketsFilterValues;
  onApply: (values: TicketsFilterValues) => void;
  onReset: () => void;
  onExport: () => void;
}) {
  const [form] = Form.useForm<TicketsFilterValues>();

  return (
    <Form
      form={form}
      layout="inline"
      initialValues={initialValues}
      className="w-full flex flex-wrap gap-2"
      onFinish={(values) => onApply(values)}
    >
      <Form.Item name="dateRange" label="Дата">
        <DatePicker.RangePicker />
      </Form.Item>

      <Form.Item name="status" label="Статус">
        <Select
          allowClear
          style={{ width: 220 }}
          options={(Object.keys(TICKET_STATUS_LABEL) as TicketStatus[]).map((k) => ({
            value: k,
            label: TICKET_STATUS_LABEL[k]
          }))}
        />
      </Form.Item>

      <Form.Item name="priority" label="Приоритет">
        <Select
          allowClear
          style={{ width: 180 }}
          options={(Object.keys(TICKET_PRIORITY_LABEL) as TicketPriority[]).map((k) => ({
            value: k,
            label: TICKET_PRIORITY_LABEL[k]
          }))}
        />
      </Form.Item>

      <Form.Item name="q" label="Поиск">
        <Input placeholder="ID / тема / исполнитель" style={{ width: 260 }} allowClear />
      </Form.Item>

      <Space>
        <Button type="primary" htmlType="submit" loading={loading}>
          Применить
        </Button>
        <Button
          onClick={() => {
            form.resetFields();
            onReset();
          }}
        >
          Сброс
        </Button>
        <Button onClick={onExport}>Экспорт в Excel</Button>
      </Space>
    </Form>
  );
}

