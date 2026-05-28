'use client';

import React from 'react';
import { Card, Typography } from 'antd';

export default function HrPage() {
  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        HR-модуль
      </Typography.Title>
      <Card>Заглушка: сотрудники, отпуска, приказы.</Card>
    </div>
  );
}

