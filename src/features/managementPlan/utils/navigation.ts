/** Aba do plano no detalhe do lote (`?aba=`). */
export const MANAGEMENT_PLAN_TAB = 'plano-manejo';

export const managementPlanTabHref = (batchId: string): string =>
  `/company/batches/${batchId}?aba=${MANAGEMENT_PLAN_TAB}`;
