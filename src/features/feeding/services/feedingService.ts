import type { Feeding, FeedingListResponse, CreateFeedingData, UpdateFeedingData } from '../types';
import { browserHttpClient } from '@/shared/lib/http/browserHttpClient';
import { buildQueryString } from '@/shared/utils/queryString';

export const feedingService = {
  async list(params?: {
    page?: number;
    limit?: number;
    search?: string;
    batchId?: string;
  }): Promise<FeedingListResponse> {
    const queryString = buildQueryString(
      {
        page: params?.page,
        perPage: params?.limit,
        search: params?.search,
        batchId: params?.batchId,
      },
      { skipEmptyString: true },
    );
    const endpoint = queryString ? `/api/company/feedings?${queryString}` : '/api/company/feedings';
    return browserHttpClient.get<FeedingListResponse>(endpoint);
  },

  async create(data: CreateFeedingData): Promise<Feeding> {
    return browserHttpClient.post<Feeding>('/api/company/feedings', data);
  },

  async getById(id: string): Promise<Feeding> {
    return browserHttpClient.get<Feeding>(`/api/company/feedings/${id}`);
  },

  async update(data: UpdateFeedingData): Promise<Feeding> {
    const { id, supplyId, ...rest } = data;
    // Sem insumo no PUT, a API mantém o estoque atual.
    const body = supplyId ? { ...rest, supplyId } : rest;
    return browserHttpClient.put<Feeding>(`/api/company/feedings/${id}`, body);
  },

  async delete(id: string): Promise<void> {
    await browserHttpClient.delete(`/api/company/feedings/${id}`);
  },
};
