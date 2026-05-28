'use client';

import React from 'react';
import { Card, Typography } from 'antd';

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        Панель администратора
      </Typography.Title>
      <Card>Заглушка: управление пользователями/ролями/настройками.</Card>
    </div>
  );
}

