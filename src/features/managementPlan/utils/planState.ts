import type { ManagementPlan } from '../types';

export const isReviewable = (plan: Pick<ManagementPlan, 'status'>): boolean =>
  plan.status === 'draft' || plan.status === 'under_review';

/** Plano aberto por padrão: o que está em vigor; sem ele, o mais novo (a lista já vem ordenada). */
export function defaultOpenPlanId(plans: readonly ManagementPlan[]): string | null {
  return (plans.find((plan) => plan.status === 'approved') ?? plans[0])?.id ?? null;
}
