import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/headers', () => ({
  cookies: async () => ({ get: () => undefined, set: () => undefined }),
}));

import { POST as login } from './route';
import { POST as forgot } from './forgot-password/route';

const apiResponse = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const post = (body: unknown) =>
  new Request('http://localhost/api/auth', { method: 'POST', body: JSON.stringify(body) });

describe('POST /api/auth (login)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('bloqueio da API (401 "Too many login attempts") vira 429 com Retry-After', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      apiResponse(
        { status: false, message: 'Too many login attempts. Try again in 37 seconds.' },
        401,
      ),
    );
    const res = await login(post({ email: 'a@b.com', password: 'x' }));
    expect(res.status).toBe(429);
    expect(res.headers.get('Retry-After')).toBe('37');
    expect(await res.json()).toMatchObject({
      code: 'LOGIN_LOCKED',
      error: expect.stringMatching(/Aguarde 1 minuto/),
    });
  });

  it('credencial inválida continua 401 com mensagem própria', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      apiResponse({ status: false, message: 'Invalid credentials.' }, 401),
    );
    const res = await login(post({ email: 'a@b.com', password: 'x' }));
    expect(res.status).toBe(401);
    expect(await res.json()).toMatchObject({ error: expect.stringMatching(/credenciais/) });
  });
});

describe('POST /api/auth/forgot-password', () => {
  afterEach(() => vi.restoreAllMocks());
  const req = () =>
    new Request('http://localhost/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email: 'nao-existe@piuba.test' }),
    });

  it.each([202, 404, 422])('resposta genérica quando a API devolve %i', async (status) => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(apiResponse({ message: 'x' }, status));
    const res = await forgot(req());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ success: true, data: { ok: true } });
  });

  it('limite de tentativas (429) passa adiante', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(apiResponse({ message: 'Too Many' }, 429));
    expect((await forgot(req())).status).toBe(429);
  });
});
