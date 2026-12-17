import { expect, test } from '@playwright/test';
import { ok, signIn } from './mockApi';

/** A API só devolve `company.id` do usuário para o master admin. */
const target = {
  id: 'u2',
  name: 'Maria Operadora',
  email: 'maria@piuba.test',
  role: 'operator',
  status: 'active',
  company: { name: 'Fazenda Um' },
};

test('company_admin altera o perfil de um usuário', async ({ page, baseURL }) => {
  await signIn(page, baseURL!, 'company_admin');
  await page.route(/\/api\/company\/users(\?.*)?$/, (route) =>
    ok(route, { users: [target], total: 1, page: 1, limit: 25 }),
  );
  await page.route('**/api/company/users/u2/role', (route) => ok(route, target));

  await page.goto('/dashboard/usuarios');
  await page
    .getByRole('row')
    .filter({ hasText: target.email })
    .getByRole('button', { name: 'Ações' })
    .click();
  await page.getByRole('menuitem', { name: /perfil/i }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Perfil de acesso').click();
  await page.getByRole('option', { name: 'Gerente' }).click();

  const [request] = await Promise.all([
    page.waitForRequest((r) => r.method() === 'PATCH', { timeout: 10_000 }),
    dialog.getByRole('button', { name: 'Confirmar' }).click(),
  ]);
  expect(request.postDataJSON()).toEqual({ role: 'manager', companyId: 'c1' });
});
