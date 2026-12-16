import type { Page, Route } from '@playwright/test';

/** Mocks do BFF para os testes de fluxo (sem API real). */

export function fakeJwt(payload: Record<string, unknown>) {
  const enc = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
  return `${enc({ alg: 'none', typ: 'JWT' })}.${enc(payload)}.sig`;
}

export const ok = (route: Route, data: unknown, status = 200) =>
  route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify({ success: true, data }),
  });

export const fail = (
  route: Route,
  status: number,
  error: string,
  extra: Record<string, unknown> = {},
) =>
  route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify({ success: false, error, ...extra }),
  });

export type Snapshot = {
  status: string;
  readOnly: boolean;
  daysLeftInTrial: number | null;
  /** Entitlements adicionais (ex.: cota de IA). */
  extra?: Record<string, unknown>[];
};

export const snapshot = ({ status, readOnly, daysLeftInTrial, extra = [] }: Snapshot) => ({
  plan: { code: 'free', name: 'Free' },
  status,
  readOnly,
  trialEndsAt: null,
  daysLeftInTrial,
  entitlements: [
    {
      key: 'ponds.included',
      type: 'limit',
      label: 'Tanques',
      enabled: true,
      limit: 3,
      used: 2,
      remaining: 1,
      resetPeriod: null,
      resetsAt: null,
    },
    ...extra,
  ],
});

export async function signIn(
  page: Page,
  baseURL: string,
  role = 'operator',
  sub: Snapshot = { status: 'active', readOnly: false, daysLeftInTrial: null },
) {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  await page.context().addCookies([
    {
      name: 'auth_token',
      value: fakeJwt({ role, cid: 'c1', exp, iat: exp - 3600 }),
      url: baseURL,
    },
  ]);

  // Qualquer outra rota do BFF: 404 (registrada antes = menor prioridade). As telas
  // caem no estado de erro próprio, que não é o que estes testes verificam.
  await page.route('**/api/**', (route) => fail(route, 404, 'Não encontrado.'));
  await page.route(/\/api\/auth\/?(\?.*)?$/, (route) =>
    route.request().method() === 'GET'
      ? ok(route, {
          isAuthenticated: true,
          user: {
            id: 'u1',
            email: 'op@piuba.test',
            name: 'Operador',
            role,
            companyId: 'c1',
            companies: [
              { id: 'c1', name: 'Fazenda Um', role },
              { id: 'c2', name: 'Fazenda Dois', role },
            ],
          },
        })
      : route.fallback(),
  );
  await page.route('**/api/subscription', (route) => ok(route, snapshot(sub)));
  // Configurações: sem dados (o provider cai no fallback sem quebrar a tela).
  await page.route('**/api/company/settings', (route) => fail(route, 404, 'Sem configurações.'));
}
