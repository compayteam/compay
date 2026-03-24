import React from 'react';
import { AdminSidebar } from '@/widgets/admin-sidebar';
import { AdminHeader } from '@/widgets/admin-header';
import { AuthInitializer } from '@/shared/ui/auth-initializer';
import { SidebarLayoutWrapper } from './ui/SidebarLayoutWrapper';

/**
 * 어드민 공통 레이아웃 (Server Component)
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthInitializer>
      <SidebarLayoutWrapper
        sidebar={<AdminSidebar />}
        header={<AdminHeader />}
      >
        {children}
      </SidebarLayoutWrapper>
    </AuthInitializer>
  );
}
