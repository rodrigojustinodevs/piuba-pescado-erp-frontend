/**
 * Tipos relacionados à entidade Biometry
 */

import type { ApiListResponse } from '@/shared/types/api';

export interface Biometry {
  id: string;
  batchId: string;
  batchName: string;
  biometryDate: string;
  averageWeight: number;
  sampleWeight: number;
  sampleQuantity: number;
  /** Calculados pela API na criação (FCA, biomassa, densidade e ração recomendada). */
  fcr: number;
  biomassEstimated: number | null;
  densityAtTime: number | null;
  recommendedRation: number | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Formato de biometria retornado pela API (backend)
 */
export interface ApiBiometry {
  id: string;
  batch: {
    id: string;
    name: string;
  };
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
}

/**
 * Formato de resposta da API para listagem
 */
export type ApiBiometryListResponse = ApiListResponse<ApiBiometry>;

/**
 * Formato padronizado para uso no frontend (listagem)
 */
export interface BiometryListResponse {
  biometries: Biometry[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Dados para criação de biometria
 */
export interface CreateBiometryData {
  batchId: string;
  biometryDate: string;
  averageWeight: number;
  sampleWeight: number;
  sampleQuantity: number;
  /** Ignorado pela API na criação: o FCA é calculado a partir das alimentações. */
  fcr?: number;
}

/**
 * Dados para atualização de biometria
 */
export interface UpdateBiometryData extends CreateBiometryData {
  id: string;
}

/** Modos do dialog de biometria (lista / CRUD em modal) */
export type BiometryDialogMode = 'create' | 'edit' | 'view';
