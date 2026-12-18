import { expect, test, type APIRequestContext, type Page } from '@playwright/test';
import {
  E2E_EMAIL,
  E2E_PASSWORD,
  hasCredentials,
  login,
  loginAndWaitForDashboard,
} from './helpers';

/**
 * Edição e ações pela tela, conferindo na API o que foi gravado.
 * Grava dados: só roda com E2E_WRITE=1. E2E_API_URL aponta para a API usada pelo front.
 * Ambiente descartável e comandos: e2e/README.md. Os testes de master admin pedem
 * E2E_MASTER_EMAIL (mesma senha).
 */
const API = process.env.E2E_API_URL ?? 'http://localhost:8005';
const MASTER_EMAIL = process.env.E2E_MASTER_EMAIL;
const run = `E2E ${Date.now().toString().slice(-7)}`;
/** PNG 1×1, o menor anexo que a API aceita. */
const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

type Json = Record<string, any>;

test.describe('escrita pela tela', () => {
  // Um login por vez e a mesma empresa: os testes não podem correr em paralelo.
  test.describe.configure({ mode: 'default' });

  test.skip(
    !process.env.E2E_WRITE || !hasCredentials,
    'Defina E2E_WRITE=1, E2E_EMAIL e E2E_PASSWORD',
  );
  test.setTimeout(90_000);

  let api: APIRequestContext;
  let companyId: string;
  const cleanup: string[] = [];

  async function call(method: 'get' | 'post', path: string, data?: Json) {
    const res = await api[method](`/api/company/${path}`, data ? { data } : undefined);
    expect(res.ok(), `${method} ${path}: ${res.status()} ${await res.text()}`).toBeTruthy();
    return ((await res.json().catch(() => ({}))) as Json).response;
  }

  /** Espera a resposta do BFF disparada pela ação e exige sucesso. */
  async function submit(page: Page, method: string, url: RegExp, action: () => Promise<void>) {
    const [res] = await Promise.all([
      page.waitForResponse((r) => r.request().method() === method && url.test(r.url()), {
        timeout: 20_000,
      }),
      action(),
    ]);
    expect(res.ok(), `${method} ${res.url()}: ${res.status()} ${await res.text()}`).toBeTruthy();
  }

  async function rowAction(page: Page, text: string, action: string) {
    await page
      .getByRole('row')
      .filter({ hasText: text })
      .getByRole('button', { name: 'Ações' })
      .click();
    await page.getByRole('menuitem', { name: action }).click();
  }

  test.beforeAll(async ({ playwright }) => {
    const anon = await playwright.request.newContext({ baseURL: API });
    const res = await anon.post('/api/auth/login', {
      data: { email: E2E_EMAIL, password: E2E_PASSWORD },
      headers: { Accept: 'application/json' },
    });
    const { token } = ((await res.json()) as Json).response;
    api = await playwright.request.newContext({
      baseURL: API,
      extraHTTPHeaders: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    });
    const me = ((await (await api.get('/api/auth/me')).json()) as Json).response;
    const user = me.user ?? me;
    companyId = user.companyId ?? user.company?.id ?? user.companies?.[0]?.id;
    expect(companyId, `empresa não identificada em /me: ${Object.keys(user)}`).toBeTruthy();
    await anon.dispose();
  });

  test.afterAll(async () => {
    const failures: string[] = [];
    for (const path of cleanup.splice(0).reverse()) {
      const res = await api.delete(`/api/company/${path}`);
      // 404: o próprio teste já excluiu.
      if (!res.ok() && res.status() !== 404) failures.push(`${path}: ${res.status()}`);
    }
    await api.dispose();
    expect(failures, 'registros de teste que não foram excluídos').toEqual([]);
  });

  test.beforeEach(async ({ page }) => {
    await loginAndWaitForDashboard(page);
  });

  /** Reaproveita um tanque: o plano da empresa de teste pode não ter vaga. */
  async function existingTank() {
    const list = await call('get', 'tanks');
    let tank = (list.data ?? list.tanks ?? list)[0];
    if (!tank) {
      const types = await call('get', 'tank-types');
      tank = await call('post', 'tank', {
        companyId,
        tankTypeId: (types.data ?? types.tankTypes ?? types)[0].id,
        name: 'Tanque E2E base',
        capacityLiters: 1000,
        location: 'Galpão E2E',
        status: 'active',
      });
    }
    return (await call('get', `tank/${tank.id}`)) as Json;
  }

  /** A API permite um só lote ativo por tanque: reaproveita o que houver. */
  async function activeBatch() {
    const tank = await existingTank();
    const list = await call('get', 'batches?per_page=100');
    const current = (list.data ?? list.batches ?? list).find(
      (b: Json) => (b.tank?.id ?? b.tankId) === tank.id && b.status === 'active',
    );
    if (current) return current as Json;
    const batch = await call('post', 'batch', {
      tankId: tank.id,
      name: `${run} lote`,
      entryDate: '2026-12-01',
      initialQuantity: 500,
      species: 'Tilápia',
      cultivation: 'growout',
    });
    cleanup.push(`batch/${batch.id}`);
    return batch as Json;
  }

  test('tanque: editar o nome grava', async ({ page }) => {
    const tank = await existingTank();
    const original = {
      companyId,
      tankTypeId: tank.tankType.id,
      name: tank.name,
      capacityLiters: tank.capacityLiters,
      location: tank.location,
      status: tank.status,
    };
    const edited = `${run} tanque`;
    try {
      await page.goto('/company/tanks');
      await page.getByRole('button', { name: `Ações do tanque ${tank.name}`, exact: true }).click();
      await page.getByRole('menuitem', { name: 'Editar' }).click();
      const dialog = page.getByRole('dialog');
      await dialog.getByLabel('Nome *').fill(edited);
      await submit(page, 'PUT', /\/tanks\//, () =>
        dialog.getByRole('button', { name: /salvar|atualizar/i }).click(),
      );
      expect((await call('get', `tank/${tank.id}`)).name).toBe(edited);
    } finally {
      const res = await api.put(`/api/company/tank/${tank.id}`, { data: original });
      expect(res.ok(), `restaurar tanque: ${await res.text()}`).toBeTruthy();
    }
  });

  test('usuário sem cargo: editar grava', async ({ page }) => {
    const email = `e2e.${Date.now()}@example.com`;
    const user = await call('post', 'user', {
      name: `${run} usuario`,
      email,
      role: 'operator',
      status: 'active',
      companyId,
    });
    cleanup.push(`user/${user.id}`);
    await page.goto('/dashboard/usuarios');
    await page.getByPlaceholder(/Buscar por nome/).fill(email);
    await rowAction(page, email, 'Editar');
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Nome *').fill(`${run} usuario editado`);
    await submit(page, 'PUT', /\/users\//, () =>
      dialog.getByRole('button', { name: 'Salvar alterações' }).click(),
    );
    expect((await call('get', `user/${user.id}`)).name).toBe(`${run} usuario editado`);
  });

  test('sensor: criar com oxigênio e editar sem observações', async ({ page }) => {
    const tank = await existingTank();
    const name = `${run} sensor`;
    await page.goto('/company/sensors');
    await page.getByRole('button', { name: 'Novo Sensor' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Tanque *').click();
    await page.getByRole('option', { name: tank.name, exact: true }).click();
    await dialog.getByLabel('Tipo *').click();
    await page.getByRole('option', { name: 'Oxigênio Dissolvido' }).click();
    await dialog.getByLabel('Número de série *').fill(`SN-${Date.now()}`);
    await dialog.getByLabel('Unidade *').fill('mg/L');
    await dialog.getByLabel('Data de instalação *').fill('2026-12-01T08:00');
    await dialog.getByLabel('Nome *').fill(name);
    await dialog.getByLabel('Bateria (%) *').fill('90');
    await dialog.getByLabel('Última leitura *').fill('6');
    await submit(page, 'POST', /\/sensors$/, () =>
      dialog.getByRole('button', { name: /salvar|cadastrar|criar/i }).click(),
    );

    await page.getByRole('button', { name: `Ações do sensor ${name}` }).click();
    await page.getByRole('menuitem', { name: 'Editar' }).click();
    await dialog.getByLabel('Nome *').fill(`${name} editado`);
    let id = '';
    await submit(page, 'PUT', /\/sensors\/([^/?]+)/, async () => {
      page.once('request', (r) => (id = r.url().split('/sensors/')[1]));
      await dialog.getByRole('button', { name: /salvar|atualizar/i }).click();
    });
    cleanup.push(`sensor/${id}`);
    const saved = await call('get', `sensor/${id}`);
    expect(saved.name).toBe(`${name} editado`);
    expect(saved.sensorType ?? saved.sensor_type ?? saved.type).toBe('oxygen');

    await page.getByRole('button', { name: `Ações do sensor ${name} editado` }).click();
    await page.getByRole('menuitem', { name: 'Excluir' }).click();
    await submit(page, 'DELETE', /\/sensors\/[^/?]+/, () =>
      page
        .getByRole('alertdialog')
        .getByRole('button', { name: /excluir/i })
        .click(),
    );
  });

  test('compra: criar sem mexer na forma de pagamento; recebida não exclui', async ({ page }) => {
    const supplier = await call('post', 'supplier', {
      companyId,
      name: `${run} fornecedor`,
      contact: 'Contato E2E',
      phone: '85999990000',
      email: 'fornecedor.e2e@example.com',
    });
    cleanup.push(`supplier/${supplier.id}`);
    const supply = await call('post', 'supply', {
      companyId,
      name: `${run} insumo`,
      category: 'feed',
      unit: 'kg',
      unit_cost: 5,
      sale_price: 0,
      current_stock: 0,
      min_stock: 0,
      is_product: false,
      status: 'active',
    });
    cleanup.push(`supply/${supply.id}`);

    await page.goto('/company/purchases');
    await page.getByRole('button', { name: 'Nova Compra' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Fornecedor').selectOption(supplier.id);
    await dialog.getByLabel('Responsável').fill('Responsável E2E');
    await dialog.getByRole('combobox', { name: 'Item #1' }).selectOption(supply.id);
    await dialog.getByLabel('Preço unit.').fill('5');
    const code = await dialog.getByLabel('Código').inputValue();
    await submit(page, 'POST', /\/purchases$/, () =>
      dialog.getByRole('button', { name: 'Registrar compra' }).click(),
    );

    const list = await call('get', 'purchases?per_page=100');
    const purchase = (list.data ?? list.purchases ?? list).find((p: Json) => p.code === code);
    expect(purchase, `compra ${code} não encontrada`).toBeTruthy();

    await page.reload();
    // só compra aprovada pode ser recebida
    await rowAction(page, code, 'Editar');
    await dialog.getByLabel('Status').selectOption('approved');
    await submit(page, 'PUT', /\/purchases\//, () =>
      dialog.getByRole('button', { name: 'Atualizar compra' }).click(),
    );
    await rowAction(page, code, 'Receber compra');
    await dialog.getByRole('button', { name: 'Receber pendente' }).click();
    await submit(page, 'PATCH', /\/receive$/, () =>
      dialog.getByRole('button', { name: 'Confirmar recebimento' }).click(),
    );
    expect((await call('get', `purchase/${purchase.id}`)).status).toBe('received');

    await page.reload();
    await page
      .getByRole('row')
      .filter({ hasText: code })
      .getByRole('button', { name: 'Ações' })
      .click();
    await expect(page.getByRole('menuitem', { name: 'Ver detalhes' })).toBeVisible();
    // recebida continua editável (menos os itens); excluir não
    await expect(page.getByRole('menuitem', { name: 'Editar' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Excluir' })).toHaveCount(0);

    await page.getByRole('menuitem', { name: 'Editar' }).click();
    await expect(dialog.getByRole('combobox', { name: 'Item #1' })).toBeDisabled();
    await dialog.getByLabel('Observações').fill('Nota após o recebimento');
    await submit(page, 'PUT', /\/purchases\//, () =>
      dialog.getByRole('button', { name: 'Atualizar compra' }).click(),
    );
    const saved = await call('get', `purchase/${purchase.id}`);
    expect([saved.status, saved.notes]).toEqual(['received', 'Nota após o recebimento']);
  });

  test('estoque: movimentar pela tela muda o saldo', async ({ page }) => {
    const stock = await call('post', 'stock', {
      companyId,
      code: `E2E-${Date.now()}`,
      name: `${run} local`,
      type: 'warehouse',
      location: 'Galpão E2E',
      responsible: 'Responsável E2E',
      capacity: 100,
      status: 'active',
    });
    cleanup.push(`stock/${stock.id}`);
    const supply = await call('post', 'supply', {
      companyId,
      name: `${run} insumo estoque`,
      category: 'feed',
      unit: 'kg',
      unit_cost: 5,
      sale_price: 0,
      current_stock: 0,
      min_stock: 0,
      is_product: false,
      status: 'active',
    });
    cleanup.push(`supply/${supply.id}`);

    const balance = async (stockId: string = stock.id) => {
      const balances = await call('get', `stocks/${stockId}/balances`);
      const rows: Json[] = balances.data ?? balances.balances ?? balances;
      const row = rows.find((b) => (b.supplyId ?? b.supply?.id) === supply.id);
      return Number(row?.quantity ?? 0);
    };

    async function move(type: string, quantity: string, destination?: string) {
      await page.goto('/company/stocks');
      await rowAction(page, stock.name ?? `${run} local`, 'Movimentar');
      const dialog = page.getByRole('dialog');
      await dialog.getByLabel('Tipo de movimentação').selectOption(type);
      if (destination) await dialog.getByLabel('Local de destino').selectOption(destination);
      await dialog.getByLabel('Insumo').selectOption(supply.id);
      await dialog.getByLabel(type === 'ajuste' ? 'Novo saldo' : 'Quantidade').fill(quantity);
      await dialog.getByLabel('Motivo').fill(`Movimentação E2E ${type}`);
      // o saldo mostrado é o da API antes da movimentação
      const before = await balance();
      await expect(dialog.getByText(`Saldo atual neste local: ${before}`)).toBeVisible();
      await submit(page, 'POST', /\/movements$/, () =>
        dialog.getByRole('button', { name: 'Registrar movimentação' }).click(),
      );
      await expect(dialog).toHaveCount(0);
    }

    await move('entrada', '7');
    expect(await balance()).toBe(7);
    await move('saida', '2');
    expect(await balance()).toBe(5);
    await move('ajuste', '3');
    expect(await balance()).toBe(3);

    const target = await call('post', 'stock', {
      companyId,
      code: `E2E-D-${Date.now()}`,
      name: `${run} destino`,
      type: 'warehouse',
      location: 'Galpão E2E',
      responsible: 'Responsável E2E',
      capacity: 100,
      status: 'active',
    });
    cleanup.push(`stock/${target.id}`);
    await move('transferencia', '1', target.id);
    expect([await balance(), await balance(target.id)]).toEqual([2, 1]);
  });

  test('transação financeira: editar e excluir', async ({ page }) => {
    const category = await call('post', 'financial-category', {
      companyId,
      name: `${run} categoria`,
      type: 'expense',
    });
    cleanup.push(`financial-category/${category.id}`);
    const description = `${run} transacao`;
    const tx = await call('post', 'financial-transaction', {
      financial_category_id: category.id,
      type: 'expense',
      status: 'pending',
      amount: 10,
      due_date: '2026-12-31',
      description,
    });

    await page.goto('/company/financial-transactions');
    await rowAction(page, description, 'Editar');
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Valor (R$)').fill('25');
    await submit(page, 'PUT', /\/financial-transactions\//, () =>
      dialog.getByRole('button', { name: 'Atualizar transação' }).click(),
    );
    expect(Number((await call('get', `financial-transaction/${tx.id}`)).amount)).toBe(25);

    await rowAction(page, description, 'Excluir');
    await submit(page, 'DELETE', /\/financial-transactions\//, () =>
      page.getByRole('button', { name: 'Sim, excluir' }).click(),
    );
    expect((await api.get(`/api/company/financial-transaction/${tx.id}`)).status()).toBe(404);
  });

  test('perfil de acesso: company_admin altera', async ({ page }) => {
    const email = `e2e.papel.${Date.now()}@example.com`;
    const user = await call('post', 'user', {
      name: `${run} papel`,
      email,
      role: 'operator',
      status: 'active',
      companyId,
    });
    cleanup.push(`user/${user.id}`);
    await page.goto('/dashboard/usuarios');
    await page.getByPlaceholder(/Buscar por nome/).fill(email);
    await rowAction(page, email, 'Alterar perfil');
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Perfil de acesso').click();
    await page.getByRole('option', { name: 'Gerente' }).click();
    await submit(page, 'PATCH', /\/role$/, () =>
      dialog.getByRole('button', { name: 'Confirmar' }).click(),
    );
    expect((await call('get', `user/${user.id}`)).role).toBe('manager');
  });

  test('alimentação: editar sem insumo vinculado grava', async ({ page }) => {
    const batch = await activeBatch();
    const feeding = await call('post', 'feeding', {
      batchId: batch.id,
      feedingDate: '2026-12-10',
      quantityProvided: 3,
      feedType: 'Ração E2E',
      stockReductionQuantity: 0,
    });
    cleanup.push(`feeding/${feeding.id}`);

    await page.goto('/company/feedings');
    await rowAction(page, batch.name, 'Editar');
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Quantidade fornecida').fill('4');
    await submit(page, 'PUT', /\/feedings\//, () =>
      dialog.getByRole('button', { name: 'Atualizar alimentação' }).click(),
    );
    expect(Number((await call('get', `feeding/${feeding.id}`)).quantityProvided)).toBe(4);
  });

  test('mortalidade: a foto do cadastro chega à API', async ({ page }) => {
    const batch = await activeBatch();
    await page.goto('/company/mortalities');
    await page.getByRole('button', { name: 'Registrar Mortalidade' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByLabel('Lote').selectOption(batch.id);
    await dialog.getByLabel('Data da mortalidade').fill('2026-12-10');
    await dialog.getByLabel('Quantidade').fill('2');
    await dialog
      .getByLabel('Fotos')
      .setInputFiles({ name: 'peixe.png', mimeType: 'image/png', buffer: PIXEL });
    const uploaded = page.waitForResponse(/\/mortalities\/[^/]+\/photos$/);
    await dialog.getByRole('button', { name: 'Criar mortalidade' }).click();
    const response = await uploaded;
    expect(response.ok(), `${response.status()} ${await response.text()}`).toBeTruthy();

    const id = response.url().split('/mortalities/')[1].split('/')[0];
    cleanup.push(`mortality/${id}`);
    expect((await call('get', `mortality/${id}`)).photos).toHaveLength(1);
  });

  test.describe('master admin', () => {
    test.skip(!MASTER_EMAIL, 'Defina E2E_MASTER_EMAIL');
    // O beforeEach de fora entra como company_admin; aqui a sessão é trocada.
    test.beforeEach(async ({ page }) => {
      await page.context().clearCookies();
      await login(page, MASTER_EMAIL!);
      await expect(page).toHaveURL(/\/dashboard$/);
    });

    test('edita tanque sem trocar a empresa dele', async ({ page }) => {
      const tank = await existingTank();
      const edited = `${run} tanque master`;
      try {
        await page.goto('/company/tanks');
        await page
          .getByRole('button', { name: `Ações do tanque ${tank.name}`, exact: true })
          .click();
        await page.getByRole('menuitem', { name: 'Editar' }).click();
        const dialog = page.getByRole('dialog');
        await dialog.getByLabel('Nome *').fill(edited);
        await submit(page, 'PUT', /\/tanks\//, () =>
          dialog.getByRole('button', { name: /salvar|atualizar/i }).click(),
        );
        // a leitura é da empresa do company_admin: o tanque continua nela
        expect((await call('get', `tank/${tank.id}`)).name).toBe(edited);
      } finally {
        await api.put(`/api/company/tank/${tank.id}`, {
          data: {
            tankTypeId: tank.tankType.id,
            name: tank.name,
            capacityLiters: tank.capacityLiters,
            location: tank.location,
            status: tank.status,
          },
        });
      }
    });

    test('troca de empresa pelo menu', async ({ page }) => {
      await page.getByRole('button', { name: /^Empresa ativa:/ }).click();
      const other = page.getByRole('menuitem').last();
      const name = (await other.innerText()).trim();
      await submit(page, 'POST', /switch-company$/, () => other.click());
      await expect(page.getByRole('button', { name: `Empresa ativa: ${name}` })).toBeVisible();
    });
  });
});
