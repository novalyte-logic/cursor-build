import React from 'react';
import { useAuth } from './AuthContext';
import type { UserRole } from './authTypes';
import { NCard } from './NCard';
import { PageShell } from '../layouts/PageShell';


export interface ProtectedRouteProps {
  children: React.ReactElement;
  allowedRoles: Array<"patient" | "clinic" | "vendor" | "admin">;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { role } = useAuth();

  const isAllowed = role && allowedRoles.includes(role);

  if (isAllowed) {
    return children;
  }

  return (
    <PageShell>
        <NCard>
            <p className="p-8 text-center text-text-secondary">Unauthorized — You do not have access to this section.</p>
        </NCard>
    </PageShell>
  );
};