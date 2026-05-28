'use client';

import React from 'react';
import { Card, Col, Row, Statistic, Typography } from 'antd';
import { getTicketStatusTokenColor } from '@/lib/theme/statusColors';

export default function DashboardPage() {
  // TODO: заменить на реальные данные API (/tickets summary, /kpi и т.п.)
  const stats = {
    total: 128,
    inProgress: 17,
    pending: 5,
    closed: 82
  };

  return (
    <div className="space-y-4">
      <Typography.Title level={3} className="!mb-0">
        Dashboard
      </Typography.Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Всего заявок" value={stats.total} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="В работе" value={stats.inProgress} valueStyle={{ color: getTicketStatusTokenColor('IN_PROGRESS') }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="На согласовании" value={stats.pending} valueStyle={{ color: getTicketStatusTokenColor('PENDING') }} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Закрыто" value={stats.closed} valueStyle={{ color: getTicketStatusTokenColor('CLOSED') }} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}

