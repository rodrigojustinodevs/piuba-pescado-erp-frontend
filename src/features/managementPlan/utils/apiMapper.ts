import type {
  ApiManagementPlan,
  ApiManagementPlanListResponse,
  ManagementPlan,
  ManagementPlanListResponse,
} from '../types';

export function mapApiManagementPlan(apiPlan: ApiManagementPlan): ManagementPlan {
  return {
    id: apiPlan.id,
    version: apiPlan.version ?? null,
    status: apiPlan.status,
    isInProgress: apiPlan.isInProgress ?? false,
    requiresAttention: apiPlan.requiresAttention ?? false,
    failureReason: apiPlan.failureReason ?? null,
    generatedBy: apiPlan.generatedBy,
    aiModelVersion: apiPlan.aiModelVersion ?? null,
    promptVersion: apiPlan.promptVersion ?? null,
    requestedBy: apiPlan.requestedBy ?? null,
    reviewedBy: apiPlan.reviewedBy ?? null,
    reviewedAt: apiPlan.reviewedAt ?? null,
    rejectionReason: apiPlan.rejectionReason ?? null,
    createdAt: apiPlan.createdAt,
    updatedAt: apiPlan.updatedAt,
    batch: apiPlan.batch ?? null,
    tank: apiPlan.tank ?? null,
    species: apiPlan.species ?? null,
    items: apiPlan.items ?? [],
    content: apiPlan.content ?? null,
    calculatedDraft: apiPlan.calculatedDraft ?? null,
  };
}

export function mapApiManagementPlanList(
  apiData: ApiManagementPlanListResponse,
): ManagementPlanListResponse {
  const managementPlans: ManagementPlan[] = (apiData.response || []).map(mapApiManagementPlan);

  return {
    managementPlans,
    total: apiData.pagination?.total || 0,
    page: apiData.pagination?.current_page || 1,
    limit: apiData.pagination?.per_page || 10,
  };
}
