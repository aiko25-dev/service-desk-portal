'use client';

import { useEffect, useMemo, useState } from 'react';
import type { RoleName } from '@/lib/types';

type CurrentUser = {
  name: string;
  role: RoleName;
};

const LS_KEY = 'sdp_role';

export function useCurrentUser() {
  const [role, setRole] = useState<RoleName>('OPERATOR');

  useEffect(() => {
    const saved = window.localStorage.getItem(LS_KEY) as RoleName | null;
    if (saved) setRole(saved);
  }, []);

  const user: CurrentUser = useMemo(() => {
    const nameByRole: Record<RoleName, string> = {
      ADMIN: 'Администратор',
      MANAGER: 'Руководитель',
      ACCOUNTANT: 'Бухгалтер',
      HR: 'HR / Кадры',
      OPERATOR: 'Оператор'
    };
    return { name: nameByRole[role], role };
  }, [role]);

  const setRolePersisted = (r: RoleName) => {
    setRole(r);
    window.localStorage.setItem(LS_KEY, r);
  };

  return { user, role, setRole: setRolePersisted };
}

