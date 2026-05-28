import type { ItemType } from 'antd/es/menu/interface';
import {
  AppstoreOutlined,
  FileTextOutlined,
  MailOutlined,
  ProfileOutlined,
  SettingOutlined,
  SolutionOutlined,
  TeamOutlined
} from '@ant-design/icons';
import type { RoleName } from '@/lib/types';

export type NavKey =
  | 'dashboard'
  | 'tickets'
  | 'tasks'
  | 'messages'
  | 'hr'
  | 'accounting'
  | 'admin';

export type NavItem = ItemType & {
  key: NavKey;
  roles: RoleName[];
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  {
    key: 'dashboard',
    icon: <AppstoreOutlined />,
    label: 'Главная',
    href: '/',
    roles: ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR']
  },
  {
    key: 'tickets',
    icon: <FileTextOutlined />,
    label: 'Заявки',
    href: '/tickets',
    roles: ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR']
  },
  {
    key: 'tasks',
    icon: <ProfileOutlined />,
    label: 'Задачи',
    href: '/tasks',
    roles: ['ADMIN', 'MANAGER', 'OPERATOR']
  },
  {
    key: 'messages',
    icon: <MailOutlined />,
    label: 'Внутренние письма',
    href: '/messages',
    roles: ['ADMIN', 'MANAGER', 'ACCOUNTANT', 'HR', 'OPERATOR']
  },
  {
    key: 'hr',
    icon: <TeamOutlined />,
    label: 'HR-модуль',
    href: '/hr',
    roles: ['ADMIN', 'MANAGER', 'HR']
  },
  {
    key: 'accounting',
    icon: <SolutionOutlined />,
    label: 'Бухгалтерия',
    href: '/accounting',
    roles: ['ADMIN', 'MANAGER', 'ACCOUNTANT']
  },
  {
    key: 'admin',
    icon: <SettingOutlined />,
    label: 'Панель администратора',
    href: '/admin',
    roles: ['ADMIN']
  }
];

export function getMenuItemsForRole(role: RoleName): NavItem[] {
  return NAV_ITEMS.filter((i) => i.roles.includes(role));
}

