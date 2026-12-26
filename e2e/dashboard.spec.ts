import { expect, test } from '@playwright/test';
import { mockDashboard } from './dashboardFixtures';
import { fail, ok, signIn } from './mockApi';

test.describe('dashboard', () => {
  test('mostra primeiro os viveiros que precisam de atenção', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    await page.goto('/dashboard');

    await expect(page.getByRole('heading', { name: 'Visão geral' })).toBeVisible();
    const ponds = page.getByRole('region', { name: 'Situação dos viveiros' });
    await expect(ponds).toContainText('1 em nível crítico e 1 em atenção, de 6 ativos');
    await expect(ponds.getByRole('listitem')).toHaveCount(6);
    await expect(ponds.getByRole('listitem').nth(0)).toContainText('Viveiro 02');
    await expect(ponds.getByRole('listitem').nth(0)).toContainText('Crítica');
    await expect(ponds.getByRole('listitem').nth(1)).toContainText('Viveiro 03');
    await expect(ponds.getByRole('listitem').nth(2)).toContainText('Sem leitura');

    const alerts = page.getByRole('region', { name: 'Alertas pendentes' });
    await expect(alerts.getByRole('listitem').first()).toContainText('O₂ abaixo de 5 mg/L');
    // Escape unicode escrito como texto no JSX já apareceu na tela uma vez.
    await expect(page.locator('main')).not.toContainText(String.raw`\u00A0`);
  });

  test('operador: atividade fica pendente até o registro ser salvo', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    // Medições só do dia anterior: a atividade começa pendente e conclui após o POST.
    let measured = false;
    const at = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
    const row = (id: string, hours: number) => ({
      id,
      measuredAt: at(hours),
      temperature: '27',
      dissolvedOxygen: '6',
      ph: '7',
      ammonia: '0',
      quality: 'good',
      tank: { id: 't1', name: 'Viveiro 01', sensor: null },
    });
    let posted: Record<string, unknown> = {};
    await page.route(/\/api\/company\/water-qualities/, (r) => {
      if (r.request().method() === 'POST') {
        measured = true;
        posted = r.request().postDataJSON();
        return ok(r, row('new', 0));
      }
      const waterQualities = [...(measured ? [row('new', 0)] : []), row('old', 26)];
      return ok(r, { waterQualities, total: waterQualities.length, page: 1, limit: 100 });
    });
    await page.goto('/dashboard');

    const routine = page.getByRole('region', { name: 'Minhas atividades' });
    // 2 lotes ativos em 2 viveiros: 2 medições + 2 alimentações; o lote finalizado não entra.
    await expect(routine.getByRole('listitem')).toHaveCount(4);
    await routine.getByRole('button', { name: 'Medir a água em Viveiro 01, pendente' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('combobox')).toContainText('Viveiro 01');
    await expect(dialog.getByLabel(/Data e hora da medição/)).not.toHaveValue('');
    await dialog.getByLabel(/^pH/).fill('7');
    await dialog.getByLabel(/Oxigênio dissolvido/).fill('6');
    await dialog.getByLabel(/^Temperatura/).fill('27');
    await dialog.getByRole('button', { name: 'Registrar medição' }).click();

    await expect(dialog).toBeHidden();
    expect(posted.tankId).toBe('t1');
    await expect(
      routine.getByRole('button', { name: /Medir a água em Viveiro 01, concluída/ }),
    ).toBeVisible();
  });

  test('alimentar abre o registro com o lote preenchido', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    await page.goto('/dashboard');
    await page
      .getByRole('region', { name: 'Minhas atividades' })
      .getByRole('button', { name: /Alimentar Lote 2 em Viveiro 02/ })
      .click();
    await expect(page.getByRole('dialog').getByLabel(/^Lote/)).toHaveValue('b2');
  });

  test('quadro de atividades é só do operador e bloqueia em somente leitura', async ({
    page,
    baseURL,
  }) => {
    await signIn(page, baseURL!, 'operator', {
      status: 'expired',
      readOnly: true,
      daysLeftInTrial: 0,
    });
    await mockDashboard(page);
    await page.goto('/dashboard');
    const routine = page.getByRole('region', { name: 'Minhas atividades' });
    await expect(routine.getByRole('button').first()).toBeDisabled();

    await page.context().clearCookies();
    await signIn(page, baseURL!, 'manager');
    await mockDashboard(page);
    await page.goto('/dashboard');
    await expect(page.getByRole('region', { name: 'Situação dos viveiros' })).toBeVisible();
    await expect(routine).toHaveCount(0);
  });

  test('alterna o gráfico entre temperatura e oxigênio', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    await page.goto('/dashboard');
    await expect(page.getByRole('img', { name: /^Temperatura, média diária/ })).toBeVisible();
    await page.getByRole('tab', { name: 'Oxigênio' }).click();
    await expect(page.getByRole('img', { name: /^Oxigênio, média diária/ })).toBeVisible();
  });

  test('falha em um módulo não derruba os outros', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    await page.route('**/api/company/feedings?**', (r) => fail(r, 403, 'Sem permissão.'));
    await page.goto('/dashboard');
    const feed = page.getByRole('region', { name: 'Ração por lote' });
    await expect(feed.getByRole('button', { name: 'Tentar novamente' })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByRole('region', { name: 'Situação dos viveiros' })).toContainText(
      'Viveiro 02',
    );
  });

  test('não gera rolagem horizontal em 360px', async ({ page, baseURL }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await signIn(page, baseURL!, 'operator');
    await mockDashboard(page);
    await page.goto('/dashboard');
    await expect(page.getByRole('region', { name: 'Últimas leituras' })).toContainText('Viveiro');
    // O conteúdo rola dentro do layout: mede o contêiner, não só o documento.
    const overflow = await page
      .getByRole('heading', { name: 'Visão geral' })
      .evaluate((heading) => {
        let widest = 0;
        for (let el = heading.parentElement; el; el = el.parentElement) {
          widest = Math.max(widest, el.scrollWidth - el.clientWidth);
        }
        return widest;
      });
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
