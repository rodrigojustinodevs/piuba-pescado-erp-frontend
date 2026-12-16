import { createDetailGetHandler } from '@/shared/lib/api/routeFactories';

export type SurvivalRate = {
  batchId: string;
  initialQuantity: number;
  totalMortalities: number;
  currentSurvivors: number;
  survivalRate: number;
};

type ApiSurvivalRate = { response?: Partial<SurvivalRate> | null };

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : Number(v) || 0);

/** GET /api/company/batches/{id}/survival-rate — sobreviventes do lote (limite da mortalidade). */
export const GET = createDetailGetHandler<ApiSurvivalRate, SurvivalRate, { id: string }>({
  backendPathBuilder: ({ id }) => `/api/company/batch/${encodeURIComponent(id)}/survival-rate`,
  context: 'Batch Survival Rate API Proxy',
  mapResponse: (data) => ({
    batchId: String(data.response?.batchId ?? ''),
    initialQuantity: num(data.response?.initialQuantity),
    totalMortalities: num(data.response?.totalMortalities),
    currentSurvivors: num(data.response?.currentSurvivors),
    survivalRate: num(data.response?.survivalRate),
  }),
});
