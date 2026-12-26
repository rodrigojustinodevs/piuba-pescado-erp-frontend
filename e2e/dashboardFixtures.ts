import type { Page } from '@playwright/test';
import { ok } from './mockApi';

const HOUR = 3_600_000;
const ago = (hours: number) => new Date(Date.now() - hours * HOUR).toISOString();

const tank = (n: number, status = 'active') => ({
  id: `t${n}`,
  name: `Viveiro ${String(n).padStart(2, '0')}`,
  capacityLiters: 50_000,
  status,
  tankType: { id: '1', name: 'Escavado' },
  company: { name: 'Fazenda Um' },
});

type Water = { temp: string; oxygen: string; ph?: string; ammonia?: string; quality: string };

const reading = (n: number, hours: number, water: Water) => ({
  id: `r${n}-${hours}`,
  measuredAt: ago(hours),
  temperature: water.temp,
  dissolvedOxygen: water.oxygen,
  ph: water.ph ?? '7.2',
  ammonia: water.ammonia ?? '0.02',
  salinity: '0',
  turbidity: '0',
  quality: water.quality,
  tank: { id: `t${n}`, name: `Viveiro ${String(n).padStart(2, '0')}`, sensor: null },
});

const good = (temp: string, oxygen: string): Water => ({ temp, oxygen, quality: 'good' });

const waterQualities = [
  reading(1, 1, good('27.8', '6.4')),
  reading(2, 2, { temp: '28.9', oxygen: '3.8', quality: 'critical' }),
  reading(3, 3, { temp: '32.6', oxygen: '5.6', quality: 'warning' }),
  reading(4, 4, { temp: '27.1', oxygen: '6.9', quality: 'excellent' }),
  reading(5, 5, good('26.9', '6.1')),
  // Dias anteriores (o quarto dia fica sem leitura).
  ...[24, 48, 72, 120, 144].map((hours, i) =>
    reading(1, hours, good(String(26.2 + i * 0.4), String(5.8 + i * 0.2))),
  ),
];

const batch = (n: number, status: string) => ({
  id: `b${n}`,
  name: `Lote ${n}`,
  status,
  species: 'Tilápia',
  tank: { id: `t${n}`, name: `Viveiro ${String(n).padStart(2, '0')}` },
});
const feeding = (n: number, name: string, quantityProvided: number) => ({
  id: `f${n}`,
  batch: { id: `b${n}`, name },
  feedingDate: ago(n * 6),
  quantityProvided,
  feedType: 'Extrusada',
  stock: { id: 's1', name: 'Ração 32%' },
  stockReductionQuantity: quantityProvided,
});

const alert = (id: string, severity: string, message: string, hours: number) => ({
  id,
  alertType: 'water',
  message,
  status: 'pending',
  severity,
  category: 'water_quality',
  occurrences: 1,
  lastTriggeredAt: ago(hours),
});

/** Fazenda com um viveiro crítico, um em atenção e um sem leitura. Chamar depois de `signIn`. */
export async function mockDashboard(page: Page) {
  const paged = (total: number) => ({ total, page: 1, limit: 100 });
  const tanks = [1, 2, 3, 4, 5, 6].map((n) => tank(n)).concat(tank(7, 'maintenance'));
  await page.route('**/api/company/tanks?**', (r) => ok(r, { tanks, ...paged(7) }));
  await page.route('**/api/company/batches?**', (r) =>
    ok(r, {
      batches: [batch(1, 'active'), batch(2, 'active'), batch(3, 'finished')],
      ...paged(3),
    }),
  );
  await page.route('**/api/company/water-qualities?**', (r) =>
    ok(r, { waterQualities, ...paged(waterQualities.length) }),
  );
  await page.route('**/api/company/feedings?**', (r) =>
    ok(r, {
      feedings: [
        feeding(1, 'Tilápia engorda A', 128.5),
        feeding(2, 'Tilápia engorda B', 96),
        feeding(3, 'Tambaqui recria', 54.2),
        feeding(4, 'Alevinos março', 12),
      ],
      ...paged(4),
    }),
  );
  await page.route('**/api/company/alerts/unread-count', (r) => ok(r, { count: 6 }));
  await page.route('**/api/company/alerts?**', (r) =>
    ok(r, {
      alerts: [
        alert('a1', 'warning', 'Temperatura acima de 32 °C no Viveiro 03', 3),
        alert('a2', 'critical', 'O₂ abaixo de 5 mg/L no Viveiro 02', 2),
        alert('a3', 'warning', 'Estoque de ração 32% abaixo do mínimo', 20),
      ],
      total: 3,
      page: 1,
      perPage: 25,
      lastPage: 1,
    }),
  );
}
