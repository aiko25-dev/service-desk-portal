'use client';

import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, theme } from 'antd';
import type { ThemeConfig } from 'antd';
import React from 'react';
import { getTicketStatusTokenColor, getTicketStatusTagColor } from '@/lib/theme/statusColors';

const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1677ff', // корпоративный синий (AntD default blue-6)
    borderRadius: 8,
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"'
  },
  algorithm: theme.defaultAlgorithm,
  components: {
    Tag: {
      // Базовые настройки Tag; конкретные цвета статусов задаём через маппинг в UI
      fontSizeSM: 12
    }
  }
};

export function Providers({ children }: { children: React.ReactNode }) {
  // Примечание:
  // - AntdRegistry нужен для корректного SSR Ant Design в Next.js App Router.
  // - Цвета статусов используются в компонентах (Tag/Badge) через маппинг.
  void getTicketStatusTagColor;
  void getTicketStatusTokenColor;

  return (
    <AntdRegistry>
      <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
    </AntdRegistry>
  );
}

