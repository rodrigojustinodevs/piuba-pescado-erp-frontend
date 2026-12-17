import { expect, test, type Page } from '@playwright/test';
import { fail, ok, signIn } from './mockApi';

/** Fase 2: login e recuperação de senha, com o BFF mockado. */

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
