import type { Feeding } from '@/features/feeding/types';
import type { Tank } from '@/features/tank/types';
import type { Quality, WaterQuality } from '@/features/waterQuality/types';

export const DASHBOARD_WINDOW_DAYS = 7;

export function toNumber(value: string | number | null | undefined): number | null {
  if (value === null || value === undefined || value === '') return null;
  const parsed = typeof value === 'number' ? value : Number(value.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : null;
}

export function parseApiDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const trimmed = value.trim();
  const date = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? `${trimmed}T00:00:00` : trimmed.replace(' ', 'T'),
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

function startOfWindow(now: Date, days: number): Date {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));
  return start;
}

export function filterByWindow<T>(
  items: T[],
  getDate: (item: T) => string | null | undefined,
  now: Date,
  days = DASHBOARD_WINDOW_DAYS,
): T[] {
  const start = startOfWindow(now, days).getTime();
  return items.filter((item) => {
    const date = parseApiDate(getDate(item));
    return !!date && date.getTime() >= start && date.getTime() <= now.getTime() + 86_400_000;
  });
}

function average(values: number[]): number | null {
  return values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;
}

export type ReadingsSummary = {
  avgTemperature: number | null;
  avgOxygen: number | null;
  readings: number;
};

export function summarizeReadings(readings: WaterQuality[]): ReadingsSummary {
  const temps = readings.map((r) => toNumber(r.temperature)).filter((v): v is number => v !== null);
  const oxygen = readings
    .map((r) => toNumber(r.dissolvedOxygen))
    .filter((v): v is number => v !== null);
  return { avgTemperature: average(temps), avgOxygen: average(oxygen), readings: readings.length };
}

export type TrendParam = 'temperature' | 'dissolvedOxygen';
export type DailyAverage = { day: string; value: number | null };

const WEEKDAY = new Intl.DateTimeFormat('pt-BR', { weekday: 'short', day: '2-digit' });

/** Média diária do parâmetro; dia sem leitura vem `null` (a linha quebra, não inventa dados). */
export function dailyAverages(
  readings: WaterQuality[],
  param: TrendParam,
  now: Date,
  days = DASHBOARD_WINDOW_DAYS,
): DailyAverage[] {
  const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
  const buckets = new Map<string, number[]>();
  for (const reading of readings) {
    const date = parseApiDate(reading.measuredAt);
    const value = toNumber(reading[param]);
    if (!date || value === null) continue;
    const bucket = buckets.get(dayKey(date));
    if (bucket) bucket.push(value);
    else buckets.set(dayKey(date), [value]);
  }

  const cursor = startOfWindow(now, days);
  return Array.from({ length: days }, () => {
    const avg = average(buckets.get(dayKey(cursor)) ?? []);
    const day = WEEKDAY.format(cursor).replace('.', '');
    cursor.setDate(cursor.getDate() + 1);
    return { day, value: avg === null ? null : Number(avg.toFixed(1)) };
  });
}

export type FeedByBatch = { batch: string; quantity: number };

export function feedByBatch(feedings: Feeding[], limit = 6): FeedByBatch[] {
  const totals = new Map<string, number>();
  for (const feeding of feedings) {
    const name = feeding.batch?.name || 'Sem lote';
    totals.set(name, (totals.get(name) ?? 0) + (toNumber(feeding.quantityProvided) ?? 0));
  }
  return [...totals.entries()]
    .map(([batch, quantity]) => ({ batch, quantity }))
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, limit);
}

export function totalFeed(feedings: Feeding[]): number {
  return feedings.reduce((sum, f) => sum + (toNumber(f.quantityProvided) ?? 0), 0);
}

export function latestReadings(readings: WaterQuality[], limit = 5): WaterQuality[] {
  return [...readings]
    .sort(
      (a, b) =>
        (parseApiDate(b.measuredAt)?.getTime() ?? 0) - (parseApiDate(a.measuredAt)?.getTime() ?? 0),
    )
    .slice(0, limit);
}

export type PondStatus = {
  tank: Pick<Tank, 'id' | 'name'>;
  quality: Quality;
  /** Leitura mais recente do viveiro; `null` quando não há nenhuma na amostra. */
  reading: WaterQuality | null;
};

/** Do que exige ação primeiro ao que está bem. */
const QUALITY_PRIORITY: Record<Quality, number> = {
  critical: 0,
  warning: 1,
  unknown: 2,
  good: 3,
  excellent: 4,
};

const byName = new Intl.Collator('pt-BR', { numeric: true });

/** Situação de cada viveiro ativo pela última leitura, com os problemas na frente. */
export function pondStatuses(tanks: Tank[], readings: WaterQuality[]): PondStatus[] {
  const latest = new Map<string, WaterQuality>();
  for (const reading of latestReadings(readings, readings.length)) {
    const tankId = reading.tank?.id;
    if (tankId && !latest.has(tankId)) latest.set(tankId, reading);
  }
  return tanks
    .filter((tank) => tank.status === 'active')
    .map((tank) => {
      const reading = latest.get(tank.id) ?? null;
      const quality = reading && reading.quality in QUALITY_PRIORITY ? reading.quality : 'unknown';
      return { tank: { id: tank.id, name: tank.name }, quality, reading };
    })
    .sort(
      (a, b) =>
        QUALITY_PRIORITY[a.quality] - QUALITY_PRIORITY[b.quality] ||
        byName.compare(a.tank.name, b.tank.name),
    );
}
