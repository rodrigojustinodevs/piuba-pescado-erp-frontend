import { describe, expect, it } from 'vitest';
import { apiPlanFixture } from '../testing/planFixtures';
import type { ApiManagementPlan } from '../types';
import { mapApiManagementPlan, mapApiManagementPlanList } from './apiMapper';

const item = { id: 'i1', category: 'feeding' as const, dayOffset: 1, description: 'Tratar' };

/** Resposta da API anterior à geração assíncrona. */
const legacy: ApiManagementPlan = {
  id: 'old',
  status: 'approved',
  generatedBy: 'ai',
  aiModelVersion: 'modelo-antigo',
  createdAt: '2026-11-01 00:00:00',
  updatedAt: '2026-11-01 00:00:00',
  batch: { id: 'b1', name: 'Lote 01' },
  tank: { id: 't1', name: 'Tanque 01' },
  species: null,
  items: [item],
};

describe('mapApiManagementPlan', () => {
  it('mantém todos os campos da resposta nova', () => {
    expect(mapApiManagementPlan(apiPlanFixture)).toEqual(apiPlanFixture);
  });

  it('preenche o que a API atual não envia', () => {
    expect(mapApiManagementPlan(legacy)).toMatchObject({
      version: null,
      isInProgress: false,
      requiresAttention: false,
      failureReason: null,
      content: null,
      calculatedDraft: null,
      items: [item],
    });
  });

  it('plano antigo na API nova: só itens', () => {
    const plan = mapApiManagementPlan({
      ...apiPlanFixture,
      version: 1,
      content: null,
      calculatedDraft: null,
      items: [item],
    });
    expect(plan).toMatchObject({ version: 1, content: null, calculatedDraft: null, items: [item] });
  });

  it('lista sem content nem calculatedDraft', () => {
    const { content: _content, calculatedDraft: _draft, ...listed } = apiPlanFixture;
    const { managementPlans } = mapApiManagementPlanList({ response: [listed] } as never);
    expect(managementPlans[0]).toMatchObject({ version: 2, content: null, calculatedDraft: null });
  });
});
