import { expect, test } from '@playwright/test';
import { mockDashboard } from './dashboardFixtures';
import { fail, signIn } from './mockApi';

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
