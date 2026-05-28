'use client';

import React from 'react';
import { Card, Typography } from 'antd';

export default function TasksPage() {
  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        Задачи
      </Typography.Title>
      <Card>Заглушка: Kanban / список задач (To Do / In Progress / Done).</Card>
    </div>
  );
}

