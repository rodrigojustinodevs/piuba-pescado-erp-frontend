'use client';

import { AlertsListView } from '@/features/alert';
import { DashboardLayout } from '@/shared/components/Layout';

export default function AlertsPage() {
  return (
    <DashboardLayout>
      <AlertsListView />
    </DashboardLayout>
  );
}
