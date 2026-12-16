import { expect, test, type Page } from '@playwright/test';
import { fail, ok, signIn } from './mockApi';

/** Fase 2: login, recuperação de senha e onboarding, com o BFF mockado. */

test.describe('login', () => {
  test('5 tentativas: bloqueio com espera e botão desabilitado', async ({ page }) => {
    await page.route(/\/api\/auth\/?$/, (route) =>
      route.request().method() === 'POST'
        ? route.fulfill({
            status: 429,
            contentType: 'application/json',
            headers: { 'retry-after': '42' },
            body: JSON.stringify({ success: false, error: 'bloqueado', code: 'LOGIN_LOCKED' }),
          })
        : ok(route, { isAuthenticated: false }),
    );
    await page.goto('/login');
    await page.getByLabel('E-mail').fill('op@piuba.test');
    await page.getByLabel('Senha', { exact: true }).fill('senha-errada');
    await page.getByRole('button', { name: 'Entrar' }).click();

    await expect(page.getByText(/Aguarde 1 minuto e tente de novo\./)).toBeVisible();
    await expect(page.getByRole('button', { name: /Tente de novo em \d+\s+s/ })).toBeDisabled();
  });

  test('credencial errada não bloqueia o botão', async ({ page }) => {
    await page.route(/\/api\/auth\/?$/, (route) =>
      route.request().method() === 'POST'
        ? fail(route, 401, 'credenciais')
        : ok(route, { isAuthenticated: false }),
    );
    await page.goto('/login');
    await page.getByLabel('E-mail').fill('op@piuba.test');
    await page.getByLabel('Senha', { exact: true }).fill('senha-errada');
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(page.getByText(/Verifique e-mail e senha/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Entrar' })).toBeEnabled();
  });
});

test.describe('recuperação de senha', () => {
  test('esqueci a senha responde sempre de forma genérica', async ({ page }) => {
    await page.route('**/api/auth/forgot-password', (route) => ok(route, { ok: true }));
    await page.goto('/forgot-password');
    await page.getByLabel('E-mail').fill('qualquer@piuba.test');
    await page.getByRole('button', { name: /enviar/i }).click();
    await expect(
      page.getByText(
        'Se o e-mail estiver cadastrado, enviaremos as instruções para redefinir a senha.',
      ),
    ).toBeVisible();
  });

  test('redefinição: checklist da senha e link para token expirado', async ({ page }) => {
    await page.route('**/api/auth/reset-password', (route) =>
      fail(route, 422, 'Token inválido ou expirado.'),
    );
    await page.goto('/reset-password?token=abc&email=op%40piuba.test');

    const rule = page.getByRole('list', { name: 'Requisitos da senha' }).getByRole('listitem');
    await expect(rule).toContainText('(pendente)');
    await page.getByLabel('Nova senha', { exact: true }).fill('senha-nova-1');
    await expect(rule).toContainText('(atendido)');

    await page.getByLabel('Confirmar nova senha').fill('senha-nova-1');
    await page.getByRole('button', { name: 'Redefinir senha' }).click();
    await expect(page.getByText('Token inválido ou expirado.')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Solicitar novo link' })).toHaveAttribute(
      'href',
      '/forgot-password',
    );
  });
});

const progress = {
  companyId: 'c1',
  steps: [{ step: 'tanks', status: 'pending', completedAt: null }],
  dismissedAt: null,
  updatedAt: '2026-11-27T00:00:00Z',
};

async function mockOnboarding(page: Page, tanks: number) {
  await page.route('**/api/company/onboarding', (route) => ok(route, progress));
  await page.route('**/api/company/onboarding/steps/**', (route) =>
    ok(route, { ...progress, steps: [{ step: 'tanks', status: 'completed', completedAt: null }] }),
  );
  await page.route('**/api/company/tanks?**', (route) =>
    ok(route, { tanks: [], total: tanks, page: 1, limit: 1 }),
  );
}

test.describe('onboarding', () => {
  test('company_admin sem tanque: concluir desabilitado com o motivo', async ({
    page,
    baseURL,
  }) => {
    await signIn(page, baseURL!, 'company_admin');
    await mockOnboarding(page, 0);
    await page.goto('/dashboard');
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: 'Concluir' })).toBeDisabled();
    await expect(dialog).toContainText('Para concluir, cadastre pelo menos um tanque.');
    await expect(dialog).toContainText('Tanque inativo não ocupa vaga.');
    await expect(dialog).toContainText('2 de 3');
  });

  test('company_admin com tanque: concluir liberado', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'company_admin');
    await mockOnboarding(page, 1);
    await page.goto('/dashboard');
    await expect(page.getByRole('dialog').getByRole('button', { name: 'Concluir' })).toBeEnabled();
  });

  test('operator não vê o onboarding', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'operator');
    await mockOnboarding(page, 0);
    await page.goto('/dashboard');
    await expect(page.getByText('Não foi possível carregar o dashboard')).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('somente leitura: onboarding oculto', async ({ page, baseURL }) => {
    await signIn(page, baseURL!, 'company_admin', {
      status: 'expired',
      readOnly: true,
      daysLeftInTrial: 0,
    });
    await mockOnboarding(page, 0);
    await page.goto('/dashboard');
    await expect(page.getByRole('alert').filter({ hasText: 'Somente leitura.' })).toBeVisible();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});
