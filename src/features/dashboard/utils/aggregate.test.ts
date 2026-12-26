import { describe, expect, it } from 'vitest';
import {
  dailyAverages,
  feedByBatch,
  filterByWindow,
  latestReadings,
  parseApiDate,
  pondStatuses,
  summarizeReadings,
  toNumber,
  totalFeed,
} from './aggregate';

const now = new Date('2026-11-10T15:00:00');
type Reading = Parameters<typeof summarizeReadings>[0][number];
const reading = (id: string, measuredAt: string, temperature: string, dissolvedOxygen = '6') =>
  ({
    id,
    measuredAt,
    temperature,
    dissolvedOxygen,
    quality: 'good',
    tank: { id: '1', name: 'T1' },
  }) as unknown as Reading;

describe('toNumber / parseApiDate', () => {
  it('converte vírgula decimal e rejeita inválidos', () => {
    expect(toNumber('27,5')).toBe(27.5);
    expect(toNumber('abc')).toBeNull();
    expect(toNumber('')).toBeNull();
    expect(toNumber(null)).toBeNull();
  });

  it('aceita data-only, "YYYY-MM-DD HH:mm:ss" e ISO', () => {
    expect(parseApiDate('2026-11-10')).toBeInstanceOf(Date);
    expect(parseApiDate('2026-11-10 08:00:00')).toBeInstanceOf(Date);
    expect(parseApiDate('nada')).toBeNull();
    expect(parseApiDate(undefined)).toBeNull();
  });
});

describe('janela, resumo e série', () => {
  const readings = [
    reading('1', '2026-11-10 08:00:00', '27,5', '6.8'),
    reading('2', '2026-11-10T09:00:00', '28.5', '7.0'),
    reading('3', '2026-11-08T10:00:00', '26', '6'),
    reading('4', '2026-10-01T10:00:00', '99', '99'),
    reading('5', '', 'abc', ''),
  ];

  it('filtra pela janela de 7 dias e ignora datas inválidas', () => {
    const ids = filterByWindow(readings, (r) => r.measuredAt, now).map((r) => r.id);
    expect(ids).toEqual(['1', '2', '3']);
  });

  it('calcula médias ignorando valores inválidos', () => {
    const s = summarizeReadings(readings.slice(0, 3));
    expect(s.avgTemperature).toBeCloseTo(27.33, 1);
    expect(s.avgOxygen).toBeCloseTo(6.6, 1);
    expect(s.readings).toBe(3);
  });

  it('retorna nulos sem dados', () => {
    expect(summarizeReadings([])).toEqual({ avgTemperature: null, avgOxygen: null, readings: 0 });
    expect(dailyAverages([], 'temperature', now).every((p) => p.value === null)).toBe(true);
  });

  it('agrupa por dia e deixa nulo o dia sem leitura', () => {
    const series = dailyAverages(readings.slice(0, 3), 'temperature', now);
    expect(series.map((p) => p.value)).toEqual([null, null, null, null, 26, null, 28]);
    const oxygen = dailyAverages(readings.slice(0, 3), 'dissolvedOxygen', now);
    expect(oxygen.at(-1)?.value).toBe(6.9);
  });
});

describe('ração e leituras recentes', () => {
  it('soma ração por lote e ordena por quantidade', () => {
    const feedings = [
      { batch: { name: 'L1' }, quantityProvided: 10 },
      { batch: { name: 'L1' }, quantityProvided: 5 },
      { batch: { name: 'L2' }, quantityProvided: 20 },
    ] as never;
    expect(feedByBatch(feedings)).toEqual([
      { batch: 'L2', quantity: 20 },
      { batch: 'L1', quantity: 15 },
    ]);
    expect(totalFeed(feedings)).toBe(35);
  });

  it('ordena leituras da mais recente para a mais antiga', () => {
    const list = [
      reading('a', '2026-11-01T10:00:00', '1'),
      reading('b', '2026-11-09T10:00:00', '1'),
    ];
    expect(latestReadings(list, 1).map((r) => r.id)).toEqual(['b']);
  });
});

describe('situação dos viveiros', () => {
  const tank = (id: string, status = 'active') => ({ id, name: `Viveiro ${id}`, status });
  const at = (tankId: string, measuredAt: string, quality: string) => ({
    ...reading(`${tankId}-${measuredAt}`, measuredAt, '27'),
    quality,
    tank: { id: tankId, name: `Viveiro ${tankId}` },
  });

  it('usa a última leitura, põe os problemas na frente e ignora inativos', () => {
    const result = pondStatuses(
      [tank('10'), tank('2'), tank('3'), tank('4'), tank('5', 'inactive')] as never,
      [
        at('2', '2026-11-09T08:00:00', 'critical'),
        at('2', '2026-11-10T08:00:00', 'good'),
        at('3', '2026-11-10T08:00:00', 'critical'),
        at('10', '2026-11-10T08:00:00', 'good'),
        at('5', '2026-11-10T08:00:00', 'critical'),
      ] as never,
    );
    expect(result.map((p) => [p.tank.id, p.quality])).toEqual([
      ['3', 'critical'],
      ['4', 'unknown'],
      ['2', 'good'],
      ['10', 'good'],
    ]);
    expect(result[1].reading).toBeNull();
  });
});
