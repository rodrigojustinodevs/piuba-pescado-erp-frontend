import { expect, test } from '@playwright/test';
import { fail, signIn } from './mockApi';

/**
 * Fluxos da Fase 1 com o BFF mockado (`page.route`): banners de plano, sessão
 * encerrada, sem acesso à empresa e modal de plano. Não dependem da API real.
 *
 * O refresh com fila acontece no servidor (BFF/proxy) e não passa pelo browser;
 * está coberto nos testes unitários (sessionRefresh, withAuthGuard, proxy, httpClient).
 */

test.describe('acesso e plano', () => {
  test('Free expirado: banner persistente de somente leitura', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator', {
      status: 'expired',
      readOnly: true,
      daysLeftInTrial: 0,
    });
    await page.goto('/dashboard');
    const banner = page.getByRole('alert').filter({ hasText: 'Somente leitura.' });
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Peça a um administrador');
    // Operador não vê o CTA de billing.
    await expect(banner.getByRole('link')).toHaveCount(0);
  });

  test('somente leitura: cadastro aberto pela URL não envia', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'company_admin', {
      status: 'expired',
      readOnly: true,
      daysLeftInTrial: 0,
    });
    await page.goto('/company/clients/create');
    await expect(page.getByLabel(/O teste gratuito terminou/)).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeDisabled();
  });

  test('teste em D-3: aviso com CTA para admin, dispensável', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'admin', {
      status: 'trialing',
      readOnly: false,
      daysLeftInTrial: 3,
    });
    await page.goto('/dashboard');
    const banner = page
      .getByRole('status')
      .filter({ hasText: 'O teste gratuito termina em 3 dias.' });
    await expect(banner).toBeVisible();
    await expect(banner.getByRole('link', { name: 'Ver planos' })).toBeVisible();
    await banner.getByRole('button', { name: 'Dispensar aviso do teste' }).click();
    await expect(banner).toBeHidden();
  });

  test('teste em D-5: sem aviso', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'admin', {
      status: 'trialing',
      readOnly: false,
      daysLeftInTrial: 5,
    });
    await page.goto('/dashboard');
    await expect(page.getByText(/O teste gratuito termina/)).toHaveCount(0);
  });

  test('pagamento em atraso: escrita liberada, aviso para todos', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator', {
      status: 'overdue',
      readOnly: false,
      daysLeftInTrial: null,
    });
    await page.goto('/dashboard');
    await expect(page.getByRole('alert').filter({ hasText: 'Pagamento em atraso.' })).toContainText(
      'Os registros continuam liberados.',
    );
  });

  test('401 do BFF: vai ao login com "sessão encerrada"', async ({ page, baseURL }) => {
    await signIn(page, baseURL!);
    // Como o BFF real: refresh recusado → 401 SESSION_ENDED + cookie apagado.
    await page.route('**/api/company/tanks**', (route) =>
      route.fulfill({
        status: 401,
        contentType: 'application/json',
        headers: { 'set-cookie': 'auth_token=; Path=/; Max-Age=0' },
        body: JSON.stringify({
          success: false,
          error: 'Sua sessão foi encerrada.',
          code: 'SESSION_ENDED',
        }),
      }),
    );
    await page.goto('/company/tanks');
    await expect(page).toHaveURL(/\/login\?reason=session_ended$/);
    await expect(
      page.getByText('Sua sessão foi encerrada. Entre novamente para continuar.'),
    ).toBeVisible();
  });

  test('403 COMPANY_ACCESS_DENIED: tela sem acesso, sem logout', async ({ page, baseURL }) => {
    await signIn(page, baseURL!);
    await page.route('**/api/company/tanks**', (route) =>
      fail(route, 403, 'x', { code: 'COMPANY_ACCESS_DENIED' }),
    );
    await page.goto('/company/tanks');
    await expect(page.getByRole('heading', { name: 'Sem acesso a esta empresa' })).toBeVisible();
    await expect(page.getByRole('button', { name: /Fazenda Dois/ })).toBeVisible();
    await expect(page).toHaveURL(/\/company\/tanks$/);
  });

  test('402 PLAN_FEATURE_REQUIRED: modal com o plano exigido', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'admin');
    await page.route('**/api/company/tanks**', (route) =>
      fail(route, 402, 'Recurso fora do plano.', {
        code: 'PLAN_FEATURE_REQUIRED',
        details: { feature: 'inventory.basic', current_plan: 'free', required_plan: 'starter' },
      }),
    );
    await page.goto('/company/tanks');
    const dialog = page.getByRole('dialog');
    await expect(
      dialog.getByRole('heading', { name: 'Disponível no plano Starter' }),
    ).toBeVisible();
    await expect(dialog.getByRole('link', { name: 'Ver plano Starter' })).toHaveAttribute(
      'href',
      '/dashboard/assinatura/planos?destaque=starter',
    );
  });
});
