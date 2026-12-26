import { DetailsStatusBadge } from '@/shared/components/detailsDialog';
import type { ManagementPlanStatus } from '../types';
import { getStatusConfig } from '../utils/labels';

export function ManagementPlanStatusBadge({ status }: Readonly<{ status: ManagementPlanStatus }>) {
  return <DetailsStatusBadge {...getStatusConfig(status)} />;
}
