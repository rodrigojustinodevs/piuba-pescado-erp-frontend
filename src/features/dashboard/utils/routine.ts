import type { Batch } from '@/features/batch/types';
import type { Feeding } from '@/features/feeding/types';
import type { WaterQuality } from '@/features/waterQuality/types';
import { parseApiDate, toNumber } from './aggregate';

export type RoutineTask = {
  id: string;
  kind: 'water' | 'feeding';
  label: string;
  /** Horário do último registro de hoje; `null` enquanto a tarefa está pendente. */
  doneAt: Date | null;
  /** Ração de hoje, em kg (só alimentação feita). */
  feedKg: number | null;
  /** Viveiro (`water`) ou lote (`feeding`) que o registro deve usar. */
  targetId: string;
};

export type PondRoutine = { tank: { id: string; name: string }; tasks: RoutineTask[] };

type DayEntry = { last: Date; total: number };

/** Registros de hoje por chave: horário do último e soma da quantidade. */
function entriesToday<T>(
  items: T[],
  now: Date,
  read: (item: T) => { key?: string; date: string; amount: number },
): Map<string, DayEntry> {
  const entries = new Map<string, DayEntry>();
  for (const item of items) {
    const { key, date, amount } = read(item);
    const at = parseApiDate(date);
    if (!key || at?.toDateString() !== now.toDateString()) continue;
    const entry = entries.get(key);
    entries.set(key, {
      last: entry && entry.last > at ? entry.last : at,
      total: (entry?.total ?? 0) + amount,
    });
  }
  return entries;
}

const byName = new Intl.Collator('pt-BR', { numeric: true });

/**
 * Rotina do dia: em cada viveiro com lote ativo, medir a água e alimentar cada lote.
 * A tarefa é concluída pelo próprio registro no sistema, não por marcação manual.
 */
export function dailyRoutine(
  batches: Batch[],
  readings: WaterQuality[],
  feedings: Feeding[],
  now: Date,
): PondRoutine[] {
  const measured = entriesToday(readings, now, (r) => ({
    key: r.tank?.id,
    date: r.measuredAt,
    amount: 0,
  }));
  const fed = entriesToday(feedings, now, (f) => ({
    key: f.batch?.id,
    date: f.feedingDate,
    amount: toNumber(f.quantityProvided) ?? 0,
  }));

  const ponds = new Map<string, PondRoutine>();
  for (const batch of batches) {
    if (batch.status !== 'active' || !batch.tank?.id) continue;
    let pond = ponds.get(batch.tank.id);
    if (!pond) {
      pond = {
        tank: { id: batch.tank.id, name: batch.tank.name },
        tasks: [
          {
            id: `water-${batch.tank.id}`,
            kind: 'water',
            label: 'Medir a água',
            doneAt: measured.get(batch.tank.id)?.last ?? null,
            feedKg: null,
            targetId: batch.tank.id,
          },
        ],
      };
      ponds.set(batch.tank.id, pond);
    }
    const feeding = fed.get(batch.id);
    pond.tasks.push({
      id: `feeding-${batch.id}`,
      kind: 'feeding',
      label: `Alimentar ${batch.name || batch.species || 'lote'}`,
      doneAt: feeding?.last ?? null,
      feedKg: feeding?.total ?? null,
      targetId: batch.id,
    });
  }
  return [...ponds.values()].sort((a, b) => byName.compare(a.tank.name, b.tank.name));
}
