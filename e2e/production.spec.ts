import { expect, test, type Page } from '@playwright/test';
import { fail, ok, signIn } from './mockApi';

/** Fase 3: pré-condições do ciclo produtivo, alertas e cota de IA (BFF mockado). */

const batch = {
  id: 'b1',
  name: 'Lote Tilápia 01',
  description: null,
  entryDate: '2026-10-01',
  initialQuantity: 1000,
  species: 'Tilápia',
  status: 'active',
  cultivation: 'growout',
  tank: { id: 't1', name: 'Tanque 01' },
  createdAt: '2026-10-01 00:00:00',
  updatedAt: '2026-10-01 00:00:00',
};

const biometry = {
  id: 'bio1',
  batchId: 'b1',
  batchName: 'Lote Tilápia 01',
  biometryDate: '2026-11-20',
  averageWeight: 120,
  sampleWeight: 1200,
  sampleQuantity: 10,
  fcr: 1.4,
  biomassEstimated: 120000,
  densityAtTime: 12.5,
  recommendedRation: 3.6,
  createdAt: '2026-11-20 00:00:00',
  updatedAt: '2026-11-20 00:00:00',
};

async function mockProduction(
  page: Page,
  { feedings, biometries }: { feedings: number; biometries: unknown[] },
) {
  await page.route('**/api/company/batches?**', (route) =>
    ok(route, { batches: [batch], total: 1, page: 1, limit: 1000 }),
  );
  await page.route('**/api/company/feedings?**', (route) =>
    ok(route, { feedings: [], total: feedings, page: 1, limit: 1 }),
  );
  await page.route('**/api/company/biometries?**', (route) =>
    ok(route, { biometries, total: biometries.length, page: 1, limit: 100 }),
  );
}

async function openNewBiometry(page: Page) {
  await page.goto('/company/biometries');
  await page.getByRole('button', { name: 'Nova Biometria' }).click();
  await page.getByLabel('Lote').selectOption('b1');
}

test.describe('biometria', () => {
  test('lote sem alimentação: aviso e envio desabilitado', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 0, biometries: [] });
    await openNewBiometry(page);
    await expect(page.getByText(/ainda não tem alimentação registrada/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Criar biometria' })).toBeDisabled();
  });

  test('uma biometria por data', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 3, biometries: [biometry] });
    await openNewBiometry(page);
    await page.getByLabel('Data da biometria').fill('2026-11-20');
    await expect(page.getByText('Já existe uma biometria deste lote nesta data.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Criar biometria' })).toBeDisabled();
  });
});

test.describe('alimentação', () => {
  test('mostra a ração recomendada e avisa desvio acima de 20%', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 3, biometries: [biometry] });
    await page.route('**/api/company/supplies?**', (route) =>
      ok(route, { supplies: [], total: 0, page: 1, limit: 500 }),
    );
    await page.goto('/company/feedings');
    await page.getByRole('button', { name: 'Nova Alimentação' }).click();
    await page.getByLabel('Lote').selectOption('b1');
    await expect(page.getByText(/Ração recomendada pela última biometria: 3,6\./)).toBeVisible();
    await page.getByLabel('Quantidade fornecida').fill('5');
    await expect(page.getByText(/acima dela; desvios maiores que 20% geram alerta/)).toBeVisible();
  });

  test('422 de domínio mostra a mensagem da API', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 3, biometries: [biometry] });
    await page.route('**/api/company/supplies?**', (route) =>
      ok(route, {
        supplies: [{ id: 's1', name: 'Ração 32%', defaultUnit: 'kg', currentStock: 40 }],
        total: 1,
        page: 1,
        limit: 500,
      }),
    );
    await page.route('**/api/company/feedings', (route) =>
      route.request().method() === 'POST'
        ? fail(route, 422, 'Este insumo não tem estoque cadastrado.')
        : route.fallback(),
    );
    await page.goto('/company/feedings');
    await page.getByRole('button', { name: 'Nova Alimentação' }).click();
    await page.getByLabel('Lote').selectOption('b1');
    await page.getByLabel('Data e hora da alimentação').fill('2026-11-27T08:00');
    await page.getByLabel('Quantidade fornecida').fill('3');
    await page.getByLabel('Tipo de ração').selectOption({ index: 1 });
    await page.getByLabel('Estoque*').selectOption('s1');
    await expect(page.getByText('Saldo em estoque: 40 kg.')).toBeVisible();
    await page.getByLabel('Redução de estoque').fill('3');
    await page
      .getByRole('button', { name: /Criar|Registrar|Salvar/ })
      .last()
      .click();
    await expect(page.getByText('Este insumo não tem estoque cadastrado.')).toBeVisible();
  });
});

test.describe('alertas', () => {
  test('contador no header e resolver todos com confirmação', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'manager');
    await page.route('**/api/company/alerts/unread-count', (route) => ok(route, { count: 3 }));
    await page.route('**/api/company/alerts?**', (route) =>
      ok(route, {
        alerts: [
          {
            id: 'a1',
            alertType: 'low_oxygen',
            message: 'O₂ abaixo de 5 mg/L no Tanque 01',
            status: 'pending',
            severity: 'critical',
            category: 'dissolved_oxygen',
            tankId: 't1',
            batchId: null,
            occurrences: 2,
            lastTriggeredAt: '2026-11-27T08:00:00-03:00',
            resolvedAt: null,
            createdAt: null,
          },
        ],
        total: 1,
        page: 1,
        perPage: 25,
        lastPage: 1,
      }),
    );
    let resolvedAll = false;
    await page.route('**/api/company/alerts/resolve-all', (route) => {
      resolvedAll = true;
      return ok(route, { resolved: 3 });
    });

    await page.goto('/dashboard');
    await page.getByRole('link', { name: 'Alertas: 3 pendentes' }).click();
    await expect(page).toHaveURL(/\/company\/alerts$/);
    await expect(page.getByText('O₂ abaixo de 5 mg/L no Tanque 01')).toBeVisible();
    await expect(page.getByText('Crítico')).toBeVisible();

    await page.getByRole('button', { name: 'Resolver todos' }).click();
    await page.getByRole('button', { name: 'Resolver todos' }).last().click();
    await expect.poll(() => resolvedAll).toBe(true);
  });

  test('operator vê os alertas, mas não resolve', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await page.route('**/api/company/alerts/unread-count', (route) => ok(route, { count: 1 }));
    await page.route('**/api/company/alerts?**', (route) =>
      ok(route, { alerts: [], total: 0, page: 1, perPage: 25, lastPage: 1 }),
    );
    await page.goto('/company/alerts');
    await expect(page.getByRole('heading', { name: 'Alertas' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Resolver todos' })).toHaveCount(0);
  });
});

test.describe('plano de manejo IA', () => {
  test('402 QUOTA_EXHAUSTED ao gerar: modal com a cota', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator', {
      status: 'trialing',
      readOnly: false,
      daysLeftInTrial: 20,
      extra: [
        {
          key: 'ai.management_plan',
          type: 'quota',
          label: 'Plano de manejo com IA',
          enabled: true,
          limit: 1,
          used: 0,
          remaining: 1,
          resetPeriod: 'never',
          resetsAt: null,
        },
      ],
    });
    await mockProduction(page, { feedings: 1, biometries: [] });
    await page.route('**/api/company/batches/b1/management-plan/generate', (route) =>
      fail(route, 402, 'Você usou toda a cota desta funcionalidade no seu plano.', {
        code: 'QUOTA_EXHAUSTED',
        details: {
          feature: 'ai.management_plan',
          limit: 1,
          used: 1,
          current_plan: 'free',
          required_plan: 'professional',
          resets_at: null,
        },
      }),
    );

    await page.goto('/company/batches');
    await page.getByRole('button', { name: 'Ações' }).first().click();
    await page.getByRole('menuitem', { name: 'Ver detalhes' }).click();
    await page.getByRole('button', { name: 'Criar Plano de Manejo' }).click();
    await expect(page.getByText(/Cota de IA: 0 de 1 geração usada\. Resta 1\./)).toBeVisible();
    await page.getByRole('button', { name: 'Gerar Plano' }).click();

    const dialog = page.getByRole('dialog').filter({ hasText: 'Cota do plano esgotada' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('faça upgrade para o Professional');
  });
});
