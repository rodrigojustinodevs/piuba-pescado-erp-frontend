import type {
  ApiBiometry,
  ApiBiometryListResponse,
  Biometry,
  BiometryListResponse,
} from '../types';

function nullableNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}

function coerceNumber(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/**
 * Formato plano retornado pela API no GET por id (sem objeto batch).
 */
export type ApiBiometryDetail = {
  id: string;
  batchId: string;
  biometryDate: string;
  averageWeight: number;
  sampleWeight?: number;
  sampleQuantity?: number;
  fcr: number;
  biomassEstimated?: number | string | null;
  densityAtTime?: number | string | null;
  recommendedRation?: number | string | null;
  createdAt: string;
  updatedAt: string;
  batchName?: string;
};

export function mapApiBiometry(api: ApiBiometry): Biometry {
  const batch =
    (api as { batch?: ApiBiometry['batch']; batche?: ApiBiometry['batch'] }).batch ??
    (api as { batche?: { id: string; name: string } }).batche;
  return {
    id: api.id,
    batchId: batch?.id ?? '',
    batchName: batch?.name ?? '',
    biometryDate: api.biometryDate,
    averageWeight: coerceNumber(api.averageWeight),
    sampleWeight: coerceNumber(api.sampleWeight),
    sampleQuantity: coerceNumber(api.sampleQuantity),
    fcr: coerceNumber(api.fcr),
    biomassEstimated: nullableNumber(api.biomassEstimated),
    densityAtTime: nullableNumber(api.densityAtTime),
    recommendedRation: nullableNumber(api.recommendedRation),
    createdAt: api.createdAt,
    updatedAt: api.updatedAt,
  };
}

/**
 * Mapeia o formato plano da API de detalhe (GET por id) para Biometry.
 */
export function mapApiBiometryDetail(api: ApiBiometryDetail): Biometry {
  const raw = api as ApiBiometryDetail & { batcheId?: string; batcheName?: string };
  return {
    id: api.id,
    batchId: api.batchId ?? raw.batcheId ?? '',
    batchName: api.batchName ?? raw.batcheName ?? '',
    biometryDate: api.biometryDate,
    averageWeight: coerceNumber(api.averageWeight),
    sampleWeight: coerceNumber(api.sampleWeight),
    sampleQuantity: coerceNumber(api.sampleQuantity),
    fcr: coerceNumber(api.fcr),
    biomassEstimated: nullableNumber(api.biomassEstimated),
    densityAtTime: nullableNumber(api.densityAtTime),
    recommendedRation: nullableNumber(api.recommendedRation),
    createdAt: api.createdAt,
    updatedAt: api.updatedAt,
  };
}

export function mapApiBiometryList(apiData: ApiBiometryListResponse): BiometryListResponse {
  const biometries: Biometry[] = (apiData.response ?? []).map(mapApiBiometry);
  return {
    biometries,
    total: apiData.pagination?.total ?? 0,
    page: apiData.pagination?.current_page ?? 1,
    limit: apiData.pagination?.per_page ?? 25,
  };
}
