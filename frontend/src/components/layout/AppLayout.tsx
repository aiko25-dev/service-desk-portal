'use client';

import React, { useMemo, useState } from 'react';
import { Button, Layout, Menu, Typography } from 'antd';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { getMenuItemsForRole, type NavKey, type NavItem } from './menu';

const { Header, Content, Sider } = Layout;

function findSelectedKey(pathname: string, items: NavItem[]): NavKey | undefined {
  const found = items.find((i) => i.href === pathname);
  if (found) return found.key;

  // Простая поддержка вложенных страниц (например, /tickets/123)
  if (pathname.startsWith('/tickets')) return items.find((i) => i.key === 'tickets')?.key;
  if (pathname.startsWith('/tasks')) return items.find((i) => i.key === 'tasks')?.key;
  if (pathname.startsWith('/messages')) return items.find((i) => i.key === 'messages')?.key;
  if (pathname.startsWith('/hr')) return items.find((i) => i.key === 'hr')?.key;
  if (pathname.startsWith('/accounting')) return items.find((i) => i.key === 'accounting')?.key;
  if (pathname.startsWith('/admin')) return items.find((i) => i.key === 'admin')?.key;
  return undefined;
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isAuthed, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  if (pathname === '/login') {
    return <>{children}</>;
  }

  const role = user?.role ?? 'OPERATOR';
  const menuItems = useMemo(() => getMenuItemsForRole(role), [role]);
  const selectedKey = useMemo(() => findSelectedKey(pathname, menuItems), [pathname, menuItems]);

  const antdMenuItems = useMemo(
    () =>
      menuItems.map((i) => ({
        key: i.key,
        icon: i.icon,
        label: <Link href={i.href}>{i.label as any}</Link>
      })),
    [menuItems]
  );

  return (
    <Layout className="min-h-screen">
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed} width={260} theme="light">
        <div className="px-4 py-4">
          <Typography.Title level={5} className="!mb-0">
            {collapsed ? 'SD' : 'Service Desk'}
          </Typography.Title>
          {!collapsed && (
            <Typography.Text type="secondary" className="text-xs">
              Корпоративный портал
            </Typography.Text>
          )}
        </div>

        <Menu mode="inline" selectedKeys={selectedKey ? [selectedKey] : []} items={antdMenuItems} />
      </Sider>

      <Layout>
        <Header className="!bg-white flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Typography.Text strong>Пользователь:</Typography.Text>
            <Typography.Text>{user ? `${user.email} (${user.role})` : '—'}</Typography.Text>
          </div>

          {isAuthed && (
            <Button onClick={logout} danger>
              Шығу
            </Button>
          )}
        </Header>

        <Content className="p-4">
          <div className="mx-auto w-full max-w-[1400px]">{children}</div>
        </Content>
      </Layout>
    </Layout>
  );
}
