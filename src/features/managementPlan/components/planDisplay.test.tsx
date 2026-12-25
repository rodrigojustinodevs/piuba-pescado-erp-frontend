import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { draftFixture } from '../testing/planFixtures';
import type { ManagementPlanStatus } from '../types';
import { cooldownLabel, fmtRange, fmtValue } from '../utils/planFormat';
import { PlanNumbers } from './detail/PlanNumbers';
import { ManagementPlanStatusBadge } from './ManagementPlanStatusBadge';

afterEach(cleanup);

describe('<ManagementPlanStatusBadge>', () => {
  it.each([
    ['pending', 'Na fila'],
    ['generating', 'Gerando'],
    ['draft', 'Aguardando revisão'],
    ['under_review', 'Em revisão'],
    ['approved', 'Em vigor'],
    ['superseded', 'Substituído'],
    ['rejected', 'Rejeitado'],
    ['failed', 'Falhou'],
    ['archived', 'Status desconhecido'],
    ['constructor', 'Status desconhecido'],
  ])('%s → %s', (status, label) => {
    render(<ManagementPlanStatusBadge status={status as ManagementPlanStatus} />);
    expect(screen.getByText(label)).toBeTruthy();
  });
});

describe('<PlanNumbers>', () => {
  it('ração total nula: explica, sem usar a ração coberta', () => {
    const projection = { ...draftFixture.projection, totalFeedKg: null, coveredFeedKg: 555 };
    render(<PlanNumbers draft={{ ...draftFixture, projection }} />);
    expect(screen.getByText(/falta taxa de ração para parte do ciclo/)).toBeTruthy();
    expect(screen.queryByText(/555/)).toBeNull();
  });

  it('FCA fora da referência: marca ração, FCA e custo como não confiáveis', () => {
    const warnings = [{ code: 'fcr_out_of_reference', message: 'FCA de 0,4 é improvável.' }];
    render(<PlanNumbers draft={{ ...draftFixture, warnings }} />);
    expect(screen.getAllByText('(não confiável)')).toHaveLength(3);
    expect(screen.getByText('FCA de 0,4 é improvável.')).toBeTruthy();
  });

  it('densidade acima do limite em destaque', () => {
    render(<PlanNumbers draft={draftFixture} />);
    expect(screen.getByText(/acima do limite/)).toBeTruthy();
  });
});

describe('formatação', () => {
  it('nulo é travessão, zero é zero', () => {
    expect(fmtValue(null, 'kg')).toBe('—');
    expect(fmtValue(0, 'kg')).toBe('0\u00A0kg');
    expect(fmtRange(null, null)).toBe('—');
    expect(fmtRange(5, null, 'mg/L')).toBe('mín. 5\u00A0mg/L');
  });

  it('espera curta em contagem; limite diário sem contagem', () => {
    expect(cooldownLabel(45)).toBe('Tente em 45\u00A0s');
    expect(cooldownLabel(90)).toBe('Tente em 2\u00A0min');
    expect(cooldownLabel(40_000)).toBe('Disponível amanhã');
  });
});
