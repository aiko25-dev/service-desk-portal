'use client';

import React, { useState } from 'react';
import { Button, Card, Form, Input, Typography, message } from 'antd';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <Typography.Title level={3} className="!mb-2">
          Кіру
        </Typography.Title>
        <Typography.Paragraph type="secondary" className="!mb-4">
          Админ үшін демо: <code>admin@corp.local</code> / <code>admin123</code>
        </Typography.Paragraph>

        <Form
          layout="vertical"
          onFinish={async (v) => {
            setLoading(true);
            try {
              await login(v.email, v.password);
            } catch (e: any) {
              message.error(e?.message || 'Кіру қатесі');
            } finally {
              setLoading(false);
            }
          }}
        >
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="email@corp.local" />
          </Form.Item>
          <Form.Item name="password" label="Құпиясөз" rules={[{ required: true }]}>
            <Input.Password placeholder="••••••••" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Кіру
          </Button>
        </Form>
      </Card>
    </div>
  );
}

