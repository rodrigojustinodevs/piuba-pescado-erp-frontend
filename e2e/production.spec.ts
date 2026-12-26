import { expect, test, type Page } from '@playwright/test';
import {
  apiPlanFixture,
  contentFixture,
  draftFixture,
} from '../src/features/managementPlan/testing/planFixtures';
import { fail, mockManagementPlans, ok, signIn } from './mockApi';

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

  const pending = {
    ...apiPlanFixture,
    status: 'pending' as const,
    isInProgress: true,
    aiModelVersion: null,
    content: null,
  };

  async function openPlanTab(page: Page) {
    await page.route('**/api/company/batches/b1', (route) => ok(route, batch));
    await page.goto('/company/batches/b1?aba=plano-manejo');
    await expect(page.getByRole('heading', { name: 'Plano de Manejo (IA)' })).toBeVisible();
  }

  async function submitGeneration(page: Page) {
    await page.getByRole('button', { name: 'Gerar plano' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Gerar Plano' }).click();
  }

  test('detalhes do lote levam aos planos já gerados', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 1, biometries: [] });
    await page.route('**/api/company/batches/b1', (route) => ok(route, batch));
    await mockManagementPlans(page, [apiPlanFixture]);

    await page.goto('/company/batches');
    await page.getByRole('button', { name: 'Ações' }).first().click();
    await page.getByRole('menuitem', { name: 'Ver detalhes' }).click();
    await page.getByRole('link', { name: 'Ver planos de manejo' }).click();

    await expect(page).toHaveURL(/\/company\/batches\/b1\?aba=plano-manejo$/);
    await expect(page.getByText('Aguardando revisão')).toBeVisible();
  });

  test('gera com metas a partir do lote: Na fila → Aguardando revisão', async ({
    page,
    baseURL,
  }) => {
    await signIn(page, baseURL!, 'operator');
    await mockProduction(page, { feedings: 1, biometries: [] });
    await page.route('**/api/company/batches/b1', (route) => ok(route, batch));
    const plans = await mockManagementPlans(page, []);
    let body: unknown;
    await page.route('**/api/company/batches/b1/management-plan/generate', (route) => {
      body = route.request().postDataJSON();
      plans.set([pending]);
      return ok(route, pending, 202);
    });

    await page.goto('/company/batches');
    await page.getByRole('button', { name: 'Ações' }).first().click();
    await page.getByRole('menuitem', { name: 'Ver detalhes' }).click();
    await page.getByRole('button', { name: 'Criar Plano de Manejo' }).click();
    await page.getByRole('button', { name: 'Personalizar (opcional)' }).click();
    await page.getByLabel('Peso-alvo (g)').fill('0');
    await page.getByRole('button', { name: 'Gerar Plano' }).click();
    await expect(page.getByText('O peso deve ser maior que zero')).toBeVisible();
    await page.getByLabel('Peso-alvo (g)').fill('800');
    await page.getByRole('button', { name: 'Gerar Plano' }).click();

    await expect(page).toHaveURL(/\/company\/batches\/b1\?aba=plano-manejo$/);
    expect(body).toEqual({ targetWeightG: 800 });
    await expect(page.getByText('Na fila')).toBeVisible();
    await expect(
      page.getByRole('status').filter({ hasText: 'A IA está escrevendo' }),
    ).toBeVisible();
    await expect(page.getByText('Biomassa na despesca')).toBeVisible();
    await expect(page.getByText(/Modelo:/)).toHaveCount(0);

    plans.set([apiPlanFixture]);
    await expect(page.getByText('Aguardando revisão')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(contentFixture.summary)).toBeVisible();
    await expect(page.getByText(contentFixture.disclaimer)).toBeVisible();
    await expect(page.getByText('Reduza o trato em dias nublados.')).toBeVisible();
    // Operador não revisa.
    await expect(page.getByRole('button', { name: 'Aprovar' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Rejeitar' })).toHaveCount(0);
  });

  test('geração que falha mostra o motivo e oferece gerar outro', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    const plans = await mockManagementPlans(page, [pending]);
    await openPlanTab(page);
    await expect(page.getByText('Na fila')).toBeVisible();
    plans.set([
      {
        ...pending,
        status: 'failed',
        isInProgress: false,
        failureReason: 'A IA não respondeu a tempo.',
      },
    ]);
    await expect(page.getByText('A IA não respondeu a tempo.')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('button', { name: 'Gerar outro' })).toBeVisible();
  });

  test('422 sem campo: mensagem no diálogo, que continua aberto', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockManagementPlans(page, []);
    await page.route('**/management-plan/generate', (route) =>
      fail(route, 422, 'Registre uma biometria para gerar o plano.'),
    );
    await openPlanTab(page);
    await submitGeneration(page);
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('alert')).toHaveText(
      'Registre uma biometria para gerar o plano.',
    );
    await expect(dialog.getByRole('button', { name: 'Gerar Plano' })).toBeEnabled();
  });

  test('422 com campo: erro no campo, com a seção aberta', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockManagementPlans(page, []);
    await page.route('**/management-plan/generate', (route) =>
      fail(route, 422, 'Dados inválidos.', {
        fieldErrors: { targetWeightG: ['Peso abaixo do atual.'] },
      }),
    );
    await openPlanTab(page);
    await submitGeneration(page);
    await expect(page.getByText('Peso abaixo do atual.')).toBeVisible();
    await expect(page.getByLabel('Peso-alvo (g)')).toBeFocused();
  });

  test('409: fecha o diálogo e mostra o plano em andamento', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    const plans = await mockManagementPlans(page, []);
    await page.route('**/management-plan/generate', (route) => {
      plans.set([pending]);
      return fail(route, 409, 'Este lote já tem um plano em geração.');
    });
    await openPlanTab(page);
    await submitGeneration(page);
    await expect(page.getByText('Este lote já tem um plano em geração.')).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.getByText('Na fila')).toBeVisible();
  });

  test('429 do limite diário: botão bloqueado até amanhã', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockManagementPlans(page, []);
    await page.route('**/management-plan/generate', (route) =>
      route.fulfill({
        status: 429,
        headers: { 'Retry-After': '40000' },
        contentType: 'application/json',
        body: JSON.stringify({ success: false, error: 'Limite diário da empresa atingido.' }),
      }),
    );
    await openPlanTab(page);
    await submitGeneration(page);
    await expect(page.getByText('Limite diário da empresa atingido.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Disponível amanhã' })).toBeDisabled();
  });

  test('requiresAttention bloqueia só a aprovação', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'manager');
    await mockManagementPlans(page, [{ ...apiPlanFixture, requiresAttention: true }]);
    await openPlanTab(page);
    await expect(page.getByText(/não pode ser aprovado\. Rejeite e gere outro\./)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Aprovar' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Rejeitar' })).toBeEnabled();
  });

  test('aprovar avisa qual versão deixa de valer e atualiza as duas', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'manager');
    const current = { ...apiPlanFixture, id: 'plan-0', version: 1, status: 'approved' as const };
    const plans = await mockManagementPlans(page, [apiPlanFixture, current]);
    await page.route('**/management-plan/plan-1/review', (route) => {
      const approved = { ...apiPlanFixture, status: 'approved' as const };
      plans.set([approved, { ...current, status: 'superseded' }]);
      return ok(route, approved);
    });
    await openPlanTab(page);
    // Abre por padrão o plano em vigor.
    await expect(page.getByRole('button', { name: /Versão 1/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await page.getByRole('button', { name: /Versão 2/ }).click();
    await page.getByRole('button', { name: 'Aprovar' }).click();
    await expect(page.getByText(/A versão 1 deixará de valer\./)).toBeVisible();
    await page.getByRole('button', { name: 'Sim, Aprovar' }).click();
    await expect(page.getByRole('button', { name: /Versão 2 Em vigor/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Versão 1 Substituído/ })).toBeVisible();
  });

  test('plano antigo, só com itens, continua visível', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockManagementPlans(page, [
      {
        ...apiPlanFixture,
        version: null,
        status: 'approved',
        content: null,
        calculatedDraft: null,
        items: [{ id: 'i1', category: 'feeding', dayOffset: 7, description: 'Ajustar o trato' }],
      },
    ]);
    await openPlanTab(page);
    await expect(page.getByRole('cell', { name: 'Ajustar o trato' })).toBeVisible();
  });

  test('360 px: o plano completo não estoura a largura', async ({ page, baseURL }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await signIn(page, baseURL!, 'manager');
    await mockManagementPlans(page, [{ ...apiPlanFixture, calculatedDraft: draftFixture }]);
    await openPlanTab(page);
    await expect(page.getByText(contentFixture.summary)).toBeVisible();
    await expect(page.locator('.recharts-surface').first()).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
