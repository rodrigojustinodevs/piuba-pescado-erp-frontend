import { describe, expect, it } from 'vitest';
import { dailyRoutine } from './routine';

const now = new Date('2026-11-10T15:00:00');
const batch = (id: string, tankId: string, status = 'active') => ({
  id,
  name: `Lote ${id}`,
  status,
  tank: { id: tankId, name: `Viveiro ${tankId}` },
});
const reading = (tankId: string, measuredAt: string) => ({ tank: { id: tankId }, measuredAt });
const feeding = (batchId: string, feedingDate: string, quantityProvided: number) => ({
  batch: { id: batchId },
  feedingDate,
  quantityProvided,
});

describe('dailyRoutine', () => {
  it('agrupa por viveiro com lote ativo: uma medição e uma alimentação por lote', () => {
    const routine = dailyRoutine(
      [batch('a', '10'), batch('b', '2'), batch('c', '2'), batch('d', '3', 'finished')] as never,
      [],
      [],
      now,
    );
    expect(routine.map((p) => p.tank.name)).toEqual(['Viveiro 2', 'Viveiro 10']);
    expect(routine[0].tasks.map((t) => t.id)).toEqual(['water-2', 'feeding-b', 'feeding-c']);
    expect(routine.flatMap((p) => p.tasks).every((t) => t.doneAt === null)).toBe(true);
  });

  it('conclui só com registro de hoje e soma a ração do dia', () => {
    const [pond] = dailyRoutine(
      [batch('a', '1')] as never,
      [reading('1', '2026-11-09 23:59:00')] as never,
      [
        feeding('a', '2026-11-10 13:30:00', 12.5),
        feeding('a', '2026-11-10 07:00:00', 10),
        feeding('a', '2026-11-09 07:00:00', 99),
      ] as never,
      now,
    );
    const [water, feed] = pond.tasks;
    expect(water.doneAt).toBeNull();
    expect(feed.feedKg).toBe(22.5);
    expect(feed.doneAt?.getHours()).toBe(13);
  });
});
