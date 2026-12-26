'use client';

import { useState } from 'react';
import { Gate } from '@/shared/access/Gate';
import { usePermission } from '@/shared/access/useRole';
import type { ManagementPlan } from '../types';
import { isReviewable } from '../utils/planState';
import { attentionNoticeId } from './detail/PlanNotices';
import { ReviewManagementPlanModal, useApproveManagementPlan } from './ReviewManagementPlanModal';

type ManagementPlanReviewActionsProps = {
  plan: ManagementPlan;
  activePlan?: ManagementPlan;
};

/** Aprovar e rejeitar: exige `review-management-plan` (manager+) e plano ainda não revisado. */
export function ManagementPlanReviewActions({
  plan,
  activePlan,
}: Readonly<ManagementPlanReviewActionsProps>) {
  const canReview = usePermission('review-management-plan');
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const { approve, isPending } = useApproveManagementPlan(plan.id, activePlan);

  if (!canReview || !isReviewable(plan)) return null;

  return (
    <div className="flex items-center gap-2">
      <Gate write>
        <button
          type="button"
          disabled={isPending || plan.requiresAttention}
          aria-describedby={plan.requiresAttention ? attentionNoticeId(plan.id) : undefined}
          onClick={approve}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Aprovar
        </button>
      </Gate>
      <Gate write>
        <button
          type="button"
          disabled={isPending}
          onClick={() => setRejectModalOpen(true)}
          className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          Rejeitar
        </button>
      </Gate>
      <ReviewManagementPlanModal
        planId={plan.id}
        open={rejectModalOpen}
        onOpenChange={setRejectModalOpen}
      />
    </div>
  );
}
