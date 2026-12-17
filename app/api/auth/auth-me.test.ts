import { afterEach, describe, expect, it, vi } from 'vitest';

const enc = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
const exp = Math.floor(Date.now() / 1000) + 3600;
const token = `${enc({ alg: 'none' })}.${enc({ role: 'manager', cid: 'c1', exp, iat: exp - 3600 })}.sig`;

vi.mock('next/headers', () => ({
  cookies: async () => ({ get: () => ({ value: token }), set: () => undefined }),
}));

import { GET } from './route';

describe('GET /api/auth', () => {
  afterEach(() => vi.restoreAllMocks());

  it('abre o envelope de /auth/me: e-mail e empresas chegam ao browser', async () => {
    const companies = [
      { id: 'c1', name: 'Fazenda Um', role: 'manager' },
      { id: 'c2', name: 'Fazenda Dois', role: 'company_admin' },
    ];
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          status: true,
          response: { id: 'u1', email: 'm@piuba.test', companyId: 'c1', companies },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const body = await (await GET()).json();

    expect(body.data.user).toMatchObject({ email: 'm@piuba.test', companies });
  });
});
