import type { ManagementPlanListResponse } from '../types';

const BASE_INTERVAL_MS = 5_000;
const STEP_MS = 500;
const MAX_INTERVAL_MS = 30_000;

/**
 * Intervalo do polling da lista: só enquanto houver plano em geração, e cada vez mais
 * espaçado. Sem tempo limite aqui: quem encerra a geração parada (como `failed`) é a API.
 */
export function managementPlansPollInterval(
  data: ManagementPlanListResponse | undefined,
  updateCount: number,
): number | false {
  return data?.managementPlans.some((plan) => plan.isInProgress)
    ? Math.min(BASE_INTERVAL_MS + updateCount * STEP_MS, MAX_INTERVAL_MS)
    : false;
}
