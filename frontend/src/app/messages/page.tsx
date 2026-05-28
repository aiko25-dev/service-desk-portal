'use client';

import React from 'react';
import { Card, Typography } from 'antd';

export default function MessagesPage() {
  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        Внутренние письма
      </Typography.Title>
      <Card>Заглушка: входящие/исходящие сообщения + привязка к ticket_id.</Card>
    </div>
  );
}

