'use client';

import React from 'react';
import { Card, Typography } from 'antd';

export default function AccountingPage() {
  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        Бухгалтерия
      </Typography.Title>
      <Card>Заглушка: финансовые заявки, счета, платежи, экспорт в Excel.</Card>
    </div>
  );
}

